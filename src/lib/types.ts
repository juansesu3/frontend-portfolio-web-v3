// src/lib/types.ts
export type Role = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
}

export interface ChatThread {
  id: string;
  title: string;
  createdAt: string;
  messages: ChatMessage[];
}

export type ActivePanel =
  | 'none'
  | 'projects'
  | 'experience'
  | 'timeline'
  | 'about';
