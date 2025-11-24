// src/lib/api-client.ts

import type { ChatRequestDto, ChatResponseDto } from './types';

const BACKEND_BASE_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://127.0.0.1:8000';

export async function sendChatMessage(
  payload: ChatRequestDto,
): Promise<ChatResponseDto> {
  const res = await fetch(`${BACKEND_BASE_URL}/api/v1/chat/message`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(
      `Chat API error: ${res.status} ${res.statusText} — ${text}`,
    );
  }

  return res.json();
}
