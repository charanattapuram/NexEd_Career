import { motion } from 'framer-motion';
import { clsx } from 'clsx';

const GlassCard = ({ children, className = '', hover = true, onClick }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -2, boxShadow: '0 8px 32px rgba(0,0,0,0.3)' } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={clsx(
        'glass-card',
        hover && onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
