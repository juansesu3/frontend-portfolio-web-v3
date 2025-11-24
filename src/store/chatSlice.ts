// src/store/chatSlice.ts
'use client';

import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuid } from 'uuid';
import {
  ApiChatMessage,
  ChatRequestDto,
  ChatResponseDto,
  Role,
  UiChatMessage,
} from '@/lib/types';
import { sendChatMessage } from '@/lib/api-client';
import type { RootState } from './store';

interface ChatState {
  sessionId: string | null;
  agentId: string;
  messages: UiChatMessage[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
}

const initialState: ChatState = {
  sessionId: null,
  agentId: 'portfolio',
  messages: [
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hola, soy el agente del portafolio de Juan Sebastián. Puedo explicar tu experiencia, proyectos y cómo trabajas con IA. ¿Por dónde empezamos?',
      createdAt: new Date().toISOString(),
    },
  ],
  status: 'idle',
  error: undefined,
};

// 🔥 Thunk: envía mensaje al backend
export const sendMessageThunk = createAsyncThunk<
  ChatResponseDto,
  string,
  { state: RootState }
>('chat/sendMessage', async (content, thunkAPI) => {
  const state = thunkAPI.getState();
  const { sessionId, agentId } = state.chat;

  const messageId = uuid();

  const apiMessage: ApiChatMessage = {
    id: messageId,
    role: 'user',
    content,
    metadata: {},
  };

  const payload: ChatRequestDto = {
    session_id: sessionId,
    agent_id: agentId,
    messages: [apiMessage],
  };

  const response = await sendChatMessage(payload);
  return response;
});

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addUserMessage: (state, action: PayloadAction<string>) => {
      const content = action.payload.trim();
      if (!content) return;

      const userMessage: UiChatMessage = {
        id: uuid(),
        role: 'user',
        content,
        createdAt: new Date().toISOString(),
      };

      state.messages.push(userMessage);
    },
    clearConversation: (state) => {
      state.sessionId = null;
      state.messages = initialState.messages;
      state.status = 'idle';
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessageThunk.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(
        sendMessageThunk.fulfilled,
        (state, action: PayloadAction<ChatResponseDto>) => {
          state.status = 'succeeded';
          const { session_id, messages } = action.payload;

          // Actualizamos sessionId
          state.sessionId = session_id;

          // Añadimos mensajes del assistant a la UI
          const assistantMessages: UiChatMessage[] = messages.map((m) => ({
            id: m.id,
            role: m.role as Role,
            content: m.content,
            createdAt: new Date().toISOString(),
          }));

          state.messages.push(...assistantMessages);
        },
      )
      .addCase(sendMessageThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          action.error.message || 'Error desconocido al llamar al backend';

        // Opcional: mensaje de error visible en el chat
        state.messages.push({
          id: uuid(),
          role: 'assistant',
          content:
            'Hubo un problema al conectar con el servicio del agente. Inténtalo de nuevo en unos segundos.',
          createdAt: new Date().toISOString(),
        });
      });
  },
});

export const { addUserMessage, clearConversation } = chatSlice.actions;

export default chatSlice.reducer;
