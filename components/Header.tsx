
import React from 'react';
import { useStore } from '../store/useStore.ts';
import { ChevronDown, Plus, Radio, ShieldCheck, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { hubs, currentHubId, setCurrentHub } = useStore();
  const currentHub = hubs.find(h => h.id === currentHubId);

  return (
    <header className="h-16 glass border-b border-cyan-500/20 flex items-center justify-between px-4 md:px-6 z-40">
      <div className="flex items-center gap-3 md:gap-6">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="relative group">
          <button className="flex items-center gap-2 md:gap-3 bg-slate-900/50 px-3 md:px-4 py-1.5 md:py-2 rounded-lg border border-cyan-500/20 hover:border-cyan-400 transition-colors">
            <div className={`w-2 h-2 rounded-full ${currentHub?.status === 'online' ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'}`}></div>
            <span className="text-xs md:text-sm font-semibold text-slate-200 max-w-[80px] md:max-w-none truncate">{currentHub?.name || 'Select Hub'}</span>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>
          
          <div className="absolute top-full left-0 mt-2 w-60 md:w-64 glass border border-cyan-500/30 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden z-[70]">
            {hubs.map(hub => (
              <button
                key={hub.id}
                onClick={() => setCurrentHub(hub.id)}
                className="w-full text-left px-4 py-3 hover:bg-cyan-500/10 flex items-center justify-between group/item"
              >
                <div>
                  <div className="text-sm font-medium text-slate-200">{hub.name}</div>
                  <div className="text-[10px] text-slate-500 font-mono truncate max-w-[150px]">{hub.url}</div>
                </div>
                {hub.id === currentHubId && <ShieldCheck className="w-4 h-4 text-cyan-400" />}
              </button>
            ))}
            <button className="w-full text-left px-4 py-3 border-t border-cyan-500/10 hover:bg-cyan-500/10 flex items-center gap-2 text-cyan-400 text-sm font-semibold">
              <Plus className="w-4 h-4" /> Add New Hub
            </button>
          </div>
        </div>

        <div className="hidden sm:block h-8 w-px bg-slate-800"></div>

        <div className="hidden md:flex gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Version</span>
            <span className="text-xs text-cyan-500 font-mono">{currentHub?.version}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Uptime</span>
            <span className="text-xs text-slate-200 font-mono truncate">14d 02:44</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button className="p-2 text-slate-400 hover:text-cyan-400 transition-colors hidden xs:block">
          <Radio className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 md:gap-3 bg-slate-900/80 px-2 md:px-4 py-1 rounded-full border border-slate-800">
           <div className="hidden sm:flex flex-col items-end">
             <span className="text-[8px] md:text-[10px] text-slate-500 leading-none uppercase">Admin</span>
             <span className="text-[10px] md:text-xs font-bold text-slate-200">ROOT_USER</span>
           </div>
           <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-700 border border-cyan-500/50 flex items-center justify-center overflow-hidden shrink-0">
             <img src="https://picsum.photos/seed/openclaw/32/32" alt="Avatar" />
           </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
