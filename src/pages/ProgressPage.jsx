import { motion } from 'framer-motion';
import { Award, Trophy, Flame, CheckCircle2, Star, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/shared/GlassCard';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const ALL_BADGES = [
  { id: 'first-step', emoji: '🎯', name: 'First Step', desc: 'Complete your first resource', key: '🎯 First Step' },
  { id: 'resource-hunter', emoji: '📚', name: 'Resource Hunter', desc: 'Complete 5 resources', key: '📚 Resource Hunter' },
  { id: 'achiever', emoji: '🏆', name: 'Achiever', desc: 'Complete 10 resources', key: '🏆 Achiever' },
  { id: 'streak-7', emoji: '🔥', name: '7 Day Streak', desc: 'Maintain a 7-day learning streak', key: '🔥 7 Day Streak' },
  { id: 'skill-collector', emoji: '⭐', name: 'Skill Collector', desc: 'Add 5 or more skills', key: '⭐ Skill Collector' },
  { id: 'streak-king', emoji: '🔥', name: 'Streak King', desc: 'Maintain a 21-day streak', key: '🔥 Streak King' },
  { id: 'top-performer', emoji: '🌟', name: 'Top Performer', desc: 'Reach top 3 in leaderboard', key: '⭐ Top Performer' },
  { id: 'phase-finisher', emoji: '✅', name: 'Phase Finisher', desc: 'Complete a full roadmap phase', key: '✅ Phase Finisher' },
];

const MILESTONES = [
  { label: 'Account Created', done: true, desc: 'You joined NexEd' },
  { label: 'Career Assessment', done: (user) => !!user?.selectedRole, desc: 'Discover your career path' },
  { label: 'First Skill Added', done: (skills) => skills.length > 0, desc: 'Track your expertise' },
  { label: 'First Resource Done', done: (count) => count > 0, desc: 'Start your roadmap' },
  { label: '5 Resources Done', done: (count) => count >= 5, desc: 'Building momentum' },
  { label: '7-Day Streak', done: (user) => (user?.streak || 0) >= 7, desc: 'Consistency master' },
  { label: '5+ Skills', done: (skills) => skills.length >= 5, desc: 'Well-rounded learner' },
  { label: 'First Badge Earned', done: (user) => (user?.badges || []).length > 0, desc: 'Achievement unlocked' },
];

const ProgressPage = () => {
  const { currentUser } = useAuth();
  const { skills, completedCount, progress, careerScore } = useApp();

  const earnedBadges = currentUser?.badges || [];
  const overallPct = Math.min(100, Math.round((completedCount / 12) * 100));

  const getMilestoneDone = (m) => {
    if (m.done === true) return true;
    if (typeof m.done === 'function') {
      if (m.label.includes('Skill')) return m.done(skills);
      if (m.label.includes('Resource')) return m.done(completedCount);
      return m.done(currentUser);
    }
    return false;
  };

  const milestonesDone = MILESTONES.filter((m) => getMilestoneDone(m)).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Progress & Badges</h1>
        <p className="text-sm text-slate-400 mt-0.5">Track your achievements and milestones</p>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Progress Circle */}
        <GlassCard className="p-6 flex items-center gap-5" hover={false}>
          <div className="w-20 h-20 flex-shrink-0">
            <CircularProgressbar
              value={overallPct}
              text={`${overallPct}%`}
              styles={buildStyles({
                textSize: '22px',
                textColor: '#f1f5f9',
                pathColor: '#7c3aed',
                trailColor: '#1e293b',
              })}
            />
          </div>
          <div>
            <div className="text-base font-semibold text-slate-100">Overall Progress</div>
            <div className="text-xs text-slate-500">{completedCount} resources done</div>
          </div>
        </GlassCard>

        {/* Badges */}
        <GlassCard className="p-6 flex items-center gap-5" hover={false}>
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            <Award size={24} className="text-amber-400" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">{earnedBadges.length}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide">Badges Earned</div>
            <div className="text-xs text-slate-600 mt-0.5">{ALL_BADGES.length - earnedBadges.length} remaining</div>
          </div>
        </GlassCard>

        {/* Career Score */}
        <GlassCard className="p-6 flex items-center gap-5" hover={false}>
          <div className="w-14 h-14 rounded-2xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
            <Trophy size={24} className="text-violet-400" />
          </div>
          <div>
            <div className="text-2xl font-bold gradient-text">{careerScore}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide">Career Score</div>
            <div className="text-xs text-slate-600 mt-0.5">{currentUser?.streak || 1} day streak active</div>
          </div>
        </GlassCard>
      </div>

      {/* Badges Grid */}
      <div>
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Achievement Badges</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {ALL_BADGES.map((badge) => {
            const earned = earnedBadges.includes(badge.key);
            return (
              <motion.div
                key={badge.id}
                whileHover={{ y: -2 }}
                className={`glass-card p-4 text-center transition-all duration-200 ${
                  earned ? 'border-amber-500/30' : 'opacity-60'
                }`}
              >
                <div className={`text-3xl mb-2 ${earned ? '' : 'grayscale opacity-40'}`}>
                  {badge.emoji}
                </div>
                <div className={`text-xs font-semibold mb-1 ${earned ? 'text-slate-200' : 'text-slate-500'}`}>
                  {badge.name}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">{badge.desc}</div>
                {earned ? (
                  <div className="flex items-center justify-center gap-1 mt-2 text-xs text-emerald-400">
                    <CheckCircle2 size={11} />
                    <span>Earned</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-1 mt-2 text-xs text-slate-600">
                    <Lock size={11} />
                    <span>Locked</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Milestone Timeline */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Milestone Timeline</div>
          <div className="text-xs text-slate-500">{milestonesDone}/{MILESTONES.length} reached</div>
        </div>
        <GlassCard className="p-5" hover={false}>
          <div className="mb-3">
            <ProgressBar value={milestonesDone} max={MILESTONES.length} height="sm" color="gradient" showLabel />
          </div>
          <div className="space-y-0">
            {MILESTONES.map((m, i) => {
              const done = getMilestoneDone(m);
              return (
                <div key={i} className="flex gap-4 py-3 border-b border-slate-700/30 last:border-0">
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-colors ${
                      done ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-600'
                    }`}>
                      {done ? <CheckCircle2 size={14} /> : <Star size={12} />}
                    </div>
                    {i < MILESTONES.length - 1 && (
                      <div className={`w-0.5 h-4 ${done ? 'bg-emerald-500/30' : 'bg-slate-700'}`} />
                    )}
                  </div>
                  <div className="flex-1 pt-0.5">
                    <div className={`text-sm font-medium ${done ? 'text-slate-200' : 'text-slate-500'}`}>
                      {m.label}
                    </div>
                    <div className="text-xs text-slate-600">{m.desc}</div>
                  </div>
                  {done && <Badge variant="success" size="xs">Done</Badge>}
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Skill Summary */}
      <div>
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Skill Summary</div>
        {skills.length === 0 ? (
          <div className="text-sm text-slate-500 py-4 text-center">No skills added yet</div>
        ) : (
          <GlassCard className="p-5" hover={false}>
            <div className="space-y-3">
              {['Expert', 'Advanced', 'Intermediate', 'Beginner'].map((level) => {
                const count = skills.filter((s) => s.level === level).length;
                const pts = { Expert: 1000, Advanced: 500, Intermediate: 250, Beginner: 100 }[level];
                return count > 0 ? (
                  <div key={level} className="flex items-center gap-3">
                    <div className="w-24 text-xs text-slate-400">{level}</div>
                    <div className="flex-1">
                      <ProgressBar value={count} max={Math.max(skills.length, 1)} height="sm" color="primary" />
                    </div>
                    <div className="text-xs text-slate-500 w-24 text-right">
                      {count} skill{count !== 1 ? 's' : ''} · {count * pts} pts
                    </div>
                  </div>
                ) : null;
              })}
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
};

export default ProgressPage;
