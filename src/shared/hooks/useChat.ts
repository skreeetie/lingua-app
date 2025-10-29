import { useEffect, useRef, useState } from "react";

export type ChatMessage = {
  user: string;
  text: string;
  id: string;
};

export const useChat = (userName: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const wsRef = useRef<WebSocket>(null);

  useEffect(() => {
    const ws = new WebSocket(
      `ws://localhost:8787/ws/chat?user=${encodeURIComponent(userName)}`
    );
    wsRef.current = ws;

    ws.addEventListener("message", (event) => {
      const msg: ChatMessage = JSON.parse(event.data);
      setMessages((prev) => [...prev, msg]);
    });

    return () => ws.close();
  }, [userName]);

  const sendMessage = (text: string) => {
    const msg: ChatMessage = {
      user: userName,
      text,
      id: crypto.randomUUID(),
    };
    wsRef.current?.send(JSON.stringify(msg));
  };

  return { messages, sendMessage };
};
