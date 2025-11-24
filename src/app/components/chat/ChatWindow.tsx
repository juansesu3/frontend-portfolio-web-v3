// src/components/chat/ChatWindow.tsx
'use client';

import MessageList from '@/app/components/chat/MessageList';
import AskAnythingBar from '@/app/components/chat/AskAnythingBar';
import { HeroSection } from '../conversationn/HeroSection';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addUserMessage, sendMessageThunk } from '@/store/chatSlice';

export default function ChatWindow() {
  const dispatch = useAppDispatch();

  // Mensajes y estado global desde Redux
  const messages = useAppSelector((state) => state.chat.messages);
  const status = useAppSelector((state) => state.chat.status);

  const isThinking = status === 'loading';
  const hasUserInteracted = messages.some((m) => m.role === 'user');

  const handleSend = async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;

    // 1) Añadir mensaje del usuario a la UI
    dispatch(addUserMessage(trimmed));

    // 2) Enviar al backend (FastAPI) → actualizará mensajes del assistant
    await dispatch(sendMessageThunk(trimmed));
  };

  const handleStop = () => {
    // Aquí en el futuro podríamos:
    // - cancelar una request en curso
    // - marcar alguna flag de "cancelled"
    // Por ahora, solo apagamos el estado visual si quieres:
    // (opcional, si quieres que deje de mostrar "pensando")
    // dispatch(setManuallyStopped()) o similar, si lo añades al slice.
    console.log('Stop requested (a implementar cancelación en el slice/backend)');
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
            ${
              hasUserInteracted
                ? 'opacity-0 -translate-y-5 pointer-events-none'
                : 'opacity-100 translate-y-0'
            }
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
