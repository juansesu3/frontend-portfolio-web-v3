// src/components/chat/MessageList.tsx
'use client';

import { ChatMessage } from '@/lib/types';
import { useEffect, useRef } from 'react';

interface MessageListProps {
  messages: ChatMessage[];
}

export default function MessageList({ messages }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="space-y-3 text-sm">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={
            msg.role === 'user'
              ? 'flex justify-end'
              : 'flex justify-start'
          }
        >
          <div
            className={
              msg.role === 'user'
                ? 'max-w-[80%] rounded-2xl bg-emerald-500 text-zinc-950 px-3 py-2'
                : 'max-w-[80%] rounded-2xl bg-zinc-900 text-zinc-50 px-3 py-2 border border-zinc-800'
            }
          >
            <p className="whitespace-pre-wrap">{msg.content}</p>
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
