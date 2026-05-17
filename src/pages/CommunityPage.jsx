import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, UserPlus, Check, Target } from 'lucide-react';
import toast from 'react-hot-toast';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/shared/GlassCard';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import EmptyState from '../components/ui/EmptyState';

const TAG_OPTIONS = ['React', 'Python', 'Data', 'AWS', 'UX', 'DevOps', 'JavaScript', 'SQL', 'Machine Learning', 'Docker'];

const CommunityPage = () => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const [groups, setGroups] = useState(() => getStorage(KEYS.GROUPS) || []);
  const [showCreate, setShowCreate] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', topic: '', description: '', weeklyGoal: '', tags: [] });

  const userId = currentUser?.id;
  const joinedGroups = groups.filter((g) => g.members?.includes(userId));
  const suggestedGroups = groups.filter((g) => !g.members?.includes(userId));

  const handleJoin = (groupId) => {
    const updated = groups.map((g) =>
      g.id === groupId
        ? { ...g, members: [...(g.members || []), userId], memberCount: (g.memberCount || 0) + 1 }
        : g
    );
    setGroups(updated);
    setStorage(KEYS.GROUPS, updated);
    const group = groups.find((g) => g.id === groupId);
    toast.success(`Joined "${group?.name}" 🎉`);
    addNotification(`👥 You joined: ${group?.name}`);
  };

  const handleLeave = (groupId) => {
    const updated = groups.map((g) =>
      g.id === groupId
        ? { ...g, members: (g.members || []).filter((m) => m !== userId), memberCount: Math.max(0, (g.memberCount || 0) - 1) }
        : g
    );
    setGroups(updated);
    setStorage(KEYS.GROUPS, updated);
    toast('Left the group', { icon: '👋' });
  };

  const handleCreate = () => {
    if (!newGroup.name.trim() || !newGroup.topic.trim()) {
      toast.error('Group name and topic are required');
      return;
    }
    const group = {
      id: `grp-${Date.now()}`,
      name: newGroup.name,
      topic: newGroup.topic,
      description: newGroup.description,
      weeklyGoal: newGroup.weeklyGoal,
      tags: newGroup.tags,
      members: [userId],
      memberCount: 1,
      createdAt: new Date().toISOString(),
    };
    const updated = [...groups, group];
    setGroups(updated);
    setStorage(KEYS.GROUPS, updated);
    setShowCreate(false);
    setNewGroup({ name: '', topic: '', description: '', weeklyGoal: '', tags: [] });
    toast.success(`Study group "${group.name}" created!`);
    addNotification(`🎓 Created new group: ${group.name}`);
  };

  const toggleTag = (tag) => {
    setNewGroup((g) => ({
      ...g,
      tags: g.tags.includes(tag) ? g.tags.filter((t) => t !== tag) : [...g.tags, tag],
    }));
  };

  const GroupCard = ({ group, joined }) => (
    <GlassCard className={`p-5 ${joined ? 'border-violet-500/20' : ''}`} hover={false}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-violet-500/20 flex items-center justify-center">
            <Users size={16} className="text-violet-400" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-200">{group.name}</div>
            <div className="text-xs text-slate-500">{group.topic}</div>
          </div>
        </div>
        {joined ? (
          <Button size="sm" variant="ghost" onClick={() => handleLeave(group.id)}>Leave</Button>
        ) : (
          <Button size="sm" onClick={() => handleJoin(group.id)} icon={<UserPlus size={13} />}>Join</Button>
        )}
      </div>

      {group.description && (
        <p className="text-xs text-slate-400 mb-3 leading-relaxed">{group.description}</p>
      )}

      {group.weeklyGoal && (
        <div className="flex items-start gap-2 mb-3 p-2.5 rounded-lg bg-slate-800/50">
          <Target size={12} className="text-violet-400 mt-0.5 flex-shrink-0" />
          <div>
            <span className="text-xs font-medium text-slate-400">Weekly Goal: </span>
            <span className="text-xs text-slate-300">{group.weeklyGoal}</span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex gap-1 flex-wrap">
          {group.tags?.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="primary" size="xs">{tag}</Badge>
          ))}
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Users size={11} />
          <span>{group.memberCount || group.members?.length || 0} members</span>
        </div>
      </div>
    </GlassCard>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Community</h1>
          <p className="text-sm text-slate-400 mt-0.5">Join study groups and learn together</p>
        </div>
        <Button onClick={() => setShowCreate(true)} icon={<Plus size={15} />}>Create Group</Button>
      </div>

      {/* My Groups */}
      <div>
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
          <Check size={12} className="text-emerald-400" /> My Groups ({joinedGroups.length})
        </div>
        {joinedGroups.length === 0 ? (
          <div className="py-6 text-center text-sm text-slate-500">
            You haven&apos;t joined any groups yet. Browse suggestions below.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {joinedGroups.map((g) => <GroupCard key={g.id} group={g} joined />)}
          </div>
        )}
      </div>

      {/* Suggested Groups */}
      <div>
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
          Suggested Groups ({suggestedGroups.length})
        </div>
        {suggestedGroups.length === 0 ? (
          <EmptyState icon={Users} title="No more groups" description="You've joined all available groups!" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestedGroups.map((g) => <GroupCard key={g.id} group={g} joined={false} />)}
          </div>
        )}
      </div>

      {/* Create Group Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Study Group" size="md">
        <div className="space-y-4">
          <Input
            id="name"
            label="Group Name"
            placeholder="e.g. React Builders"
            value={newGroup.name}
            onChange={(e) => setNewGroup((g) => ({ ...g, name: e.target.value }))}
          />
          <Input
            id="topic"
            label="Topic / Focus Area"
            placeholder="e.g. Frontend Development"
            value={newGroup.topic}
            onChange={(e) => setNewGroup((g) => ({ ...g, topic: e.target.value }))}
          />
          <Input
            id="description"
            label="Description (optional)"
            placeholder="What is this group about?"
            value={newGroup.description}
            onChange={(e) => setNewGroup((g) => ({ ...g, description: e.target.value }))}
          />
          <Input
            id="weeklyGoal"
            label="Weekly Goal (optional)"
            placeholder="e.g. Complete 2 React chapters"
            value={newGroup.weeklyGoal}
            onChange={(e) => setNewGroup((g) => ({ ...g, weeklyGoal: e.target.value }))}
          />
          <div>
            <div className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-2">Tags</div>
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    newGroup.tags.includes(tag)
                      ? 'gradient-btn text-white'
                      : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button onClick={handleCreate} className="flex-1 justify-center">Create Group</Button>
            <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CommunityPage;
