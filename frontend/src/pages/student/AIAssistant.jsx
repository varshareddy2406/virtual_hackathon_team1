
import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import {
  Bot,
  Send,
  User,
  Sparkles,
  Trash2,
  Loader2,
  BookOpen,
  Lightbulb,
  Palette,
  RefreshCw
} from "lucide-react";

import "./Student.css";

const API_URL =
  "http://127.0.0.1:8000/api/ai/chat";

const initialMessage = {
  role: "assistant",
  content:
    "Hello! 👋 I'm **DesignAssess AI**, your personal UI/UX learning assistant. Ask me about design principles, accessibility, typography, color theory, or anything related to UI/UX design."
};

const suggestions = [
  {
    icon: BookOpen,
    text: "Explain UI and UX design"
  },
  {
    icon: Palette,
    text: "Explain color theory with examples"
  },
  {
    icon: Lightbulb,
    text: "What are the principles of visual hierarchy?"
  },
  {
    icon: Sparkles,
    text: "Generate 5 UI/UX practice questions"
  }
];

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    initialMessage
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastQuestion, setLastQuestion] = useState("");

  const bottomRef = useRef(null);
  const busyRef = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }, [messages, loading]);

  const sendMessage = async (question, retry = false) => {
    const message = question.trim();

    if (!message || busyRef.current) return;

    busyRef.current = true;
    setLoading(true);
    setError("");
    setLastQuestion(message);
    setInput("");

    if (!retry) {
      setMessages((prev) => [
        ...prev,
        {
          role: "user",
          content: message
        }
      ]);
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: message
        })
      });

      if (!response.ok) {
        throw new Error("AI service unavailable");
      }

      const data = await response.json();

      if (!data.success || !data.reply) {
        throw new Error("Invalid AI response");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply
        }
      ]);
    } catch (err) {
      setError(
        "Unable to connect to DesignAssess AI. Please try again."
      );
    } finally {
      setLoading(false);
      busyRef.current = false;
    }
  };

  const clearChat = () => {
    setMessages([initialMessage]);
    setInput("");
    setError("");
    setLastQuestion("");
  };

  return (
    <div className="da-ai-page">

      <div className="da-ai-heading">
        <div>
          <h1>AI Learning Assistant</h1>
          <p>
            Learn smarter with your personal UI/UX AI tutor.
          </p>
        </div>

        <span className="da-ai-powered">
          <Sparkles size={16} />
          Powered by Gemini
        </span>
      </div>

      <div className="da-ai-container">

        <div className="da-ai-header">
          <div className="da-ai-profile">

            <div className="da-ai-avatar">
              <Bot size={26} />
            </div>

            <div>
              <h3>DesignAssess AI</h3>
              <span>UI/UX Learning Assistant</span>
            </div>

          </div>

          <button
            className="da-ai-clear"
            onClick={clearChat}
            disabled={loading}
          >
            <Trash2 size={17} />
            Clear Chat
          </button>
        </div>

        <div className="da-ai-messages">

          {messages.map((message, index) => (
            <div
              key={index}
              className={`da-ai-message ${message.role}`}
            >
              <div className="da-ai-message-icon">
                {message.role === "assistant" ? (
                  <Bot size={21} />
                ) : (
                  <User size={21} />
                )}
              </div>

              <div className="da-ai-bubble">
                {message.role === "assistant" ? (
                  <ReactMarkdown>
                    {message.content}
                  </ReactMarkdown>
                ) : (
                  message.content
                )}
              </div>
            </div>
          ))}

          {messages.length === 1 && (
            <div className="da-ai-suggestions">

              <h4>Suggested questions</h4>

              <div className="da-ai-suggestion-grid">
                {suggestions.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={index}
                      disabled={loading}
                      onClick={() =>
                        sendMessage(item.text)
                      }
                    >
                      <Icon size={20} />
                      <span>{item.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {loading && (
            <div className="da-ai-loading">
              <Loader2
                size={20}
                className="da-ai-spinner"
              />
              DesignAssess AI is thinking...
            </div>
          )}

          {error && (
            <div className="da-ai-error">
              <p>{error}</p>

              <button
                onClick={() =>
                  sendMessage(lastQuestion, true)
                }
                disabled={loading}
              >
                <RefreshCw size={16} />
                Retry
              </button>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <form
          className="da-ai-input-area"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
        >
          <input
            type="text"
            placeholder="Ask anything about UI/UX design..."
            value={input}
            maxLength={5000}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="da-ai-send"
          >
            {loading ? (
              <Loader2
                size={20}
                className="da-ai-spinner"
              />
            ) : (
              <Send size={20} />
            )}
          </button>
        </form>

        <div className="da-ai-disclaimer">
          AI-generated responses may contain mistakes.
          Final assignment evaluations require facilitator approval.
        </div>

      </div>
    </div>
  );
}
