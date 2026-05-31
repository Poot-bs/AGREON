import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  variant?: 'default' | 'auth';
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  rightElement,
  variant = 'default',
  className = '',
  id,
  ...props
}) => {
  const autoId = React.useId();
  const inputId = id || (label ? `${label.toLowerCase().replace(/\s+/g, '-')}-${autoId}` : autoId);
  const hasIcon = Boolean(icon);
  const hasRight = Boolean(rightElement);
  const isAuth = variant === 'auth';

  return (
    <div className={isAuth ? 'auth-field' : 'flex flex-col gap-1.5'}>
      {label && (
        <label
          htmlFor={inputId}
          className={isAuth ? 'auth-field__label' : 'text-sm font-medium text-slate-700 dark:text-slate-300'}
        >
          {label}
        </label>
      )}
      <div className={isAuth ? 'auth-field__control' : 'relative w-full'}>
        {icon && (
          <div
            className={
              isAuth
                ? 'auth-field__icon'
                : 'absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none'
            }
          >
            {icon}
          </div>
        )}
        {rightElement && (
          <div className={isAuth ? 'auth-field__addon' : 'absolute right-3 top-1/2 -translate-y-1/2 text-slate-400'}>
            {rightElement}
          </div>
        )}
        <input
          {...props}
          id={inputId}
          className={
            isAuth
              ? `auth-field__input${error ? ' auth-field__input--error' : ''} ${className}`.trim()
              : `
            w-full min-h-[44px] bg-white/60 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 rounded-[var(--radius-input)]
            text-sm text-slate-900 dark:text-white transition-all duration-300 outline-none backdrop-blur-md
            placeholder:text-slate-400 dark:placeholder:text-slate-500
            focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/15 focus:bg-white dark:focus:bg-slate-900/80
            disabled:opacity-50
            ${hasIcon ? 'pl-10' : 'pl-3'}
            ${hasRight ? 'pr-10' : 'pr-3'}
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15' : ''}
            ${className}
          `.trim()
          }
        />
      </div>
      {error && (
        <span className={isAuth ? 'auth-field__error' : 'text-xs text-red-500 font-medium'}>{error}</span>
      )}
    </div>
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, options, className = '', id, ...props }) => {
  const autoId = React.useId();
  const selectId = id || (label ? `${label.toLowerCase().replace(/\s+/g, '-')}-${autoId}` : autoId);
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`
          w-full min-h-[44px] px-3 rounded-[var(--radius-input)] text-sm backdrop-blur-md
          bg-white/60 dark:bg-slate-900/40 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700
          transition-all duration-300 outline-none
          focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/15 focus:bg-white dark:focus:bg-slate-900/80
          cursor-pointer
          ${className}
        `}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
