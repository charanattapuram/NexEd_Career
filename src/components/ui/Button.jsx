import { motion } from 'framer-motion';
import { clsx } from 'clsx';

const variants = {
  primary: 'gradient-btn text-white hover:opacity-90',
  secondary: 'bg-slate-700 text-slate-200 border border-slate-600 hover:bg-slate-600',
  ghost: 'text-slate-300 hover:bg-slate-700/50 hover:text-white',
  danger: 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20',
  outline: 'border border-slate-600 text-slate-300 hover:border-violet-500 hover:text-violet-400',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  icon,
  ...props
}) => {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
};

export default Button;
