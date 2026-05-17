const SectionHeader = ({ title, subtitle, action, actionLabel, onAction }) => {
  return (
    <div className="flex items-start justify-between mb-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-100">{title}</h2>
        {subtitle && <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {onAction && actionLabel && (
        <button
          onClick={onAction}
          className="text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default SectionHeader;
