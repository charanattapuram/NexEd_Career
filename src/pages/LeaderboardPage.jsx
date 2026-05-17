import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Crown, Medal, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { updateLeaderboard } from '../utils/scoring';
import GlassCard from '../components/shared/GlassCard';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';

const RANK_ICONS = { 1: Crown, 2: Medal, 3: Star };
const RANK_COLORS = { 1: 'text-amber-400', 2: 'text-slate-300', 3: 'text-amber-600' };

const LeaderboardPage = () => {
  const { leaderboard, setLeaderboard } = useApp();

  useEffect(() => {
    setLeaderboard(updateLeaderboard());
  }, []);

  const currentUserEntry = leaderboard.find((e) => e.isCurrentUser);
  const topScore = leaderboard[0]?.score || 1;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Leaderboard</h1>
        <p className="text-sm text-slate-400 mt-0.5">Rankings based on skills, resources, and streaks</p>
      </div>

      {/* Your rank card */}
      {currentUserEntry && (
        <GlassCard className="p-5 border-violet-500/20" hover={false}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full gradient-btn flex items-center justify-center text-white font-bold text-lg">
                {currentUserEntry.avatar}
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-200">Your Ranking</div>
                <div className="text-xs text-slate-500">{currentUserEntry.role}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold gradient-text">#{currentUserEntry.rank}</div>
              <div className="text-xs text-slate-500">{currentUserEntry.score} pts</div>
            </div>
          </div>
          <div className="mt-3">
            <ProgressBar value={currentUserEntry.score} max={topScore} height="sm" color="gradient" />
          </div>
          <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Flame size={12} className="text-amber-400" />{currentUserEntry.streak} day streak</span>
            <span>{currentUserEntry.skillCount} skills</span>
            <span>{currentUserEntry.score} total points</span>
          </div>
        </GlassCard>
      )}

      {/* Scoring Guide */}
      <GlassCard className="p-5" hover={false}>
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Scoring System</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Beginner Skill', pts: '100', color: 'success' },
            { label: 'Intermediate', pts: '250', color: 'primary' },
            { label: 'Advanced', pts: '500', color: 'warning' },
            { label: 'Expert', pts: '1000', color: 'gold' },
            { label: 'Resource Done', pts: '50', color: 'cyan' },
            { label: 'Daily Streak', pts: '×10', color: 'warning' },
            { label: 'Community', pts: '50–200', color: 'primary' },
            { label: 'First Badge', pts: 'Bonus', color: 'success' },
          ].map(({ label, pts, color }) => (
            <div key={label} className="text-center p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <div className="text-base font-bold gradient-text">{pts}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Leaderboard Table */}
      <GlassCard className="overflow-hidden" hover={false}>
        <div className="px-5 py-4 border-b border-slate-700/50">
          <h2 className="text-base font-semibold text-slate-200">Global Rankings</h2>
        </div>
        <div className="divide-y divide-slate-700/30">
          {leaderboard.map((entry) => {
            const RankIcon = RANK_ICONS[entry.rank];
            const rankColor = RANK_COLORS[entry.rank] || 'text-slate-500';
            const isMe = entry.isCurrentUser;
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`flex items-center gap-4 px-5 py-4 transition-colors ${
                  isMe ? 'bg-violet-500/5' : 'hover:bg-slate-800/30'
                }`}
              >
                {/* Rank */}
                <div className={`w-8 text-center font-bold ${rankColor}`}>
                  {RankIcon ? <RankIcon size={18} className="mx-auto" /> : <span className="text-sm">{entry.rank}</span>}
                </div>

                {/* Avatar */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                  isMe ? 'gradient-btn text-white' : 'bg-slate-700 text-slate-300'
                }`}>
                  {entry.avatar}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold ${isMe ? 'text-violet-300' : 'text-slate-200'}`}>
                      {entry.name}
                    </span>
                    {isMe && <Badge variant="primary" size="xs">You</Badge>}
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-slate-500">{entry.role}</span>
                    <span className="flex items-center gap-0.5 text-xs text-amber-400">
                      <Flame size={10} />{entry.streak}d
                    </span>
                    <span className="text-xs text-slate-600">{entry.skillCount} skills</span>
                  </div>
                  {/* Badges */}
                  {entry.badges?.length > 0 && (
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {entry.badges.slice(0, 2).map((b, i) => (
                        <span key={i} className="text-xs">{b}</span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Score */}
                <div className="text-right flex-shrink-0">
                  <div className="text-base font-bold text-slate-100">{entry.score.toLocaleString()}</div>
                  <div className="text-xs text-slate-500">pts</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
};

export default LeaderboardPage;
