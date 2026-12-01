"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { trackEvent } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { submitContact, type ContactFormState } from "@/app/contacto/actions";
import {
  Field,
  Honeypot,
  QualificationFields,
  Select,
  TextInput,
  Textarea,
} from "@/components/contacto/form-fields";
import {
  buildingTypes,
  buildingTypeLabels,
  CONTACT_METHOD_ERROR,
  type FormSource,
} from "@/lib/validations/contact";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Un solo formulario para /contacto, /servicios y /propuesta.
 *
 * Obligatorios: nombre, un medio de contacto (teléfono o email), barrio, unidades y
 * quién consulta (estos dos califican el lead). Tipo de edificio y mensaje son
 * opcionales y van en un <details>: en `compact` (landings) siempre
 * plegados para que el pedido entre arriba del fold; en `full` (/contacto) plegados
 * por debajo de `lg` y abiertos desde `lg`. Con un error en un opcional se abren solos.
 *
 * `quick` (landing de Ads, /propuesta): solo nombre y teléfono a la vista; email,
 * barrio, unidades, rol y mensaje van plegados y son opcionales. El servidor aplica
 * la misma regla (`QUICK_SOURCES` en lib/validations/contact.ts).
 *
 * Medición: `generate_lead` se emite acá al volver OK. `form_start` lo emite solo la
 * medición mejorada de GA4 (interacciones de formulario) sobre cualquier <form>, así
 * que el formulario tiene que seguir siendo un <form> real con su `id`.
 */

type ContactFormProps = {
  variant?: "full" | "compact" | "quick";
  source?: FormSource;
  className?: string;
};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={pending}
      aria-disabled={pending}
      className="w-full"
    >
      {pending ? (
        <>
          <Loader2 aria-hidden="true" strokeWidth={1.75} className="h-4 w-4 animate-spin" />
          Enviando…
        </>
      ) : (
        <>
          {label}
          <ArrowRight aria-hidden="true" strokeWidth={2} className="h-[18px] w-[18px]" />
        </>
      )}
    </Button>
  );
}

/** id del hint o del error, para `aria-describedby` del control. */
function describedBy(name: string, error?: string, hasHint = false) {
  if (error) return `${name}-error`;
  return hasHint ? `${name}-hint` : undefined;
}

const OPTIONAL_FIELDS = ["buildingType", "message"] as const;
/** En `quick` también quedan plegados estos. */
const QUICK_FOLDED_FIELDS = ["email", "neighborhood", "units", "role"] as const;

/** Mismo corte que `lg` de Tailwind (64rem). */
const LG_QUERY = "(min-width: 64rem)";

export function ContactForm({
  variant = "full",
  source = "contacto",
  className,
}: ContactFormProps) {
  const initialState: ContactFormState = { status: "idle" };
  const [state, formAction] = useActionState(submitContact, initialState);
  const successRef = useRef<HTMLHeadingElement>(null);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const quick = variant === "quick";
  const compact = variant !== "full";
  // Origen del lead (sessionStorage). Vacío en SSR y se completa al montar para no
  // desfasar la hidratación.
  const [attribution, setAttribution] = useState("");

  useEffect(() => {
    setAttribution(JSON.stringify(getAttribution()));
  }, []);

  // `full` desde lg: opcionales abiertos. Corre tras cada respuesta del action porque
  // el atributo `open` controlado por React puede volver a cerrarlo.
  useEffect(() => {
    if (compact) return;
    const mq = window.matchMedia(LG_QUERY);
    const sync = () => {
      if (mq.matches && detailsRef.current) detailsRef.current.open = true;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [compact, state]);

  // Conversión principal para GA4/Ads. No-op si no hay tracking activo.
  useEffect(() => {
    if (state.status === "success") {
      trackEvent("generate_lead", { form_source: source });
      successRef.current?.focus();
    }
  }, [state.status, source]);

  if (state.status === "success") {
    return (
      <div
        className={cn(
          "card p-8 sm:p-10",
          className,
        )}
      >
        <div className="flex flex-col items-start gap-5">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-terra-100 text-terra-700">
            <CheckCircle2 aria-hidden="true" strokeWidth={1.5} className="h-6 w-6" />
          </span>
          <div>
            <h2
              ref={successRef}
              tabIndex={-1}
              className="font-display text-[1.75rem] leading-tight tracking-[-0.03em] text-navy-900 focus:outline-none"
            >
              Consulta recibida
            </h2>
            <p className="mt-3 max-w-[44ch] text-[16px] leading-relaxed text-ink-700">
              Gracias. {site.hours.responseNote} Si es urgente, también pueden
              escribirnos por WhatsApp o llamar al {site.contact.phone}.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const errors = state.errors ?? {};
  const values = state.values ?? {};
  const contactError = errors[CONTACT_METHOD_ERROR];
  const folded: readonly string[] = quick
    ? [...OPTIONAL_FIELDS, ...QUICK_FOLDED_FIELDS]
    : OPTIONAL_FIELDS;
  const optionalHasError = folded.some((f) => errors[f]);
  const optionalHasValue = folded.some((f) => values[f]);

  const optionalFields = (
    <div className="flex flex-col gap-5">
      <Field label="Tipo de edificio" name="buildingType" error={errors.buildingType}>
        <Select
          id="buildingType"
          name="buildingType"
          defaultValue={values.buildingType ?? ""}
          invalid={Boolean(errors.buildingType)}
          aria-describedby={describedBy("buildingType", errors.buildingType)}
        >
          <option value="">Seleccionar…</option>
          {buildingTypes.map((value) => (
            <option key={value} value={value}>
              {buildingTypeLabels[value]}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Mensaje o consulta" name="message" error={errors.message}>
        <Textarea
          id="message"
          name="message"
          placeholder="Qué necesita el consorcio o qué les preocupa de la administración actual."
          defaultValue={values.message ?? ""}
          invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message", errors.message)}
          className={compact ? "min-h-[96px]" : undefined}
        />
      </Field>
    </div>
  );

  return (
    <form
      id={`contact-form-${source}`}
      action={formAction}
      noValidate
      className={cn("relative flex flex-col gap-5", className)}
    >
      <Honeypot />
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="attribution" value={attribution} />

      <Field label="Nombre" name="name" required error={errors.name}>
        <TextInput
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Nombre y apellido"
          defaultValue={values.name ?? ""}
          invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name", errors.name)}
          required
        />
      </Field>

      {quick ? (
        <Field
          label="Teléfono o WhatsApp"
          name="phone"
          required
          error={errors.phone ?? contactError}
        >
          <TextInput
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="11 5555-5555"
            defaultValue={values.phone ?? ""}
            invalid={Boolean(errors.phone || contactError)}
            aria-describedby={describedBy("phone", errors.phone ?? contactError)}
          />
        </Field>
      ) : (
        <>
        {/* Una sola pregunta con dos respuestas posibles: el panel y el "o" evitan que
            Teléfono y Email se lean como dos obligatorios más. */}
        <fieldset
          className="min-w-0"
          aria-describedby={contactError ? `${CONTACT_METHOD_ERROR}-error` : "contact-hint"}
        >
          <legend className="float-left mb-2.5 w-full text-[15px] text-ink-900">
            ¿Cómo los contactamos?
            <span aria-hidden="true" className="ml-1">
              *
            </span>
            <span className="text-ink-700" id="contact-hint">
              {" "}· Con uno alcanza
            </span>
          </legend>
          <div className="clear-both grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <Field
              label="Teléfono"
              name="phone"
              error={errors.phone}
              labelClassName="sr-only"
            >
              <TextInput
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Teléfono"
                defaultValue={values.phone ?? ""}
                invalid={Boolean(errors.phone || contactError)}
                aria-describedby={describedBy("phone", errors.phone)}
              />
            </Field>
            <Field
              label="Email"
              name="email"
              error={errors.email}
              labelClassName="sr-only"
            >
              <TextInput
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                defaultValue={values.email ?? ""}
                invalid={Boolean(errors.email || contactError)}
                aria-describedby={describedBy("email", errors.email)}
              />
            </Field>
          </div>
          {contactError ? (
            <p
              id={`${CONTACT_METHOD_ERROR}-error`}
              role="alert"
              className="mt-3 text-[13.5px] text-danger-700"
            >
              {contactError}
            </p>
          ) : null}
        </fieldset>

        <Field
          label="Barrio del edificio"
          name="neighborhood"
          required
          error={errors.neighborhood}
        >
          <TextInput
            id="neighborhood"
            name="neighborhood"
            autoComplete="off"
            placeholder="Ej.: Villa Devoto"
            defaultValue={values.neighborhood ?? ""}
            invalid={Boolean(errors.neighborhood)}
            aria-describedby={describedBy("neighborhood", errors.neighborhood)}
            required
          />
        </Field>

        <QualificationFields errors={errors} values={values} />
        </>
      )}

      {/* Opcionales plegados: siempre en `compact`; en `full`, solo por debajo de `lg`.
          Desde `lg` el <details> se abre (CSS para el primer pintado, efecto para el
          estado) y el summary pasa a ser un título que no pliega. */}
      <details
        ref={detailsRef}
        className={cn(
          "group",
          !compact &&
            "lg:rounded-none lg:border-x-0 lg:border-b-0 lg:border-cream-200 lg:bg-transparent lg:pt-6 lg:[&::details-content]:[content-visibility:visible]",
        )}
        open={optionalHasError || optionalHasValue || undefined}
        onClick={
          compact
            ? undefined
            : (e) => {
                // Desde lg el summary no pliega (los datos quedan siempre a la vista).
                if (
                  (e.target as HTMLElement).closest("summary") &&
                  window.matchMedia(LG_QUERY).matches
                ) {
                  e.preventDefault();
                }
              }
        }
      >
        <summary
          className={cn(
            "flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-md py-1 text-[15px] font-medium text-navy-900 [&::-webkit-details-marker]:hidden",
            !compact &&
              "lg:cursor-default lg:px-0 lg:py-0 lg:font-display lg:text-[1.15rem] lg:font-normal lg:tracking-tight",
          )}
        >
          {compact ? (
            <span className="order-2">
              Sumar más detalles <span className="font-normal text-ink-700">(opcional)</span>
            </span>
          ) : (
            <span>
              Datos del edificio{" "}
              <span className="font-sans text-[13px] font-normal text-ink-700 lg:tracking-normal">
                (opcional)
              </span>
            </span>
          )}
          <ChevronDown
            aria-hidden="true"
            strokeWidth={1.75}
            className={cn(
              "order-1 h-4 w-4 text-navy-900 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none",
              !compact && "lg:hidden",
            )}
          />
        </summary>
        <div
          className={cn(
            "pt-4",
            !compact && "lg:border-t-0 lg:px-0 lg:pb-0 lg:pt-5",
          )}
        >
          {quick ? (
            <div className="mb-5 flex flex-col gap-5">
              <Field label="Email" name="email" error={errors.email}>
                <TextInput
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nombre@ejemplo.com"
                  defaultValue={values.email ?? ""}
                  invalid={Boolean(errors.email)}
                  aria-describedby={describedBy("email", errors.email)}
                />
              </Field>
              <Field label="Barrio del edificio" name="neighborhood" error={errors.neighborhood}>
                <TextInput
                  id="neighborhood"
                  name="neighborhood"
                  autoComplete="off"
                  placeholder="Ej.: Belgrano"
                  defaultValue={values.neighborhood ?? ""}
                  invalid={Boolean(errors.neighborhood)}
                  aria-describedby={describedBy("neighborhood", errors.neighborhood)}
                />
              </Field>
              <QualificationFields errors={errors} values={values} optional />
            </div>
          ) : null}
          {optionalFields}
        </div>
      </details>

      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="rounded-xl border border-danger-700/30 bg-danger-100 px-4 py-3 text-[14px] text-danger-700"
        >
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 pt-1">
        <SubmitButton
          label={
            quick
              ? "Quiero que me contacten"
              : compact
                ? "Solicitar propuesta sin cargo"
                : "Enviar consulta"
          }
        />
        <p className="text-center text-[14px] text-ink-700">{site.hours.responseNote}</p>
      </div>
    </form>
  );
}
