import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Input = forwardRef(({
  label,
  id,
  error,
  className = '',
  type = 'text',
  placeholder,
  ...props
}, ref) => {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-400 uppercase tracking-wide">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        type={type}
        placeholder={placeholder}
        className={clsx(
          'w-full px-4 py-2.5 rounded-xl text-sm',
          'bg-slate-800/80 border border-slate-700 text-slate-100',
          'placeholder:text-slate-500',
          'focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30',
          'transition-all duration-200',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
