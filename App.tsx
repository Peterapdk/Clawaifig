
import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar.tsx';
import Header from './components/Header.tsx';
import Dashboard from './components/Dashboard.tsx';
import NodeEditor from './components/NodeEditor.tsx';
import SkillBrowser from './components/SkillBrowser.tsx';
import { useStore } from './store/useStore.ts';
import { Cpu, Share2, Terminal, FileCode, Settings, Download, Upload, Shield, Database, RefreshCw, Link2, AlertCircle, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [tempUrl, setTempUrl] = useState('');
  const [tempKey, setTempKey] = useState('');
  
  const store = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (store.baseUrl) {
      store.fetchData();
    }
  }, []);
  
  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    store.setConnection(tempUrl, tempKey);
    store.fetchData();
  };

  const renderContent = () => {
    if (!store.isConnected && activeTab !== 'settings') {
       return (
         <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-8 animate-in fade-in zoom-in duration-500">
           <div className="w-20 h-20 rounded-3xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 relative">
              <Link2 className="w-10 h-10 text-cyan-400" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse border-2 border-slate-950"></div>
           </div>
           
           <div className="max-w-md">
             <h2 className="text-3xl font-bold text-white mb-4">Establish Uplink</h2>
             <p className="text-slate-400 text-sm leading-relaxed mb-8">
               OpenClaw Manager needs to connect to your local hub. If you are hosting locally, use <code className="text-cyan-400 bg-cyan-400/5 px-2 py-0.5 rounded">ngrok</code> to create a secure tunnel.
             </p>

             <form onSubmit={handleConnect} className="glass p-6 rounded-2xl border-cyan-500/20 space-y-4">
                <div className="text-left">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Tunnel Endpoint (ngrok)</label>
                  <input 
                    type="url" 
                    placeholder="https://your-tunnel.ngrok-free.app"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-200 focus:border-cyan-500 outline-none transition-all"
                    value={tempUrl}
                    onChange={(e) => setTempUrl(e.target.value)}
                    required
                  />
                </div>
                <div className="text-left">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">API Master Key</label>
                  <input 
                    type="password" 
                    placeholder="••••••••••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-200 focus:border-cyan-500 outline-none transition-all"
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                  />
                </div>
                
                {store.error && (
                  <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs text-left">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{store.error}</span>
                  </div>
                )}

                <button 
                  disabled={store.isLoading}
                  className="w-full py-3 bg-cyan-500 text-slate-950 font-bold rounded-xl hover:bg-cyan-400 transition-all neon-glow flex items-center justify-center gap-2"
                >
                  {store.isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Connect to Hub'}
                </button>
             </form>

             <div className="mt-8 p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-[10px] text-slate-500 uppercase tracking-widest font-mono">
               Status: {store.isLoading ? 'NEGOTIATING_HANDSHAKE' : 'AWAITING_INPUT'}
             </div>
           </div>
         </div>
       );
    }

    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'nodes': return <NodeEditor />;
      case 'skills': return <SkillBrowser />;
      case 'settings':
        return (
          <div className="p-4 md:p-8 space-y-6 md:space-y-8 overflow-y-auto h-full pb-24 md:pb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 flex items-center gap-3">
              <Settings className="text-cyan-400 w-6 h-6 md:w-8 md:h-8" /> System Settings
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <div className="glass p-6 md:p-8 rounded-2xl border border-cyan-500/10 space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
                    <Database className="w-5 h-5 text-cyan-400" /> Data Management
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Base URL</label>
                      <input 
                        type="text" 
                        value={store.baseUrl} 
                        onChange={(e) => store.setConnection(e.target.value, store.apiKey)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-cyan-500 outline-none" 
                      />
                    </div>
                    <button 
                      onClick={() => store.fetchData()}
                      className="w-full py-3 border border-cyan-500/20 text-cyan-400 font-bold rounded-xl hover:bg-cyan-500/10 transition-all"
                    >
                      Test & Refresh Data
                    </button>
                  </div>
                </div>

                <div className="pt-8 border-t border-cyan-500/10">
                   <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                    <RefreshCw className="w-5 h-5 text-yellow-500" /> Maintenance
                  </h3>
                  <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="w-full py-4 bg-red-500/10 text-red-400 border border-red-500/20 font-bold rounded-xl hover:bg-red-500 hover:text-white transition-all">
                    Reset App & Local Data
                  </button>
                </div>
              </div>

              <div className="glass p-6 md:p-8 rounded-2xl border border-cyan-500/10 space-y-6">
                <h3 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-cyan-400" /> Connectivity Helper
                </h3>
                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    To allow this Cloud-hosted dashboard to talk to your local OpenClaw, ensure you have enabled CORS in your <code className="text-cyan-500">main.py</code>:
                  </p>
                  <pre className="text-[10px] text-cyan-500 font-mono bg-black/40 p-3 rounded overflow-x-auto">
{`from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Or your specific domain
    allow_methods=["*"],
    allow_headers=["*"],
)`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden text-slate-50 relative">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(t) => { setActiveTab(t); setIsSidebarOpen(false); }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[55] lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <div className="flex-1 overflow-hidden relative">
          <div className="absolute -top-24 -right-24 w-64 md:w-96 h-64 md:h-96 bg-cyan-500/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-64 md:w-96 h-64 md:h-96 bg-purple-500/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
          <div className="h-full overflow-hidden">
             {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
