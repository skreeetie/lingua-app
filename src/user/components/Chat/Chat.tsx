import { useState } from "react";
import { useChat } from "../../../shared/hooks/useChat";
import { useSearchParams } from "react-router-dom";

const Chat = () => {
  const [searchParams] = useSearchParams();
  const { messages, sendMessage } = useChat(searchParams.get("user") || "Bob");
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim()) {
      sendMessage(input);
      setInput("");
    }
  };

  return (
    <>
      <div style={{ maxHeight: "300px", overflowY: "auto" }}>
        {...messages.map((message) => (
          <div key={message.id}>
            <b>{message.user}:</b> {message.text}
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={({ target: { value } }) => setInput(value)}
        placeholder="Введите сообщение"
      />
      <button onClick={handleSend}>Отправить</button>
    </>
  );
};

export default Chat;
