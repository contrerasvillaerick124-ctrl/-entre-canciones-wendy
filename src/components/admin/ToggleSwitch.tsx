import { forwardRef, type InputHTMLAttributes } from 'react';

interface ToggleSwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const ToggleSwitch = forwardRef<HTMLInputElement, ToggleSwitchProps>(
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