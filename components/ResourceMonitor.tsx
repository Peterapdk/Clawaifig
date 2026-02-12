
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = Array.from({ length: 20 }, (_, i) => ({
  time: i,
  cpu: Math.floor(Math.random() * 40) + 10,
  memory: Math.floor(Math.random() * 20) + 40,
}));

const ResourceMonitor: React.FC = () => {
  return (
    <div className="glass rounded-2xl p-6 h-full border border-cyan-500/10 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-slate-200 uppercase tracking-widest text-sm">System Telemetry</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-cyan-400 shadow-[0_0_5px_#22d3ee]"></div>
            <span className="text-xs text-slate-400">CPU Usage</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-purple-500 shadow-[0_0_5px_#a855f7]"></div>
            <span className="text-xs text-slate-400">Memory</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 min-h-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #22d3ee', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="cpu" stroke="#22d3ee" fillOpacity={1} fill="url(#colorCpu)" />
            <Area type="monotone" dataKey="memory" stroke="#a855f7" fillOpacity={1} fill="url(#colorMem)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ResourceMonitor;
