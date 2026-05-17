import { clsx } from 'clsx';

const Dropdown = ({ label, id, value, onChange, options, placeholder, className = '' }) => {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-400 uppercase tracking-wide">
          {label}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={onChange}
        className={clsx(
          'w-full px-4 py-2.5 rounded-xl text-sm',
          'bg-slate-800/80 border border-slate-700 text-slate-100',
          'focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30',
          'transition-all duration-200 cursor-pointer',
          className
        )}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={typeof opt === 'string' ? opt : opt.value} value={typeof opt === 'string' ? opt : opt.value}>
            {typeof opt === 'string' ? opt : opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
