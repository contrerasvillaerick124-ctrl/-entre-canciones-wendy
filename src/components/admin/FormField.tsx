import React, { type ReactNode, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes, forwardRef } from 'react';

interface FormFieldProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export const FormField = ({ label, hint, error, required, children }: FormFieldProps) => {
  const inputId = `field-${crypto.randomUUID().slice(0, 8)}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={`admin-form-field ${error ? 'admin-form-field--error' : ''}`}>
      <label htmlFor={inputId} className="admin-form-field__label">
        {label}
        {required && <span className="admin-form-field__required" aria-hidden="true">*</span>}
      </label>
      <div className="admin-form-field__control">
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;
          return React.cloneElement(child as React.ReactElement<any>, {
            id: inputId,
            'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
            'aria-invalid': error ? 'true' : undefined,
          });
        })}
      </div>
      {hint && !error && (
        <p id={hintId} className="admin-form-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="admin-form-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { id?: string }>(
  ({ className = '', id, ...rest }, ref) => (
    <input ref={ref} id={id} className={`admin-input ${className}`} {...rest} />
  )
);
Input.displayName = 'Input';

const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement> & { id?: string }>(
  ({ className = '', id, ...rest }, ref) => (
    <textarea ref={ref} id={id} className={`admin-textarea ${className}`} {...rest} />
  )
);
Textarea.displayName = 'Textarea';

const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & { id?: string }>(
  ({ className = '', id, ...rest }, ref) => (
    <select ref={ref} id={id} className={`admin-select ${className}`} {...rest} />
  )
);
Select.displayName = 'Select';

interface ToggleSwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

const ToggleSwitch = forwardRef<HTMLInputElement, ToggleSwitchProps>(
  ({ label, className = '', id: providedId, ...props }, ref) => {
    const id = providedId || `toggle-${crypto.randomUUID().slice(0, 8)}`;

    return (
      <label className={`admin-toggle ${className}`} htmlFor={id}>
        <input
          ref={ref}
          type="checkbox"
          id={id}
          className="admin-toggle__input"
          {...props}
        />
        <span className="admin-toggle__track" aria-hidden="true">
          <span className="admin-toggle__thumb" aria-hidden="true" />
        </span>
        {label && <span className="admin-toggle__label">{label}</span>}
      </label>
    );
  }
);
ToggleSwitch.displayName = 'ToggleSwitch';

export { Input, Textarea, Select, ToggleSwitch };