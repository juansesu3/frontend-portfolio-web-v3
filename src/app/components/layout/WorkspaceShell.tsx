// src/components/layout/WorkspaceShell.tsx
'use client';

import { ReactNode, useState } from 'react';
import Sidebar from './Sidebar';
import { ActivePanel } from '@/lib/types';

interface WorkspaceShellProps {
  children: ReactNode; // aquí va el chat
}

export default function WorkspaceShell({ children }: WorkspaceShellProps) {
  const [activePanel, setActivePanel] = useState<ActivePanel>('projects');

  return (
    <div className="h-screen w-full bg-[#212121] text-zinc-50 flex">
      {/* Sidebar */}
      <Sidebar activePanel={activePanel} onChangePanel={setActivePanel} />

      {/* Main content */}
      <main className="flex-1 flex flex-col">
        {/* Top bar (puedes personalizarlo luego) */}
        <header className="h-12 border-b border-zinc-900 flex items-center justify-between px-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Juan Sebastián · AI Workspace</span>
            <span className="text-xs text-zinc-400 hidden sm:inline">
              Conversational Portfolio
            </span>
          </div>
          <div className="text-xs text-zinc-400">
            Powered by Next.js · Python · OpenAI
          </div>
        </header>

        {/* Body: chat + panel derecho */}
        <div className="flex flex-1 overflow-hidden">
          {/* Chat */}
          <section className="flex-1 flex flex-col border-r border-zinc-900">
            {children}
          </section>
        </div>
      </main>
    </div>
  );
}
