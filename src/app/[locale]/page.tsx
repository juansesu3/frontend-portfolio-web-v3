import { useTranslations } from 'next-intl';
import React from 'react'
import WorkspaceShell from '@/app/components/layout/WorkspaceShell';
import ChatWindow from '../components/chat/ChatWindow';
const HomePage: React.FC = () => {
  const t = useTranslations('HomePage');
  return (
    <WorkspaceShell>
      <ChatWindow />
    </WorkspaceShell>
  )
}

export default HomePage