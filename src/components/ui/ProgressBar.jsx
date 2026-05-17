import { motion } from 'framer-motion';

const ProgressBar = ({ value = 0, max = 100, color = 'primary', height = 'sm', showLabel = false, label }) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const heights = { xs: 'h-1', sm: 'h-1.5', md: 'h-2', lg: 'h-3' };
  const colors = {
    primary: 'from-violet-500 to-purple-500',
    cyan: 'from-cyan-500 to-blue-500',
    success: 'from-emerald-500 to-green-500',
    gradient: 'from-violet-500 via-purple-500 to-cyan-500',
    gold: 'from-amber-400 to-yellow-500',
  };
  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs text-slate-400">{label}</span>}
          {showLabel && <span className="text-xs text-slate-400">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full bg-slate-700/50 rounded-full overflow-hidden ${heights[height]}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full bg-gradient-to-r rounded-full ${colors[color]}`}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
