import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, ChevronLeft, ArrowRight, BarChart2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { ASSESSMENT_QUESTIONS, scoreAssessment } from '../utils/assessment';
import { CAREERS } from '../data/careers';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/shared/GlassCard';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';

const TOTAL = ASSESSMENT_QUESTIONS.length;

const AssessmentPage = () => {
  const { updateUser } = useAuth();
  const { addNotification } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0 = intro, 1..39 = questions, 40 = results
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const currentQ = ASSESSMENT_QUESTIONS[step - 1];
  const progress = step === 0 ? 0 : Math.round((step / TOTAL) * 100);

  const handleAnswer = (value) => {
    const newAnswers = { ...answers, [currentQ.id]: value };
    setAnswers(newAnswers);
    if (step < TOTAL) {
      setTimeout(() => setStep((s) => s + 1), 200);
    }
  };

  const handleFinish = (latestAnswers) => {
    const answersToScore = latestAnswers || answers;
    const { sorted, dimensionScores } = scoreAssessment(answersToScore);
    setResults({ sorted, dimensionScores });
    setStep(TOTAL + 1);
  };

  const handleChooseRole = (role) => {
    updateUser({ selectedRole: role });
    addNotification(`🎯 Career role set to: ${role}`);
    toast.success(`Career path set to ${role}!`);
    navigate('/roadmap');
  };

  // User is on the last question — always allow finishing (they may have just answered it)
  const canFinish = step === TOTAL;

  // Intro screen
  if (step === 0) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Career Assessment</h1>
          <p className="text-sm text-slate-400 mt-1">Discover the career path that matches your strengths</p>
        </div>
        <GlassCard className="p-8" hover={false}>
          <div className="text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl gradient-btn flex items-center justify-center mx-auto">
              <BarChart2 size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-100 mb-2">39-Question Career Profiler</h2>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md mx-auto">
                Answer honestly to get the most accurate career recommendations. Your responses are analyzed across
                7 dimensions: creativity, logic, teamwork, leadership, technical aptitude, communication, and analytical thinking.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[['⏱️', '10 min', 'Estimated time'], ['📊', '7', 'Dimensions'], ['🎯', '9', 'Career matches']].map(([emoji, val, label]) => (
                <div key={label} className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <div className="text-lg">{emoji}</div>
                  <div className="text-base font-bold text-slate-100">{val}</div>
                  <div className="text-xs text-slate-500">{label}</div>
                </div>
              ))}
            </div>
            <Button onClick={() => setStep(1)} className="mt-4 px-8">
              Start Assessment <ArrowRight size={15} />
            </Button>
          </div>
        </GlassCard>
      </div>
    );
  }

  // Results screen
  if (step === TOTAL + 1 && results) {
    const topRole = results.sorted[0];
    const career = CAREERS[topRole.career] || {};
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Your Career Matches</h1>
          <p className="text-sm text-slate-400 mt-1">Based on your assessment responses</p>
        </div>

        {/* Top 3 matches */}
        <div className="space-y-3">
          {results.sorted.map(({ career: role, score }, i) => {
            const c = CAREERS[role] || {};
            return (
              <motion.div
                key={role}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className={`p-5 ${i === 0 ? 'border-violet-500/30' : ''}`} hover={false}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center text-xl flex-shrink-0">
                        {c.icon || '💼'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-base font-semibold text-slate-100">{role}</h3>
                          {i === 0 && <Badge variant="primary" size="xs">Best Match</Badge>}
                        </div>
                        <p className="text-xs text-slate-400 mb-3">{c.description || ''}</p>
                        <ProgressBar value={score} height="sm" color={i === 0 ? 'gradient' : 'primary'} showLabel />
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xl font-bold text-slate-100">{score}%</div>
                      <div className="text-xs text-slate-500">match</div>
                    </div>
                  </div>
                  {i === 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-700/50">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Required Skills</div>
                          <div className="flex flex-wrap gap-1">
                            {(c.requiredSkills || []).slice(0, 4).map((sk) => (
                              <Badge key={sk} variant="default" size="xs">{sk}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Time to Job Ready</div>
                          <div className="text-sm font-medium text-slate-300">{c.timeToReady || 'Varies'}</div>
                          <div className="text-xs text-slate-500 mt-1">{c.avgSalary || ''}</div>
                        </div>
                      </div>
                      <Button onClick={() => handleChooseRole(role)} className="w-full sm:w-auto justify-center">
                        Choose This Career Path <ArrowRight size={14} />
                      </Button>
                    </div>
                  )}
                  {i > 0 && (
                    <div className="mt-3">
                      <button
                        onClick={() => handleChooseRole(role)}
                        className="text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors"
                      >
                        Choose this path instead →
                      </button>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Dimension scores */}
        <GlassCard className="p-6" hover={false}>
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Dimension Scores</h3>
          <div className="space-y-3">
            {Object.entries(results.dimensionScores).map(([dim, score]) => (
              <ProgressBar
                key={dim}
                value={score}
                label={dim.charAt(0).toUpperCase() + dim.slice(1)}
                height="sm"
                showLabel
              />
            ))}
          </div>
        </GlassCard>
      </div>
    );
  }

  // Question screen
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-500">Question {step} of {TOTAL}</span>
          <span className="text-xs text-slate-500">{progress}% complete</span>
        </div>
        <ProgressBar value={progress} height="sm" color="gradient" />
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <GlassCard className="p-6 sm:p-8" hover={false}>
            <div className="mb-2">
              <span className="text-xs font-semibold text-violet-400 uppercase tracking-widest">
                {currentQ?.dimension}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-slate-100 mb-6 leading-relaxed">{currentQ?.text}</h2>
            <div className="space-y-2">
              {currentQ?.options.map((option, idx) => {
                const value = idx + 1;
                const isSelected = answers[currentQ.id] === value;
                return (
                  <motion.button
                    key={option}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(value)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all duration-200 ${
                      isSelected
                        ? 'gradient-btn text-white border-transparent'
                        : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-violet-500/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                        isSelected ? 'border-white bg-white/20' : 'border-slate-600'
                      }`}>
                        {isSelected && <CheckCircle2 size={12} className="text-white" />}
                      </div>
                      {option}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button
          variant="ghost"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step <= 1}
          icon={<ChevronLeft size={15} />}
        >
          Back
        </Button>
        {step === TOTAL ? (
          <Button onClick={() => handleFinish(answers)} className="cursor-pointer">
            See Results <ArrowRight size={15} />
          </Button>
        ) : (
          <Button
            variant="ghost"
            onClick={() => setStep((s) => s + 1)}
            disabled={!answers[currentQ?.id]}
          >
            Skip <ChevronRight size={15} />
          </Button>
        )}
      </div>
    </div>
  );
};

export default AssessmentPage;
