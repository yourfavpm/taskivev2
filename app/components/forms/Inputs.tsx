import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import Field, { describedBy } from "./Field";

interface Shared {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
}

type InputProps = Shared &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> & {
    type?: "text" | "email" | "url" | "tel";
  };

/**
 * TASK-020. Text, email, URL and tel share one component because they differ
 * only in the type attribute and the keyboard it summons. Separate components
 * would be three copies of the same twelve lines.
 */
export function TextInput({ id, label, optional, hint, error, type = "text", ...rest }: InputProps) {
  return (
    <Field id={id} label={label} optional={optional} hint={hint} error={error}>
      <input
        {...rest}
        id={id}
        type={type}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        inputMode={type === "email" ? "email" : type === "tel" ? "tel" : type === "url" ? "url" : undefined}
      />
    </Field>
  );
}

export const EmailInput = (p: Omit<InputProps, "type">) => <TextInput {...p} type="email" autoComplete="email" />;
export const UrlInput = (p: Omit<InputProps, "type">) => <TextInput {...p} type="url" placeholder={p.placeholder ?? "https://"} />;

type SelectProps = Shared &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> & {
    options: { value: string; label: string }[];
    placeholder?: string;
  };

export function Select({ id, label, optional, hint, error, options, placeholder = "Select one", ...rest }: SelectProps) {
  return (
    <Field id={id} label={label} optional={optional} hint={hint} error={error}>
      <select {...rest} id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, hint, error)}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  );
}

type TextareaProps = Shared & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">;

export function Textarea({ id, label, optional, hint, error, rows = 5, ...rest }: TextareaProps) {
  return (
    <Field id={id} label={label} optional={optional} hint={hint} error={error}>
      <textarea {...rest} id={id} rows={rows} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, hint, error)} />
    </Field>
  );
}
