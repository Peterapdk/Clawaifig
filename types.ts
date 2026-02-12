
export type HubStatus = 'online' | 'offline' | 'error';

export interface HubInstance {
  id: string;
  name: string;
  url: string;
  status: HubStatus;
  version: string;
}

export interface LLMProvider {
  id: string;
  type: 'openai' | 'anthropic' | 'ollama' | 'lmstudio';
  name: string;
  apiKey?: string;
  baseUrl?: string;
  model: string;
  temperature: number;
}

export interface Channel {
  id: string;
  platform: 'telegram' | 'whatsapp' | 'discord' | 'slack';
  enabled: boolean;
  name: string;
  config: Record<string, string>;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  author: string;
  version: string;
  enabled: boolean;
  category: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  hubId: string;
}
