"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, CircleUser } from "lucide-react";
import chatData from "@/lib/chat-data.json";
import { getReply } from "@/lib/getReply";
import "./chat-widget.css";

/** How long “Typing…” shows before the bot reply (ms). */
const TYPING_DELAY_MS = 1000;

const DEFAULT_GREETING = "Hi! Ask me anything about KPoD.";
const DEFAULT_QUICK_QUESTIONS = ["What is KPoD?", "Pricing", "Integrations", "Book a demo"];

function renderText(text) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function UserAvatar() {
  return (
    <span className="cw-avatar cw-avatar--user" aria-hidden="true">
      <CircleUser strokeWidth={1.75} />
    </span>
  );
}

function ProfileIcon({ src }) {
  return (
    <span className="cw-avatar cw-avatar--profile" aria-hidden="true">
      <img src={src} alt="" width={26} height={26} />
    </span>
  );
}

function BotBubble({ profileIconSrc, className = "", children }) {
  if (!profileIconSrc) {
    return <div className={`cw-msg cw-bot ${className}`.trim()}>{children}</div>;
  }
  return (
    <div className="cw-row cw-row--bot">
      <ProfileIcon src={profileIconSrc} />
      <div className={`cw-msg cw-bot ${className}`.trim()}>{children}</div>
    </div>
  );
}

function MessageBubble({ role, showUserAvatar, profileIconSrc, children }) {
  const isUser = role === "user";

  if (isUser && showUserAvatar) {
    return (
      <div className="cw-row cw-row--user">
        <div className="cw-msg cw-user">{children}</div>
        <UserAvatar />
      </div>
    );
  }

  if (!isUser && profileIconSrc) {
    return <BotBubble profileIconSrc={profileIconSrc}>{children}</BotBubble>;
  }

  return <div className={`cw-msg ${isUser ? "cw-user" : "cw-bot"}`}>{children}</div>;
}

export default function ChatWidget({
  variant = "floating",
  title = "KPoD assistant",
  subtitle,
  greeting = DEFAULT_GREETING,
  quickQuestions = DEFAULT_QUICK_QUESTIONS,
  showUserAvatar = false,
  agentIconSrc: profileIconSrc,
  maxUserMessages,
  queryLimitReply = chatData.queryLimitReply,
  className = "",
}) {
  const profileIcon = profileIconSrc;
  const embedded = variant === "embedded";
  const [open, setOpen] = useState(embedded);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (!open && !embedded) return;
    const el = messagesRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open, embedded]);

  useEffect(() => {
    setMessages([]);
    setInput("");
    setTyping(false);
    if (embedded) setOpen(true);
  }, [greeting, embedded, title]);

  function send(text) {
    const question = (text ?? input).trim();
    if (!question || typing) return;

    const priorUserCount = messages.filter((m) => m.role === "user").length;
    const atQueryLimit =
      typeof maxUserMessages === "number" && priorUserCount >= maxUserMessages;

    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = atQueryLimit ? queryLimitReply : getReply(question);
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
      setTyping(false);
    }, TYPING_DELAY_MS);
  }

  const panelOpen = embedded || open;

  return (
    <div
      className={`cw-root ${embedded ? "cw-root--embedded" : "cw-root--floating"} ${className}`.trim()}
    >
      {panelOpen && (
        <section
          className="cw-panel"
          aria-label={embedded ? `Chat with ${title}` : "Chat about KPoD"}
        >
          <header className="cw-header">
            <div className="cw-header-main">
              {embedded && (
                <span className="cw-live" aria-hidden="true">
                  <span className="cw-live-ping" />
                  <span className="cw-live-dot" />
                </span>
              )}
              <div className="cw-header-text">
                <p className="cw-header-title">{title}</p>
                {subtitle ? <p className="cw-header-sub">{subtitle}</p> : null}
              </div>
            </div>
            {!embedded && (
              <button type="button" className="cw-close" onClick={() => setOpen(false)} aria-label="Close chat">
                ✕
              </button>
            )}
          </header>

          <div ref={messagesRef} className="cw-messages" data-lenis-prevent aria-live="polite">
            <BotBubble profileIconSrc={profileIcon}>{greeting}</BotBubble>

            {messages.length === 0 && (
              <div className="cw-chips-wrap">
                {embedded && <p className="cw-chips-label">Try asking</p>}
                <div className="cw-chips">
                  {quickQuestions.map((q) => (
                    <button key={q} type="button" onClick={() => send(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <MessageBubble
                key={i}
                role={m.role}
                showUserAvatar={showUserAvatar && embedded}
                profileIconSrc={profileIcon}
              >
                {renderText(m.text)}
              </MessageBubble>
            ))}

            {typing && (
              <BotBubble profileIconSrc={profileIcon} className="cw-typing">
                Typing…
              </BotBubble>
            )}
          </div>

          <div className="cw-input">
            <label htmlFor="cw-message-input" className="sr-only">
              {`Message ${title}`}
            </label>
            <input
              id="cw-message-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder={embedded ? `Ask ${title}…` : "Type your question"}
              maxLength={300}
              aria-label="Your question"
              disabled={typing}
            />
            {embedded ? (
              <button
                type="button"
                className="cw-send-round"
                onClick={() => send()}
                disabled={typing || !input.trim()}
                aria-label="Send message"
              >
                <ArrowUp aria-hidden="true" />
              </button>
            ) : (
              <button type="button" onClick={() => send()} disabled={typing || !input.trim()}>
                Send
              </button>
            )}
          </div>
        </section>
      )}

      {!embedded && (
        <button
          type="button"
          className="cw-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          {open ? "Close" : "Chat with us"}
        </button>
      )}
    </div>
  );
}