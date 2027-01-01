import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface IntroButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'ghost' | 'primary';
}

export function IntroButton({ children, variant = 'ghost', className = '', ...props }: IntroButtonProps) {
  return (
    <button
      type="button"
      className={`wi-btn wi-btn--${variant} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}