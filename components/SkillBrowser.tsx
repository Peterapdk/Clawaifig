
import React, { useState } from 'react';
import { useStore } from '../store/useStore.ts';
import { Search, Download, CheckCircle, Info, ExternalLink } from 'lucide-react';

const SkillBrowser: React.FC = () => {
  const { skills, toggleSkill } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSkills = skills.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 overflow-y-auto h-full pb-24 md:pb-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2 tracking-tight">Skill Browser</h2>
          <p className="text-xs md:text-sm text-slate-400">Expand capabilities with verified community skills.</p>
        </div>
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 md:w-5 md:h-5" />
          <input
            type="text"
            placeholder="Search skills..."
            className="w-full bg-slate-900/50 border border-cyan-500/20 rounded-xl py-2.5 md:py-3 pl-10 md:pl-12 pr-4 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {filteredSkills.map((skill) => (
          <div key={skill.id} className="glass rounded-2xl border border-cyan-500/10 overflow-hidden flex flex-col group hover:border-cyan-500/40 transition-all duration-300">
            <div className="p-5 md:p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="px-2 py-0.5 rounded bg-cyan-500/10 text-[9px] md:text-[10px] font-bold text-cyan-400 uppercase tracking-widest border border-cyan-500/20">
                  {skill.category}
                </div>
                <div className="text-[9px] md:text-[10px] text-slate-500 font-mono">v{skill.version}</div>
              </div>
              
              <h3 className="text-base md:text-lg font-bold text-slate-200 mb-1.5 md:mb-2 group-hover:text-cyan-400 transition-colors">{skill.name}</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed mb-4 md:mb-6">{skill.description}</p>
              
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold shrink-0">
                  {skill.author[0]}
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-300 font-medium truncate">{skill.author}</div>
                  <div className="text-[9px] text-slate-500 uppercase tracking-tighter">Verified Dev</div>
                </div>
              </div>
            </div>

            <div className="px-5 md:px-6 py-3 md:py-4 bg-slate-900/50 border-t border-cyan-500/10 flex items-center justify-between">
              <button className="text-slate-500 hover:text-slate-300 p-1">
                <Info className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              
              {skill.enabled ? (
                <button 
                  onClick={() => toggleSkill(skill.id)}
                  className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-slate-800 text-slate-300 text-[10px] md:text-xs font-bold border border-slate-700 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 transition-all"
                >
                  <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" /> Uninstall
                </button>
              ) : (
                <button 
                  onClick={() => toggleSkill(skill.id)}
                  className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-cyan-500 text-slate-950 text-[10px] md:text-xs font-bold hover:bg-cyan-400 transition-all shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                >
                  <Download className="w-3 h-3 md:w-4 md:h-4" /> Install
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 md:p-10 glass border-2 border-dashed border-cyan-500/20 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-cyan-500/10 flex items-center justify-center">
          <ExternalLink className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-bold text-white">Need something else?</h3>
          <p className="text-xs md:text-sm text-slate-400 max-w-xs md:max-w-md mx-auto">Build custom skills using our SDK.</p>
        </div>
        <button className="bg-slate-900 border border-cyan-500/30 text-cyan-400 px-5 md:px-6 py-2 rounded-full font-bold text-xs md:text-sm hover:bg-cyan-500/10 transition-colors">
          Documentation
        </button>
      </div>
    </div>
  );
};

export default SkillBrowser;
