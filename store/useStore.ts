
import { create } from 'zustand';
import { HubInstance, LLMProvider, Channel, Skill, LogEntry } from '../types';

interface AppState {
  // API Config
  baseUrl: string;
  apiKey: string;
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;

  // Data
  hubs: HubInstance[];
  currentHubId: string | null;
  providers: LLMProvider[];
  channels: Channel[];
  skills: Skill[];
  logs: LogEntry[];
  
  // Actions
  setConnection: (url: string, key: string) => void;
  fetchData: () => Promise<void>;
  setCurrentHub: (id: string) => void;
  
  toggleChannel: (id: string) => Promise<void>;
  toggleSkill: (id: string) => Promise<void>;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  importFullState: (state: Partial<AppState>) => void;
}

export const useStore = create<AppState>((set, get) => ({
  baseUrl: localStorage.getItem('openclaw_url') || '',
  apiKey: localStorage.getItem('openclaw_key') || '',
  isConnected: false,
  isLoading: false,
  error: null,

  hubs: [],
  currentHubId: null,
  providers: [],
  channels: [],
  skills: [],
  logs: [],

  setConnection: (url, key) => {
    localStorage.setItem('openclaw_url', url);
    localStorage.setItem('openclaw_key', key);
    set({ baseUrl: url, apiKey: key, error: null });
  },

  fetchData: async () => {
    const { baseUrl, apiKey } = get();
    if (!baseUrl) return;

    set({ isLoading: true, error: null });
    try {
      const headers = { 
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      };

      // In a real OpenClaw instance, these would be separate endpoints.
      // We'll wrap them in a Promise.all for efficiency.
      const [hubsRes, providersRes, channelsRes, skillsRes] = await Promise.all([
        fetch(`${baseUrl}/api/hubs`, { headers }).then(r => r.json()),
        fetch(`${baseUrl}/api/providers`, { headers }).then(r => r.json()),
        fetch(`${baseUrl}/api/channels`, { headers }).then(r => r.json()),
        fetch(`${baseUrl}/api/skills`, { headers }).then(r => r.json()),
      ]);

      set({ 
        hubs: hubsRes, 
        providers: providersRes, 
        channels: channelsRes, 
        skills: skillsRes,
        isConnected: true,
        currentHubId: hubsRes[0]?.id || null,
        isLoading: false 
      });
    } catch (err: any) {
      set({ 
        error: `Connection Failed: ${err.message}. Ensure your local OpenClaw is exposed via ngrok and CORS is enabled.`, 
        isConnected: false, 
        isLoading: false 
      });
    }
  },

  setCurrentHub: (id) => set({ currentHubId: id }),

  toggleChannel: async (id) => {
    const { baseUrl, apiKey, channels } = get();
    const channel = channels.find(c => c.id === id);
    if (!channel) return;

    try {
      await fetch(`${baseUrl}/api/channels/${id}/toggle`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}` }
      });
      set({
        channels: channels.map(c => c.id === id ? { ...c, enabled: !c.enabled } : c)
      });
    } catch (err) {
      console.error("Failed to toggle channel", err);
    }
  },

  toggleSkill: async (id) => {
    const { baseUrl, apiKey, skills } = get();
    try {
      await fetch(`${baseUrl}/api/skills/${id}/toggle`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}` }
      });
      set({
        skills: skills.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s)
      });
    } catch (err) {
      console.error("Failed to toggle skill", err);
    }
  },

  addLog: (log) => set((state) => ({
    logs: [{ ...log, id: Math.random().toString(36).substr(2, 9), timestamp: new Date().toISOString() }, ...state.logs].slice(0, 100)
  })),

  importFullState: (newState) => set((state) => ({ ...state, ...newState })),
}));
