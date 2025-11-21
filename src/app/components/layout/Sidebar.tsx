// src/components/layout/Sidebar.tsx
'use client';

import { useState } from 'react';
import { ActivePanel } from '@/lib/types';
import { cn } from '@/lib/utils/util';

interface SidebarProps {
  activePanel: ActivePanel;
  onChangePanel: (panel: ActivePanel) => void;
}

export default function Sidebar({ activePanel, onChangePanel }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'hidden md:flex md:flex-col border-r border-zinc-800 bg-[#181818] transition-[width] duration-200 ease-out',
        collapsed ? 'w-12' : 'w-56'
      )}
    >
     {/* Top */}
<div className="p-3 border-b border-zinc-800">
  {/* Fila título + botón toggle */}
  <div className="flex items-center gap-2 mb-2">
    {!collapsed && (
      <div className="flex-1 text-xs uppercase tracking-wide text-[#afafaf]">
        Workspace
      </div>
    )}

    {/* Botón plegar/desplegar (siempre visible) */}
    <button
      type="button"
      onClick={() => setCollapsed((prev) => !prev)}
      className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-700/60 text-zinc-300 hover:bg-zinc-900"
      aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        aria-hidden="true"
      >
        {collapsed ? (
          // chevron-right
          <path
            d="M10 7l5 5-5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          // chevron-left
          <path
            d="M14 7l-5 5 5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  </div>

  {/* Botón New conversation solo cuando está expandido */}
  {!collapsed && (
    <button className="w-full text-left text-sm rounded-md border border-zinc-700/60 px-3 py-2 hover:bg-zinc-900">
      + New conversation
    </button>
  )}
</div>


      {/* Contenido principal */}
      {!collapsed && (
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          <section>
            <div className="text-[11px] uppercase tracking-wide text-[#afafaf] mb-2">
              Views
            </div>
            <nav className="space-y-1">
              <SidebarItem
                label="Projects"
                active={activePanel === 'projects'}
                onClick={() => onChangePanel('projects')}
              />
              <SidebarItem
                label="Experience"
                active={activePanel === 'experience'}
                onClick={() => onChangePanel('experience')}
              />
              <SidebarItem
                label="Timeline"
                active={activePanel === 'timeline'}
                onClick={() => onChangePanel('timeline')}
              />
              <SidebarItem
                label="About"
                active={activePanel === 'about'}
                onClick={() => onChangePanel('about')}
              />
            </nav>
          </section>

          <section>
            <div className="text-[11px] uppercase tracking-wide text-[#afafaf] mb-2">
              Recent threads
            </div>
            <div className="space-y-1 text-xs text-zinc-400">
              <div className="truncate px-2 py-1 rounded hover:bg-zinc-900 cursor-pointer">
                🔍 Explore AI projects
              </div>
              <div className="truncate px-2 py-1 rounded hover:bg-zinc-900 cursor-pointer">
                💼 Career & background
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Footer */}
      {!collapsed && (
        <div className="border-t border-zinc-800 p-3 text-[11px] text-[#afafaf]">
          <div className="font-medium">Juan Sebastián</div>
          <div>Full-Stack · AI Engineer</div>
        </div>
      )}
    </aside>
  );
}

function SidebarItem({
  label,
  active,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left text-sm px-2 py-1.5 rounded-md transition',
        active
          ? 'bg-zinc-100 text-zinc-900'
          : 'text-zinc-300 hover:bg-zinc-900 hover:text-zinc-50'
      )}
    >
      {label}
    </button>
  );
}
