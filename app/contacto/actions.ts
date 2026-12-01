"use server";

import { headers } from "next/headers";
import {
  CALLBACK_SOURCE,
  describeUnits,
  roleLabels,
  validateContact,
} from "@/lib/validations/contact";
import { rateLimit } from "@/lib/rate-limit";
import { getResend } from "@/lib/email/resend";
import { ContactEmail } from "@/lib/email/templates/contact";
import { parseAttributionField } from "@/lib/attribution-server";
import { sendServerEvent } from "@/lib/measurement";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<string, string>>;
  /** Lo que se mandó, para que el form no aparezca vacío después de un error. */
  values?: Record<string, string>;
};

async function getClientIp() {
  const h = await headers();
  const fwd = h.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return h.get("x-real-ip") ?? "unknown";
}

// React 19 resetea el <form> después de cada action, también cuando vuelve con
// error: sin esto, un error de validación borraba todo lo escrito.
function echo(raw: Record<string, FormDataEntryValue>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (
      typeof v === "string" &&
      k !== "company_website" &&
      k !== "attribution" &&
      !k.startsWith("$")
    ) {
      out[k] = v.slice(0, 2000);
    }
  }
  return out;
}

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot — si tiene contenido, simulamos éxito sin enviar
  const honeypot = formData.get("company_website");
  if (typeof honeypot === "string" && honeypot.length > 0) {
    return { status: "success" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = validateContact(raw);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Revisen los campos marcados.",
      errors: parsed.errors,
      values: echo(raw),
    };
  }

  // El límite cuenta solo envíos válidos (los que llegan a Resend): antes contaba
  // también los errores de validación y bloqueaba a quien se equivocaba tres veces.
  const ip = await getClientIp();
  const limit = rateLimit(`contact:${ip}`, { max: 3, windowMs: 5 * 60_000 });
  if (!limit.allowed) {
    return {
      status: "error",
      message:
        "Llegamos al límite de envíos desde esta conexión. Esperen unos minutos e intenten de nuevo, o escríbannos por WhatsApp.",
      values: echo(raw),
    };
  }

  const data = parsed.data;
  // Hidden del front con el origen del visitante. Si falta o viene roto, queda vacío
  // ("Directo"): nunca bloquea el envío.
  const attribution = parseAttributionField(formData.get("attribution"));
  const to = process.env.CONTACT_EMAIL_TO;
  const from = process.env.CONTACT_EMAIL_FROM;

  if (!to || !from) {
    return {
      status: "error",
      message:
        "El servicio de envío todavía no está configurado. Pueden escribirnos directamente por mail o WhatsApp.",
      values: echo(raw),
    };
  }

  try {
    const resend = getResend();
    // Unidades y rol en el asunto: es lo primero que se quiere saber del lead.
    const qualification = [
      data.units ? describeUnits(data.units) : null,
      data.role ? roleLabels[data.role] : null,
    ]
      .filter(Boolean)
      .join(" · ") || "sin calificar";
    const subject =
      data.source === CALLBACK_SOURCE
        ? `Pedido de llamada: ${data.name} · ${qualification}`
        : `Consulta web: ${data.name}${data.neighborhood ? ` (${data.neighborhood})` : ""} · ${qualification}${
            data.source === "contacto" ? "" : ` · desde /${data.source}`
          }`;
    const { error } = await resend.emails.send({
      from,
      to: [to],
      // Sin email no hay a quién responder por mail: se contesta por teléfono.
      ...(data.email ? { replyTo: data.email } : {}),
      subject,
      react: ContactEmail({ data, attribution }),
    });

    if (error) {
      console.error("[contact] Resend error", error);
      return {
        status: "error",
        message:
          "No pudimos enviar la consulta en este momento. Prueben de nuevo en unos minutos o escríbannos por WhatsApp.",
        values: echo(raw),
      };
    }

    // Después del OK de Resend. Acotado a ~2 s y nunca tira (ver lib/measurement.ts).
    await sendServerEvent("lead_srv", attribution, {
      form_source: data.source,
      units: data.units,
      role: data.role,
    });

    return { status: "success" };
  } catch (err) {
    console.error("[contact] unexpected", err);
    return {
      status: "error",
      message:
        "No pudimos enviar la consulta en este momento. Prueben de nuevo en unos minutos o escríbannos por WhatsApp.",
      values: echo(raw),
    };
  }
}
