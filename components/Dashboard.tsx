
import React from 'react';
import { useStore } from '../store/useStore.ts';
import ResourceMonitor from './ResourceMonitor.tsx';
import { Activity, MessageSquare, Zap, HardDrive, Bell, Database, Download, ShieldCheck, HelpCircle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { logs, skills, channels, hubs, currentHubId, isLoading } = useStore();
  
  const activeSkills = skills.filter(s => s.enabled).length;
  const activeChannels = channels.filter(c => c.enabled).length;

  const stats = [
    { label: 'Active Jobs', value: hubs.length > 0 ? '12' : '0', icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { label: 'Total Channels', value: channels.length.toString(), icon: MessageSquare, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    { label: 'Latency (Hub)', value: '42ms', icon: HardDrive, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Active Skills', value: activeSkills.toString(), icon: Activity, color: 'text-green-400', bg: 'bg-green-400/10' },
  ];

  const currentHub = hubs.find(h => h.id === currentHubId);

  if (isLoading && hubs.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4">
        <Zap className="w-12 h-12 text-cyan-400 animate-pulse" />
        <p className="text-slate-400 font-mono text-sm tracking-widest">SYNCING_NEURAL_STATE...</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 overflow-y-auto h-full pb-24 md:pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 sm:gap-0">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2 tracking-tight">Agent Overview</h2>
          <p className="text-sm text-slate-400">Hub: <span className="text-cyan-400 font-mono">{currentHub?.name || 'Local Instance'}</span> is {currentHub?.status || 'Active'}.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 glass rounded-lg border-cyan-500/20 text-[10px] md:text-xs font-bold text-cyan-400 uppercase tracking-widest">
            <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" /> Uplink Secured
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-5 md:p-6 rounded-2xl cyber-border border-cyan-500/10 hover:border-cyan-500/40 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-3 md:mb-4">
              <div className={`p-2 md:p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Live</span>
            </div>
            <div>
              <h4 className="text-2xl md:text-3xl font-bold text-white mb-0.5 md:mb-1">{stat.value}</h4>
              <p className="text-xs md:text-sm text-slate-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 order-2 lg:order-1">
          <ResourceMonitor />
        </div>
        
        <div className="glass rounded-2xl p-5 md:p-6 border border-cyan-500/10 flex flex-col order-1 lg:order-2 h-[300px] lg:h-auto">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-xs">System Logs</h3>
            <Bell className="w-3 h-3 md:w-4 md:h-4 text-cyan-400 animate-bounce" />
          </div>
          <div className="flex-1 space-y-3 md:space-y-4 overflow-y-auto pr-2">
            {logs.length > 0 ? logs.map((log) => (
              <div key={log.id} className="flex gap-3 p-2.5 md:p-3 rounded-lg bg-slate-900/50 border border-slate-800 hover:border-cyan-500/20 transition-colors">
                <div className={`w-1 h-auto rounded-full ${log.level === 'error' ? 'bg-red-500' : log.level === 'warn' ? 'bg-yellow-500' : 'bg-cyan-500'}`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className={`text-[9px] md:text-[10px] font-bold uppercase ${log.level === 'error' ? 'text-red-400' : log.level === 'warn' ? 'text-yellow-400' : 'text-cyan-400'}`}>{log.level}</span>
                    <span className="text-[9px] text-slate-500 font-mono">{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-[10px] md:text-xs text-slate-300 leading-relaxed font-mono">{log.message}</p>
                </div>
              </div>
            )) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 font-mono text-[10px] space-y-4">
                <HelpCircle className="w-8 h-8 opacity-20" />
                <span>NO_TELEMETRY_LOGS</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <div className="glass rounded-2xl p-5 md:p-6 border border-cyan-500/10">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-xs">Active Integrations</h3>
            <Database className="w-3 h-3 md:w-4 md:h-4 text-purple-400" />
          </div>
          <div className="space-y-3 md:space-y-4">
            {channels.length > 0 ? channels.map(channel => (
              <div key={channel.id} className="flex items-center justify-between p-3.5 md:p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-slate-800 flex items-center justify-center text-cyan-400">
                     <MessageSquare className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs md:text-sm font-bold text-slate-200">{channel.name}</h5>
                    <p className="text-[10px] text-slate-500 uppercase">{channel.platform}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-5 rounded-full p-1 cursor-pointer transition-colors duration-200 ${channel.enabled ? 'bg-cyan-500' : 'bg-slate-700'}`}>
                    <div className={`w-3 h-3 bg-white rounded-full transition-transform duration-200 ${channel.enabled ? 'translate-x-4' : 'translate-x-0'}`} />
                  </div>
                </div>
              </div>
            )) : (
              <div className="py-8 text-center text-slate-600 text-[10px] uppercase font-bold tracking-widest border border-dashed border-slate-800 rounded-xl">
                No Channels Configured
              </div>
            )}
          </div>
        </div>

        <div className="glass rounded-2xl p-5 md:p-6 border border-cyan-500/10 flex flex-col">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-xs">Node Capabilities</h3>
            <span className="text-[9px] text-slate-500 font-mono">COUNT: {skills.length}</span>
          </div>
          
          <div className="flex-1 flex flex-col justify-center gap-5 md:gap-6 py-4">
            <div className="flex items-center gap-4 md:gap-6">
               <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 shrink-0">
                  <Download className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
               </div>
               <div className="flex-1">
                  <p className="text-xs md:text-sm text-slate-200 font-bold mb-0.5">Brain Modules</p>
                  <p className="text-[10px] md:text-xs text-slate-400 leading-tight">Your agent currently has {activeSkills} specialized modules active.</p>
               </div>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="p-2.5 md:p-3 bg-slate-950/50 rounded-xl border border-slate-800 flex flex-col items-center justify-center">
                 <span className="text-[8px] md:text-[10px] text-slate-500 font-bold uppercase mb-0.5 md:mb-1">Active Skills</span>
                 <span className="text-sm md:text-lg font-bold text-white">{activeSkills}</span>
              </div>
              <div className="p-2.5 md:p-3 bg-slate-950/50 rounded-xl border border-slate-800 flex flex-col items-center justify-center">
                 <span className="text-[8px] md:text-[10px] text-slate-500 font-bold uppercase mb-0.5 md:mb-1">Endpoints</span>
                 <span className="text-sm md:text-lg font-bold text-cyan-400">{hubs.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
