import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";
import "./chat_page.css";


function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = React.useRef(null);

  const loadMessages = () => {
    // No-op or load from local storage if desired
  };

  const clearChat = () => {
    setMessages([]);
  };

  const sendMessage = () => {
    if (!msg.trim()) return;
    const currentMsg = msg;
    setMsg("");
    setMessages(prev => [...prev, { id: Date.now(), sender: "User", text: currentMsg }]);
    setLoading(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: "Gemini", text: "This is a mock response. The backend is disconnected." }]);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    // loadMessages();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="chat-page-container">
      <div className="chat-header">
        <h2 className="mb-0">
          <span role="img" aria-label="bot">🤖</span> AI Study Assistant
        </h2>
        <button className="btn btn-outline-danger btn-sm" onClick={clearChat}>
          Clear History
        </button>
      </div>

      <div className="chat-window">
        <div className="messages-area">
          {messages.length === 0 && (
            <div className="text-center text-muted mt-5">
              <p>👋 Hi! I'm your AI assistant.</p>
              <p>Ask me anything about your studies!</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`message-wrapper ${m.sender === "User" ? "user" : "bot"}`}>
              <div className="message-bubble">
                <div className="message-sender">{m.sender}</div>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="message-wrapper bot">
              <div className="message-bubble">
                <div className="message-sender">Gemini</div>
                <span className="typing-indicator">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="input-area">
          <input
            className="form-control chat-input"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Type your question..."
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            disabled={loading}
          />
          <button className="btn btn-primary send-btn" onClick={sendMessage} disabled={loading || !msg.trim()}>
            <i className="bi bi-send-fill"></i> ➤
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
