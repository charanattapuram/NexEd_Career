import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Zap, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/shared/GlassCard';
import SectionHeader from '../components/shared/SectionHeader';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Dropdown from '../components/ui/Dropdown';
import ProgressBar from '../components/ui/ProgressBar';
import EmptyState from '../components/ui/EmptyState';

const CATEGORIES = ['Frontend', 'Backend', 'Data', 'Cloud', 'DevOps', 'Design', 'Other'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
const LEVEL_COLORS = { Beginner: 'success', Intermediate: 'primary', Advanced: 'warning', Expert: 'gold' };
const LEVEL_PROGRESS = { Beginner: 25, Intermediate: 50, Advanced: 75, Expert: 100 };

const defaultForm = { name: '', category: 'Frontend', level: 'Beginner', yearsExp: '0', notes: '' };

const SkillsPage = () => {
  const { skills, addSkill, editSkill, deleteSkill } = useApp();
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(defaultForm);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.id]: e.target.value }));

  const filtered = skills.filter((sk) => {
    const matchSearch = sk.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'All' || sk.category === filterCat;
    return matchSearch && matchCat;
  });

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const catSkills = filtered.filter((s) => s.category === cat);
    if (catSkills.length > 0) acc[cat] = catSkills;
    return acc;
  }, {});

  const openAdd = () => { setForm(defaultForm); setEditingId(null); setShowAdd(true); };
  const openEdit = (skill) => {
    setForm({ name: skill.name, category: skill.category, level: skill.level, yearsExp: skill.yearsExp || '0', notes: skill.notes || '' });
    setEditingId(skill.id);
    setShowAdd(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) { toast.error('Skill name is required'); return; }
    if (editingId) {
      editSkill(editingId, form);
      toast.success('Skill updated');
    } else {
      addSkill(form);
      toast.success('Skill added 🎯');
    }
    setShowAdd(false);
    setEditingId(null);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Remove "${name}" from your skills?`)) {
      deleteSkill(id);
      toast.success('Skill removed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Skills</h1>
          <p className="text-sm text-slate-400 mt-0.5">{skills.length} skills tracked across {Object.keys(grouped).length} categories</p>
        </div>
        <Button onClick={openAdd} icon={<Plus size={15} />}>Add Skill</Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            placeholder="Search skills…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-slate-800/80 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                filterCat === cat
                  ? 'gradient-btn text-white'
                  : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600 hover:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skills by Category */}
      {Object.keys(grouped).length === 0 ? (
        <EmptyState
          icon={Zap}
          title="No skills yet"
          description="Add your first skill to start tracking your proficiency and progress"
          action={openAdd}
          actionLabel="Add Your First Skill"
        />
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([category, catSkills]) => (
            <div key={category}>
              <div className="flex items-center gap-2 mb-3">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{category}</div>
                <div className="flex-1 h-px bg-slate-800" />
                <div className="text-xs text-slate-600">{catSkills.length}</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {catSkills.map((skill) => (
                  <motion.div
                    key={skill.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-4 group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-sm font-semibold text-slate-200">{skill.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{skill.yearsExp || 0} yr{skill.yearsExp !== '1' ? 's' : ''} experience</div>
                      </div>
                      <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEdit(skill)} className="p-1 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-700 transition-colors">
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => handleDelete(skill.id, skill.name)} className="p-1 rounded-md text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={LEVEL_COLORS[skill.level]} size="xs">{skill.level}</Badge>
                    </div>
                    <ProgressBar value={LEVEL_PROGRESS[skill.level]} height="xs" color="primary" />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        title={editingId ? 'Edit Skill' : 'Add Skill'}
      >
        <div className="space-y-4">
          <Input id="name" label="Skill Name" placeholder="e.g. React, Python, Figma" value={form.name} onChange={handleChange} />
          <div className="grid grid-cols-2 gap-3">
            <Dropdown id="category" label="Category" value={form.category} onChange={handleChange} options={CATEGORIES} />
            <Dropdown id="level" label="Proficiency Level" value={form.level} onChange={handleChange} options={LEVELS} />
          </div>
          <Input id="yearsExp" label="Years of Experience" type="number" placeholder="0" value={form.yearsExp} onChange={handleChange} />
          <div className="flex gap-3 pt-2">
            <Button onClick={handleSave} className="flex-1 justify-center">
              {editingId ? 'Save Changes' : 'Add Skill'}
            </Button>
            <Button variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SkillsPage;
