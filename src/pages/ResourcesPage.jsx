import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Code2, ExternalLink, Filter, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { RESOURCES, RESOURCE_CATEGORIES, RESOURCE_TYPES, RESOURCE_DIFFICULTIES } from '../data/resources';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/shared/GlassCard';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';

const TYPE_ICONS = { certification: Award, course: BookOpen, project: Code2 };
const TYPE_COLORS = { certification: 'gold', course: 'cyan', project: 'success' };
const DIFF_COLORS = { Beginner: 'success', Intermediate: 'warning', Advanced: 'danger' };

const ResourcesPage = () => {
  const { progress, markResourceComplete, unmarkResourceComplete, addNotification } = useApp();
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [difficulty, setDifficulty] = useState('All');

  const completedResources = progress.completedResources || {};

  const filtered = RESOURCES.filter((r) => {
    return (
      (category === 'All' || r.category === category) &&
      (type === 'All' || r.type === type) &&
      (difficulty === 'All' || r.difficulty === difficulty)
    );
  });

  const handleToggle = (resource) => {
    if (completedResources[resource.id]) {
      unmarkResourceComplete(resource.id);
      toast('Marked as incomplete', { icon: '↩️' });
    } else {
      markResourceComplete(resource.id);
      toast.success(`Completed: ${resource.title} 🎉`);
      addNotification(`📚 Resource completed: ${resource.title}`);
    }
  };

  const completedCount = Object.values(completedResources).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Resources</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {completedCount} of {RESOURCES.length} resources completed
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <CheckCircle2 size={14} className="text-emerald-400" />
          <span className="text-sm font-medium text-emerald-400">{completedCount} completed</span>
        </div>
      </div>

      {/* Filters */}
      <GlassCard className="p-4" hover={false}>
        <div className="flex items-center gap-2 mb-3">
          <Filter size={13} className="text-slate-500" />
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Filters</span>
        </div>
        <div className="space-y-3">
          <div>
            <div className="text-xs text-slate-600 mb-2">Category</div>
            <div className="flex gap-2 flex-wrap">
              {RESOURCE_CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => setCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${category === cat ? 'gradient-btn text-white' : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div>
              <div className="text-xs text-slate-600 mb-2">Type</div>
              <div className="flex gap-2">
                {RESOURCE_TYPES.map((t) => (
                  <button key={t} onClick={() => setType(t)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all ${type === t ? 'gradient-btn text-white' : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-2">Difficulty</div>
              <div className="flex gap-2">
                {RESOURCE_DIFFICULTIES.map((d) => (
                  <button key={d} onClick={() => setDifficulty(d)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${difficulty === d ? 'gradient-btn text-white' : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'}`}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Resource Grid */}
      {filtered.length === 0 ? (
        <EmptyState icon={BookOpen} title="No resources match" description="Try adjusting your filters" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((resource) => {
            const isDone = completedResources[resource.id];
            const Icon = TYPE_ICONS[resource.type] || BookOpen;
            return (
              <motion.div
                key={resource.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <GlassCard className={`p-5 h-full flex flex-col ${isDone ? 'border-emerald-500/20' : ''}`} hover={false}>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDone ? 'bg-emerald-500/20' : 'bg-slate-700/50'}`}>
                      <Icon size={16} className={isDone ? 'text-emerald-400' : 'text-slate-400'} />
                    </div>
                    {isDone && (
                      <div className="flex items-center gap-1 text-xs text-emerald-400">
                        <CheckCircle2 size={12} />
                        <span>Done</span>
                      </div>
                    )}
                  </div>

                  <h3 className={`text-sm font-semibold mb-1 ${isDone ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                    {resource.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3 flex-1 leading-relaxed">{resource.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <Badge variant={TYPE_COLORS[resource.type]} size="xs">{resource.type}</Badge>
                    <Badge variant={DIFF_COLORS[resource.difficulty]} size="xs">{resource.difficulty}</Badge>
                    {resource.free && <Badge variant="success" size="xs">Free</Badge>}
                    <span className="text-xs text-slate-500 self-center">{resource.duration}</span>
                  </div>

                  <div className="text-xs text-slate-600 mb-3">{resource.provider}</div>

                  <div className="flex gap-2 mt-auto">
                    <Button
                      size="sm"
                      variant={isDone ? 'ghost' : 'primary'}
                      onClick={() => handleToggle(resource)}
                      className="flex-1 justify-center"
                    >
                      {isDone ? 'Mark Incomplete' : 'Mark Complete'}
                    </Button>
                    {resource.url && resource.url !== '#' && (
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-slate-700/50 text-slate-400 hover:text-slate-300 hover:bg-slate-700 transition-colors flex items-center"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ResourcesPage;
