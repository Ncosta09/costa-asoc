import type {
  InputHTMLAttributes,
  Ref,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import {
  roleLabels,
  roles,
  unitRangeLabels,
  unitRanges,
} from "@/lib/validations/contact";

type FieldProps = {
  label: string;
  name: string;
  /** id del control si difiere de `name` (dos formularios en la misma página). */
  id?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  /** Para etiquetas secundarias (p. ej. las opciones dentro de un fieldset). */
  labelClassName?: string;
  className?: string;
  children: ReactNode;
};

export function Field({
  label,
  name,
  id = name,
  required,
  error,
  hint,
  labelClassName,
  className,
  children,
}: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className={cn("text-[15px] text-ink-900", labelClassName)}
      >
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1">
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={hintId} className="text-[13.5px] text-ink-700">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-[13.5px] text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

// Campos del rediseño: 52px, radio 12, fondo #F3F4F5 y borde #7A7F79 (contraste 3:1 sobre blanco).
const baseControl =
  "h-[52px] w-full rounded-xl border border-[#7a7f79] bg-cream-100 px-4 text-[17px] text-ink-900 placeholder:text-ink-700 transition-colors duration-150 focus:border-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-900/15 disabled:opacity-60";

export function TextInput({
  className,
  invalid,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
  ref?: Ref<HTMLInputElement>;
}) {
  return (
    <input
      className={cn(
        baseControl,
        invalid && "border-danger-700 focus:border-danger-700 focus:ring-danger-700/20",
        className,
      )}
      aria-invalid={invalid ? true : undefined}
      {...props}
    />
  );
}

export function NumberInput(
  props: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean },
) {
  return <TextInput type="number" inputMode="numeric" min={1} {...props} />;
}

export function Select({
  className,
  invalid,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <div className="relative">
      <select
        className={cn(
          baseControl,
          "appearance-none pr-10",
          invalid && "border-danger-700 focus:border-danger-700 focus:ring-danger-700/20",
          className,
        )}
        aria-invalid={invalid ? true : undefined}
        {...props}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-navy-900"
      >
        <path
          d="M6 8l4 4 4-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function Textarea({
  className,
  invalid,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      className={cn(
        "min-h-[120px] w-full rounded-xl border border-[#7a7f79] bg-cream-100 px-4 py-3 text-[17px] text-ink-900 placeholder:text-ink-700 transition-colors duration-150 focus:border-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-900/15 disabled:opacity-60",
        invalid && "border-danger-700 focus:border-danger-700 focus:ring-danger-700/20",
        className,
      )}
      aria-invalid={invalid ? true : undefined}
      {...props}
    />
  );
}

export function Honeypot({ id = "company_website" }: { id?: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute left-[-9999px] top-[-9999px] h-px w-px opacity-0"
    >
      <label htmlFor={id}>No completar este campo</label>
      <input
        type="text"
        id={id}
        name="company_website"
        autoComplete="off"
        tabIndex={-1}
      />
    </div>
  );
}

const subgridField = "sm:row-span-3 sm:grid sm:grid-rows-subgrid sm:content-start";

type QualificationFieldsProps = {
  errors: Partial<Record<string, string>>;
  values: Record<string, string>;
  /** Prefijo de ids cuando hay más de un formulario en la página. */
  idPrefix?: string;
  /** Formulario corto: los dos selects son opcionales. */
  optional?: boolean;
  className?: string;
};

/**
 * Unidades del edificio y quién consulta: obligatorios salvo en el formulario corto.
 * Dos selects en una fila desde `sm`. Cada campo es un subgrid de 3 filas (etiqueta,
 * control, error): si una etiqueta ocupa dos líneas, los dos selects siguen alineados.
 */
export function QualificationFields({
  errors,
  values,
  idPrefix = "",
  optional = false,
  className,
}: QualificationFieldsProps) {
  const unitsId = `${idPrefix}units`;
  const roleId = `${idPrefix}role`;
  return (
    <div
      className={cn("grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2", className)}
    >
      <Field
        label="Cantidad de unidades"
        name="units"
        id={unitsId}
        required={!optional}
        error={errors.units}
        className={subgridField}
      >
        <Select
          id={unitsId}
          name="units"
          required={!optional}
          defaultValue={values.units ?? ""}
          invalid={Boolean(errors.units)}
          aria-describedby={errors.units ? `${unitsId}-error` : undefined}
        >
          <option value="" disabled={!optional}>
            Seleccionar…
          </option>
          {unitRanges.map((value) => (
            <option key={value} value={value}>
              {unitRangeLabels[value]}
            </option>
          ))}
        </Select>
      </Field>
      <Field
        label="Ustedes son"
        name="role"
        id={roleId}
        required={!optional}
        error={errors.role}
        className={subgridField}
      >
        <Select
          id={roleId}
          name="role"
          required={!optional}
          defaultValue={values.role ?? ""}
          invalid={Boolean(errors.role)}
          aria-describedby={errors.role ? `${roleId}-error` : undefined}
        >
          <option value="" disabled={!optional}>
            Seleccionar…
          </option>
          {roles.map((value) => (
            <option key={value} value={value}>
              {roleLabels[value]}
            </option>
          ))}
        </Select>
      </Field>
    </div>
  );
}
