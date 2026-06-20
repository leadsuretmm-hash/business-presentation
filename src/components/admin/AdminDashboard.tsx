import { useState } from 'react';
import { motion } from 'framer-motion';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { LayoutDashboard, Grid2x2 as Grid, FileText, LogOut, Plus, CreditCard as Edit2, Trash2, X, Save } from 'lucide-react';
import { useCollection, useDocument } from '../../hooks/useFirestore';
import type { PortfolioItem } from '../../types';

type AdminTab = 'overview' | 'portfolio' | 'content';

const defaultStats = [
  { label: 'Portfolio Items', value: '0' },
  { label: 'Services', value: '7' },
  { label: 'Team Members', value: '20' },
  { label: 'Projects Done', value: '100+' },
];

function PortfolioManager() {
  const { data: items, add, update, remove } = useCollection<PortfolioItem>('portfolio', 'createdAt');
  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  const emptyForm: PortfolioItem = { title: '', category: 'Web App', imageUrl: '', description: '', problem: '', solution: '', outcome: '' };
  const [form, setForm] = useState<PortfolioItem>(emptyForm);

  const openAdd = () => { setForm(emptyForm); setEditing(null); setShowForm(true); };
  const openEdit = (item: PortfolioItem) => { setForm(item); setEditing(item); setShowForm(true); };

  const handleSave = async () => {
    if (editing?.id) {
      await update(editing.id, { ...form });
    } else {
      await add({ ...form, createdAt: Date.now() } as PortfolioItem & { createdAt: number });
    }
    setShowForm(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this item?')) await remove(id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-bold">Portfolio ({items.length})</h3>
        <button onClick={openAdd} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-500 text-white text-xs font-medium">
          <Plus size={13} /> Add Item
        </button>
      </div>

      <div className="space-y-2">
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#1a1a1a] border border-gray-800">
            {item.imageUrl && <img src={item.imageUrl} alt="" className="w-10 h-10 rounded-lg object-cover" />}
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{item.title}</p>
              <p className="text-gray-500 text-xs">{item.category}</p>
            </div>
            <div className="flex gap-1">
              <button onClick={() => openEdit(item)} className="w-7 h-7 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white">
                <Edit2 size={12} />
              </button>
              <button onClick={() => item.id && handleDelete(item.id)} className="w-7 h-7 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-red-400">
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-gray-600 text-sm text-center py-8">No portfolio items. Add your first!</p>}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="w-full max-w-md bg-[#111] border border-gray-800 rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-white font-bold">{editing ? 'Edit Item' : 'Add Item'}</h4>
              <button onClick={() => setShowForm(false)}><X size={16} className="text-gray-500" /></button>
            </div>
            <div className="space-y-3">
              {[
                { key: 'title', label: 'Title', type: 'text' },
                { key: 'imageUrl', label: 'Image URL', type: 'url' },
                { key: 'description', label: 'Description', type: 'text' },
                { key: 'problem', label: 'Problem', type: 'text' },
                { key: 'solution', label: 'Solution', type: 'text' },
                { key: 'outcome', label: 'Outcome', type: 'text' },
              ].map(({ key, label, type }) => (
                <div key={key}>
                  <label className="block text-xs text-gray-400 mb-1">{label}</label>
                  <input
                    type={type}
                    value={form[key as keyof PortfolioItem] as string || ''}
                    onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                    className="w-full bg-[#0B0B0B] border border-gray-700 text-white text-sm px-3 py-2 rounded-lg outline-none focus:border-blue-500"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs text-gray-400 mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm(prev => ({ ...prev, category: e.target.value as PortfolioItem['category'] }))}
                  className="w-full bg-[#0B0B0B] border border-gray-700 text-white text-sm px-3 py-2 rounded-lg outline-none focus:border-blue-500"
                >
                  {['Web App', 'Website', 'Mobile App', 'Digital Product'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <button onClick={handleSave} className="w-full mt-4 py-2.5 rounded-xl bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2">
              <Save size={14} /> Save
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function ContentManager() {
  const { data: about, save: saveAbout } = useDocument<{ title: string; desc: string }>('content', 'about');
  const [form, setForm] = useState({ title: about?.title || '', desc: about?.desc || '' });
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await saveAbout(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-white font-bold">Content Management</h3>
      <div className={`p-4 rounded-xl bg-[#1a1a1a] border border-gray-800`}>
        <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">About Section</h4>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Tagline</label>
            <input
              value={form.title}
              onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
              placeholder="Enter tagline..."
              className="w-full bg-[#0B0B0B] border border-gray-700 text-white text-sm px-3 py-2 rounded-lg outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Description</label>
            <textarea
              rows={3}
              value={form.desc}
              onChange={e => setForm(p => ({ ...p, desc: e.target.value }))}
              placeholder="Enter description..."
              className="w-full bg-[#0B0B0B] border border-gray-700 text-white text-sm px-3 py-2 rounded-lg outline-none focus:border-blue-500 resize-none"
            />
          </div>
          <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5">
            <Save size={12} /> {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [tab, setTab] = useState<AdminTab>('overview');
  const { data: items } = useCollection<PortfolioItem>('portfolio');

  const handleLogout = () => signOut(auth);

  const tabs = [
    { id: 'overview' as AdminTab, label: 'Overview', icon: LayoutDashboard },
    { id: 'portfolio' as AdminTab, label: 'Portfolio', icon: Grid },
    { id: 'content' as AdminTab, label: 'Content', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-[#111]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm" style={{ background: 'linear-gradient(135deg, #3B82F6, #F59E0B)' }}>T</div>
          <div>
            <p className="text-white font-bold text-sm">TMM Admin</p>
            <p className="text-gray-500 text-xs">Content Management</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-1.5 text-gray-400 hover:text-white text-xs px-3 py-1.5 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors">
          <LogOut size={13} /> Logout
        </button>
      </div>

      <div className="flex gap-1 p-3 bg-[#111] border-b border-gray-800">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              tab === id ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      <div className="p-4 max-w-2xl mx-auto">
        {tab === 'overview' && (
          <div>
            <h2 className="text-xl font-black mb-4">Dashboard</h2>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {defaultStats.map((s, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#111] border border-gray-800">
                  <div className="text-2xl font-black text-white">{i === 0 ? items.length : s.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-[#111] border border-gray-800">
              <p className="text-sm text-gray-400">Welcome to the TMM Admin Panel. Manage your portfolio, edit content, and track business updates from here.</p>
            </div>
          </div>
        )}
        {tab === 'portfolio' && <PortfolioManager />}
        {tab === 'content' && <ContentManager />}
      </div>
    </div>
  );
}
