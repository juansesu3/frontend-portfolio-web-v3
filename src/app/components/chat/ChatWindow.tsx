// src/components/chat/ChatWindow.tsx
'use client';

import { useState } from 'react';
import { ChatMessage } from '@/lib/types';
import MessageList from '@/app/components/chat/MessageList';
import AskAnythingBar from '@/app/components/chat/AskAnythingBar';
import { v4 as uuid } from 'uuid';
import { HeroSection } from '../conversationn/HeroSection';

export default function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([
   
  ]);

  const [isThinking, setIsThinking] = useState(false);

  const hasUserInteracted = messages.some((m) => m.role === 'user');

  const handleSend = async (content: string) => {
    const userMessage: ChatMessage = {
      id: uuid(),
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsThinking(true);

    // TODO: llamada real a tu backend Python (/chat)
    setTimeout(() => {
      const fakeResponse: ChatMessage = {
        id: uuid(),
        role: 'assistant',
        content:
          'Esta es una respuesta simulada. Más adelante vendrá desde tu backend en Python con OpenAI.',
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, fakeResponse]);
      setIsThinking(false);
    }, 800);
  };

  const handleStop = () => {
    setIsThinking(false);
  };

  const handleQuestionClick = (question: string) => {
    handleSend(question);
  };

  return (
    <div className="flex flex-1 flex-col h-full">
      {/* Zona scrollable: Hero + mensajes */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {/* Hero con transición suave */}
        <div
          className={`
            mb-4
            transition-all duration-700 ease-out
            ${hasUserInteracted
              ? 'opacity-0 -translate-y-5 pointer-events-none'
              : 'opacity-100 translate-y-0'}
          `}
        >
          {!hasUserInteracted && (
            <HeroSection onQuestionClick={handleQuestionClick} />
          )}
        </div>

        {/* Lista de mensajes */}
        <MessageList messages={messages} />
      </div>

      {/* Barra de input fija abajo */}
      <AskAnythingBar
        onSubmit={handleSend}
        isThinking={isThinking}
        onStop={handleStop}
      />
    </div>
  );
}
