import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Map, CheckCircle2, Circle, ChevronDown, ChevronUp,
  ExternalLink, BookOpen, Award, Code2, ArrowRight, Lock
} from 'lucide-react';
import toast from 'react-hot-toast';
import ReactConfetti from 'react-confetti';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { getRoadmapForRole, CAREERS } from '../data/careers';
import GlassCard from '../components/shared/GlassCard';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';

const TYPE_ICONS = { course: BookOpen, certification: Award, project: Code2 };
const TYPE_COLORS = { course: 'cyan', certification: 'gold', project: 'success' };

const RoadmapPage = () => {
  const { currentUser } = useAuth();
  const { progress, markResourceComplete, unmarkResourceComplete, addNotification } = useApp();
  const navigate = useNavigate();
  const [expandedPhase, setExpandedPhase] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);

  const role = currentUser?.selectedRole;
  const phases = role ? getRoadmapForRole(role) : null;
  const career = role ? (CAREERS[role] || {}) : null;

  const completedResources = progress.completedResources || {};

  const phaseProgress = (phase) => {
    const total = phase.resources.length;
    const done = phase.resources.filter((r) => completedResources[r.id]).length;
    return { done, total, pct: Math.round((done / total) * 100) };
  };

  const totalProgress = phases ? (() => {
    const all = phases.flatMap((p) => p.resources);
    const done = all.filter((r) => completedResources[r.id]).length;
    return { done, total: all.length, pct: Math.round((done / all.length) * 100) };
  })() : { done: 0, total: 0, pct: 0 };

  const handleToggleResource = useCallback((resource) => {
    const wasDone = completedResources[resource.id];
    if (wasDone) {
      unmarkResourceComplete(resource.id);
      toast('Marked as incomplete', { icon: '↩️' });
    } else {
      markResourceComplete(resource.id);
      toast.success(`Completed: ${resource.title}`);
      addNotification(`✅ Completed: ${resource.title}`);

      // Check if phase complete
      const phase = phases?.find((p) => p.resources.some((r) => r.id === resource.id));
      if (phase) {
        const { done, total } = phaseProgress(phase);
        if (done + 1 >= total) {
          setShowConfetti(true);
          toast.success(`🎉 Phase ${phase.phase} Complete!`, { duration: 4000 });
          setTimeout(() => setShowConfetti(false), 5000);
        }
      }
    }
  }, [completedResources, markResourceComplete, unmarkResourceComplete, addNotification, phases]);

  if (!role) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
          <Map size={24} className="text-slate-500" />
        </div>
        <h2 className="text-xl font-semibold text-slate-200 mb-2">No roadmap yet</h2>
        <p className="text-sm text-slate-400 max-w-sm mb-6">Complete the career assessment to generate your personalized learning roadmap</p>
        <Button onClick={() => navigate('/assessment')}>Take Assessment <ArrowRight size={14} /></Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {showConfetti && <ReactConfetti recycle={false} numberOfPieces={200} tweenDuration={4000} />}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{career?.icon}</span>
            <h1 className="text-2xl font-bold text-slate-100">{role} Roadmap</h1>
          </div>
          <p className="text-sm text-slate-400">{career?.timeToReady} estimated · {career?.avgSalary}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-slate-100">{totalProgress.pct}%</div>
          <div className="text-xs text-slate-500">{totalProgress.done}/{totalProgress.total} resources</div>
        </div>
      </div>

      {/* Overall Progress */}
      <GlassCard className="p-5" hover={false}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Overall Progress</span>
          <span className="text-xs text-slate-500">{totalProgress.done} of {totalProgress.total} completed</span>
        </div>
        <ProgressBar value={totalProgress.pct} height="md" color="gradient" />
        <div className="grid grid-cols-3 gap-4 mt-4">
          {phases.map((phase) => {
            const pp = phaseProgress(phase);
            return (
              <div key={phase.phase} className="text-center">
                <div className="text-sm font-semibold text-slate-300">Phase {phase.phase}</div>
                <div className="text-xs text-slate-500">{pp.done}/{pp.total}</div>
                <div className="mt-1">
                  <ProgressBar value={pp.pct} height="xs" color={pp.pct === 100 ? 'success' : 'primary'} />
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Required Skills */}
      {career?.requiredSkills && (
        <GlassCard className="p-5" hover={false}>
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Required Skills</div>
          <div className="flex flex-wrap gap-2">
            {career.requiredSkills.map((sk) => (
              <Badge key={sk} variant="primary" size="sm">{sk}</Badge>
            ))}
            {career.optionalSkills?.map((sk) => (
              <Badge key={sk} variant="default" size="sm">{sk}</Badge>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Phases */}
      <div className="space-y-3">
        {phases.map((phase) => {
          const pp = phaseProgress(phase);
          const isExpanded = expandedPhase === phase.phase;
          const isComplete = pp.pct === 100;
          const isLocked = phase.phase > 1 && phaseProgress(phases[phase.phase - 2]).pct < 50;

          return (
            <GlassCard key={phase.phase} className={`overflow-hidden ${isComplete ? 'border-emerald-500/30' : ''}`} hover={false}>
              {/* Phase Header */}
              <button
                onClick={() => setExpandedPhase(isExpanded ? null : phase.phase)}
                className="w-full flex items-center gap-4 p-5 text-left"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                  isComplete ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                }`}>
                  {isComplete ? <CheckCircle2 size={16} /> : phase.phase}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-semibold text-slate-200">Phase {phase.phase}: {phase.title}</span>
                    {isComplete && <Badge variant="success" size="xs">Complete</Badge>}
                    {isLocked && <Badge variant="default" size="xs"><Lock size={10} className="inline mr-1" />Locked</Badge>}
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-500">{phase.duration}</span>
                    <span className="text-xs text-slate-600">·</span>
                    <span className="text-xs text-slate-500">{pp.done}/{pp.total} resources</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="hidden sm:block w-20">
                    <ProgressBar value={pp.pct} height="xs" color={isComplete ? 'success' : 'primary'} />
                  </div>
                  {isExpanded ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
                </div>
              </button>

              {/* Phase Resources */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-0 space-y-2 border-t border-slate-700/50">
                      <p className="text-xs text-slate-500 pt-3 mb-3">{phase.description}</p>
                      {phase.resources.map((resource) => {
                        const isDone = completedResources[resource.id];
                        const Icon = TYPE_ICONS[resource.type] || BookOpen;
                        return (
                          <div
                            key={resource.id}
                            className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                              isDone
                                ? 'bg-emerald-500/5 border-emerald-500/20'
                                : 'bg-slate-800/40 border-slate-700/50 hover:border-slate-600'
                            }`}
                          >
                            <button
                              onClick={() => handleToggleResource(resource)}
                              className={`flex-shrink-0 transition-colors ${isDone ? 'text-emerald-400' : 'text-slate-600 hover:text-slate-400'}`}
                            >
                              {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                            </button>
                            <div className="flex-1 min-w-0">
                              <div className={`text-sm font-medium ${isDone ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                                {resource.title}
                              </div>
                              <div className="flex items-center gap-2 mt-0.5">
                                <Badge variant={TYPE_COLORS[resource.type]} size="xs">{resource.type}</Badge>
                                <span className="text-xs text-slate-500">{resource.duration}</span>
                                {resource.free && <Badge variant="success" size="xs">Free</Badge>}
                              </div>
                            </div>
                            {resource.url && resource.url !== '#' && (
                              <a
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-700 transition-colors flex-shrink-0"
                              >
                                <ExternalLink size={13} />
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};

export default RoadmapPage;
