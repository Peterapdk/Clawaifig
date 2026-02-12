
import React from 'react';
import { 
  LayoutDashboard, 
  Share2, 
  Cpu, 
  BrainCircuit, 
  Activity, 
  Settings, 
  Layers,
  Terminal,
  FileCode,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'nodes', icon: Layers, label: 'Automation Hub' },
    { id: 'skills', icon: BrainCircuit, label: 'Skill Browser' },
    { id: 'channels', icon: Share2, label: 'Chat Channels' },
    { id: 'providers', icon: Cpu, label: 'LLM Engines' },
    { id: 'logs', icon: Terminal, label: 'Live Logs' },
    { id: 'config', icon: FileCode, label: 'Config Editor' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className={`
      fixed inset-y-0 left-0 w-64 glass border-r border-cyan-500/20 flex flex-col z-[60] transition-transform duration-300 lg:static lg:translate-x-0
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="p-6 border-b border-cyan-500/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-cyan-500 flex items-center justify-center neon-glow">
            <Share2 className="text-slate-950 w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-cyan-400">OPENCLAW</h1>
        </div>
        <button onClick={onClose} className="lg:hidden p-2 text-slate-400 hover:text-white">
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.1)]' 
                : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-cyan-400 animate-pulse' : 'text-slate-500 group-hover:text-cyan-300'}`} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-cyan-500/20">
        <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Core Status</span>
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span>NEURAL LOAD</span>
                <span>24%</span>
              </div>
              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                <div className="bg-cyan-400 h-full w-[24%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
