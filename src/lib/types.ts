// src/lib/types.ts

export type Role = 'user' | 'assistant' | 'system' | 'tool';

export interface UiChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
}

export interface ApiChatMessage {
  id: string;
  role: Role;
  content: string;
  tool_name?: string | null;
  metadata?: Record<string, any>;
}

export interface ChatRequestDto {
  session_id?: string | null;
  agent_id: string;
  messages: ApiChatMessage[];
}

export interface ChatResponseDto {
  session_id: string;
  agent_id: string;
  answer: string;
  messages: ApiChatMessage[];
  metadata?: Record<string, any>;
}
