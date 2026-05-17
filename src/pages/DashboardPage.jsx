import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Zap, BookOpen, Flame, Trophy, TrendingUp,
  ArrowRight, ClipboardList, Map, CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import StatCard from '../components/shared/StatCard';
import GlassCard from '../components/shared/GlassCard';
import Button from '../components/ui/Button';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const fadeIn = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.07 } } };

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const { skills, careerScore, completedCount, progress, leaderboard } = useApp();
  const navigate = useNavigate();

  const userRank = leaderboard.find((e) => e.isCurrentUser)?.rank || '–';
  const totalResources = 12;
  const overallProgress = Math.min(100, Math.round((completedCount / totalResources) * 100));
  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 17 ? 'Good afternoon' : 'Good evening';

  const quickActions = [
    { label: 'Take Assessment', desc: 'Discover your career match', icon: ClipboardList, path: '/assessment', color: 'text-violet-400' },
    { label: 'View Roadmap', desc: 'Resume learning path', icon: Map, path: '/roadmap', color: 'text-cyan-400' },
    { label: 'Browse Resources', desc: 'Find your next course', icon: BookOpen, path: '/resources', color: 'text-emerald-400' },
    { label: 'Leaderboard', desc: 'Check your ranking', icon: Trophy, path: '/leaderboard', color: 'text-amber-400' },
  ];

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-6">
      {/* Welcome Section */}
      <motion.div variants={fadeIn} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">
            {greeting}, <span className="gradient-text">{currentUser?.name?.split(' ')[0]}</span> 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {currentUser?.selectedRole
              ? `You're on the path to becoming a ${currentUser.selectedRole}`
              : 'Take your career assessment to get started'}
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <Flame size={16} className="text-amber-400" />
          <span className="text-sm font-semibold text-amber-400">{currentUser?.streak || 1} day streak</span>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={fadeIn} className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Skills" value={skills.length} icon={Zap} color="primary" />
        <StatCard title="Learning Hours" value={`${currentUser?.learningHours || 0}h`} icon={BookOpen} color="cyan" />
        <StatCard title="Day Streak" value={currentUser?.streak || 1} icon={Flame} color="warning" />
        <StatCard title="Leaderboard Rank" value={`#${userRank}`} icon={Trophy} color="gold" />
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Career Score (dominant) */}
        <motion.div variants={fadeIn}>
          <GlassCard className="p-6 h-full" hover={false}>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Career Score</div>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 flex-shrink-0">
                <CircularProgressbar
                  value={Math.min(100, Math.round((careerScore / 5000) * 100))}
                  text={`${careerScore}`}
                  styles={buildStyles({
                    textSize: '18px',
                    textColor: '#f1f5f9',
                    pathColor: '#7c3aed',
                    trailColor: '#1e293b',
                    pathTransitionDuration: 0.8,
                  })}
                />
              </div>
              <div className="flex-1">
                <div className="text-2xl font-bold text-slate-100">{careerScore}</div>
                <div className="text-xs text-slate-500 mb-3">Total points earned</div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Skill Score</span>
                    <span className="text-slate-300">{skills.reduce((s, sk) => s + ({ Beginner: 100, Intermediate: 250, Advanced: 500, Expert: 1000 }[sk.level] || 0), 0)} pts</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Resources</span>
                    <span className="text-slate-300">{completedCount * 50} pts</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Streak Bonus</span>
                    <span className="text-slate-300">{(currentUser?.streak || 1) * 10} pts</span>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Overall Progress */}
        <motion.div variants={fadeIn}>
          <GlassCard className="p-6 h-full" hover={false}>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Overall Progress</div>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 flex-shrink-0">
                <CircularProgressbar
                  value={overallProgress}
                  text={`${overallProgress}%`}
                  styles={buildStyles({
                    textSize: '20px',
                    textColor: '#f1f5f9',
                    pathColor: '#06b6d4',
                    trailColor: '#1e293b',
                    pathTransitionDuration: 0.8,
                  })}
                />
              </div>
              <div className="flex-1">
                <div className="text-2xl font-bold text-slate-100">{completedCount}/{totalResources}</div>
                <div className="text-xs text-slate-500 mb-3">Resources completed</div>
                {currentUser?.selectedRole ? (
                  <Button size="sm" variant="outline" onClick={() => navigate('/roadmap')} icon={<ArrowRight size={12} />}>
                    Resume Roadmap
                  </Button>
                ) : (
                  <Button size="sm" onClick={() => navigate('/assessment')} icon={<ClipboardList size={12} />}>
                    Take Assessment
                  </Button>
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Badges */}
        <motion.div variants={fadeIn}>
          <GlassCard className="p-6 h-full" hover={false}>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Recent Badges</div>
            {currentUser?.badges?.length > 0 ? (
              <div className="space-y-2">
                {currentUser.badges.slice(0, 4).map((badge, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-700/30">
                    <span className="text-lg">{badge.split(' ')[0]}</span>
                    <span className="text-sm text-slate-300">{badge.split(' ').slice(1).join(' ')}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-32 text-center">
                <Trophy size={24} className="text-slate-600 mb-2" />
                <p className="text-sm text-slate-500">Complete resources to earn badges</p>
              </div>
            )}
          </GlassCard>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={fadeIn}>
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Quick Actions</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map(({ label, desc, icon: Icon, path, color }) => (
            <GlassCard
              key={path}
              className="p-4 cursor-pointer"
              onClick={() => navigate(path)}
            >
              <Icon size={18} className={`${color} mb-2`} />
              <div className="text-sm font-medium text-slate-200 mb-0.5">{label}</div>
              <div className="text-xs text-slate-500">{desc}</div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Assessment CTA */}
      {!currentUser?.selectedRole && (
        <motion.div variants={fadeIn}>
          <GlassCard className="p-6" hover={false}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <ClipboardList size={18} className="text-violet-400" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-100">Discover your ideal career path</h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Take our 39-question assessment to get personalized career recommendations
                  </p>
                </div>
              </div>
              <Button onClick={() => navigate('/assessment')} className="flex-shrink-0">
                Start Assessment <ArrowRight size={14} />
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </motion.div>
  );
};

export default DashboardPage;
