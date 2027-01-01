import type { InputHTMLAttributes, ReactNode } from "react";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "id"> & {
  id: string;
  label: string;
};

/** TASK-020. A single checkbox. The whole label is the hit area. */
export function Checkbox({ id, label, ...rest }: CheckboxProps) {
  return (
    <div className="choice">
      <input {...rest} id={id} type="checkbox" />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export interface Option { value: string; label: string }

export interface RadioGroupProps {
  /** Shared name, and the stem of each option id. */
  name: string;
  legend: string;
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  hint?: string;
  columns?: 1 | 2;
}

/**
 * TASK-020. A radio group is a fieldset with a legend, not a label with a
 * pile of inputs under it: the legend is what a screen reader reads before
 * each option, and without it the options have no question attached.
 */
export function RadioGroup({ name, legend, options, value, onChange, error, hint, columns = 1 }: RadioGroupProps) {
  return (
    <fieldset className={`choice-group${error ? " field-error" : ""}`}>
      <legend>{legend}</legend>
      {hint && <p className="field-hint" id={`${name}-hint`}>{hint}</p>}
      <div className={`choice-grid cols-${columns}`}>
        {options.map((o) => (
          <div className="choice" key={o.value}>
            <input
              type="radio"
              id={`${name}-${o.value}`}
              name={name}
              value={o.value}
              checked={value === undefined ? undefined : value === o.value}
              onChange={onChange ? () => onChange(o.value) : undefined}
              aria-describedby={hint ? `${name}-hint` : undefined}
            />
            <label htmlFor={`${name}-${o.value}`}>{o.label}</label>
          </div>
        ))}
      </div>
      {error && <p className="field-message" role="alert">{error}</p>}
    </fieldset>
  );
}

export interface MultiSelectProps {
  name: string;
  legend: string;
  options: Option[];
  selected: string[];
  onToggle: (value: string) => void;
  hint?: string;
  error?: string;
  columns?: 1 | 2;
}

/**
 * TASK-020. Checkboxes in a fieldset rather than a <select multiple>, which
 * is close to unusable on a phone and invisible as to what is selected.
 */
export function MultiSelect({ name, legend, options, selected, onToggle, hint, error, columns = 2 }: MultiSelectProps) {
  return (
    <fieldset className={`choice-group${error ? " field-error" : ""}`}>
      <legend>{legend}</legend>
      {hint && <p className="field-hint" id={`${name}-hint`}>{hint}</p>}
      <div className={`choice-grid cols-${columns}`}>
        {options.map((o) => (
          <div className="choice" key={o.value}>
            <input
              type="checkbox"
              id={`${name}-${o.value}`}
              name={name}
              value={o.value}
              checked={selected.includes(o.value)}
              onChange={() => onToggle(o.value)}
              aria-describedby={hint ? `${name}-hint` : undefined}
            />
            <label htmlFor={`${name}-${o.value}`}>{o.label}</label>
          </div>
        ))}
      </div>
      {error && <p className="field-message" role="alert">{error}</p>}
    </fieldset>
  );
}

export interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

/** TASK-020. Groups related fields under a heading inside a long form. */
export function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <section className="form-section">
      <h3 className="form-section-title">{title}</h3>
      {description && <p className="form-section-desc">{description}</p>}
      <div className="form-section-body">{children}</div>
    </section>
  );
}

/** TASK-020. Standalone helper text, for use outside a Field. */
export const HelperText = ({ id, children }: { id?: string; children: ReactNode }) => (
  <p className="field-hint" id={id}>{children}</p>
);

/** TASK-020. Standalone error, announced when it appears. */
export const ErrorMessage = ({ id, children }: { id?: string; children: ReactNode }) => (
  <p className="field-message" id={id} role="alert">{children}</p>
);
