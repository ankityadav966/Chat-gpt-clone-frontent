import React, { useEffect, useState, useRef } from "react";
import { socket } from "../socket";
import { useNavigate } from "react-router-dom";
import "./ChatPage.css";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [thinking, setThinking] = useState(false);
  const [mode, setMode] = useState("chat");

  const navigate = useNavigate();
  const bottomRef = useRef(null); // 🔥 AUTO SCROLL REF

  const buildKeywords = [
    "build",
    "create",
    "make",
    "develop",
    "design",
    "app",
    "website",
    "dashboard",
    "project",
  ];

  // 🔥 SOCKET EVENTS
  useEffect(() => {
    const onThinking = () => setThinking(true);

    const onAIResponse = (data) => {
      setThinking(false);
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.text },
      ]);
    };

    const onLayoutChange = (payload) => {
      if (payload?.buildStart) {
        navigate("/builder");
      }
    };

    socket.on("thinking", onThinking);
    socket.on("ai_response", onAIResponse);
    socket.on("layout_change", onLayoutChange);

    return () => {
      socket.off("thinking", onThinking);
      socket.off("ai_response", onAIResponse);
      socket.off("layout_change", onLayoutChange);
    };
  }, [navigate]);

  // 🔥 AUTO SCROLL EFFECT
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, thinking]);

  const sendMessage = (e) => {
  if (thinking) return; // 🚫 jab AI soch raha ho

  if (e.key === "Enter" && input.trim()) {
    if (!started) setStarted(true);

    const text = input.toLowerCase();
    const isBuild = buildKeywords.some((k) =>
      text.includes(k)
    );

    setMode(isBuild ? "build" : "chat");

    setMessages((prev) => [
      ...prev,
      { role: "user", text: input },
    ]);

    socket.emit("send_message", {
      text: input,
      intent: isBuild ? "build" : "chat",
    });

    setInput("");
  }
};


  return (
    <div className={`chatgpt-page ${mode}`}>
      {!started && (
        <div className="landing">
          <div className="logo">+</div>

          <h1>What’s on your mind today?</h1>
          <p>
            I’m here to help with anything — ideas, code,
            projects and more.
          </p>

          <div className="search-box">
            <span className="plus">+</span>
            <input
              placeholder="Ask anything or start a new project..."
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              onKeyDown={sendMessage}
            />
            <button className="send-btn">➤</button>
          </div>

          <div className="quick-cards">
            <div className="card">
              <h3>💡 Creative Ideas</h3>
              <p>
                Brainstorm and explore new concepts
              </p>
            </div>

            <div className="card">
              <h3>💻 Code Assistant</h3>
              <p>
                Get help with programming tasks
              </p>
            </div>

            <div className="card">
              <h3>📊 Data Analysis</h3>
              <p>
                Analyze and visualize information
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CHAT STARTED */}
      {started && (
        <>
          <div className="chat-body">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`message ${msg.role}`}
              >
                <div className="bubble">
                  {msg.text}
                </div>
              </div>
            ))}

            {thinking && (
              <div className="message ai">
                <div className="bubble thinking-text">
                  🤔 Thinking...
                </div>
              </div>
            )}

            {/* 🔥 AUTO SCROLL TARGET */}
            <div ref={bottomRef} />
          </div>

          {/* INPUT BAR */}
          <div
            className={`input-bar animated ${
              started ? "show" : ""
            }`}
          >
            <div className="input-wrapper">
              {/* IMAGE UPLOAD (UI only) */}
              <label className="icon-btn">
                +
                <input type="file" hidden />
              </label>

              <input
                placeholder="Ask anything..."
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                onKeyDown={sendMessage}
              />

              {/* SEND BUTTON */}
              <button
                className="send-btn"
                onClick={() =>
                  sendMessage({ key: "Enter" })
                }
              >
                ➤
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
