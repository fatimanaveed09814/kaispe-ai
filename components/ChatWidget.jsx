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

function splitTableCells(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparatorLine(line) {
  const cells = splitTableCells(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isMarkdownTableRow(line) {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return false;
  return splitTableCells(trimmed).length >= 2;
}

function parseMarkdownTable(lines) {
  const rows = lines.filter((line) => !isTableSeparatorLine(line)).map(splitTableCells);
  if (rows.length === 0) return null;
  const [headers, ...body] = rows;
  return { headers, body };
}

/** Splits bot text into plain-text and markdown-table blocks. */
function parseMessageBlocks(text) {
  const lines = text.split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    if (isMarkdownTableRow(lines[i])) {
      const tableLines = [];
      while (i < lines.length && (isMarkdownTableRow(lines[i]) || isTableSeparatorLine(lines[i]))) {
        tableLines.push(lines[i]);
        i += 1;
      }
      const table = parseMarkdownTable(tableLines);
      if (table) blocks.push({ type: "table", table });
      continue;
    }

    const textLines = [];
    while (i < lines.length && !isMarkdownTableRow(lines[i])) {
      textLines.push(lines[i]);
      i += 1;
    }
    const content = textLines.join("\n");
    if (content.length > 0) blocks.push({ type: "text", content });
  }

  return blocks;
}

function ChatTable({ headers, body }) {
  return (
    <div className="cw-table-wrap">
      <table className="cw-table">
        <thead>
          <tr>
            {headers.map((header, i) => (
              <th key={i} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {headers.map((_, colIndex) => (
                <td key={colIndex}>{row[colIndex] ?? ""}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderMessageContent(text) {
  const blocks = parseMessageBlocks(text);
  if (blocks.length === 1 && blocks[0].type === "text") {
    return renderText(text);
  }

  return blocks.map((block, i) => {
    if (block.type === "table") {
      return <ChatTable key={i} headers={block.table.headers} body={block.table.body} />;
    }
    return (
      <span key={i} className="cw-msg-text">
        {renderText(block.content)}
      </span>
    );
  });
}

function messageHasTable(text) {
  return parseMessageBlocks(text).some((block) => block.type === "table");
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

function BotBubble({ profileIconSrc, className = "", rich = false, children }) {
  const bubbleClass = `cw-msg cw-bot ${rich ? "cw-msg--rich" : ""} ${className}`.trim();
  if (!profileIconSrc) {
    return <div className={bubbleClass}>{children}</div>;
  }
  return (
    <div className="cw-row cw-row--bot">
      <ProfileIcon src={profileIconSrc} />
      <div className={bubbleClass}>{children}</div>
    </div>
  );
}

function MessageBubble({ role, showUserAvatar, profileIconSrc, rich = false, children }) {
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
    return (
      <BotBubble profileIconSrc={profileIconSrc} rich={rich}>
        {children}
      </BotBubble>
    );
  }

  return (
    <div className={`cw-msg ${isUser ? "cw-user" : "cw-bot"} ${!isUser && rich ? "cw-msg--rich" : ""}`.trim()}>
      {children}
    </div>
  );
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
  resolveReply = getReply,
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
      const reply = atQueryLimit ? queryLimitReply : resolveReply(question);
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
          className={`cw-panel${embedded ? " cw-panel--embedded" : ""}`}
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
            {embedded ? (
              <span className="cw-sandbox-badge">Sandbox</span>
            ) : (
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

            {messages.map((m, i) => {
              const richBot = m.role === "bot" && messageHasTable(m.text);
              return (
                <MessageBubble
                  key={i}
                  role={m.role}
                  showUserAvatar={showUserAvatar && embedded}
                  profileIconSrc={profileIcon}
                  rich={richBot}
                >
                  {m.role === "bot" ? renderMessageContent(m.text) : renderText(m.text)}
                </MessageBubble>
              );
            })}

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

          {embedded && (
            <footer className="cw-embedded-footer">
              <p className="cw-footer-mistakes">
                AI agents may make mistakes. Verify important information in the relevant application.
              </p>
              <hr className="cw-footer-rule" />
              <p className="cw-footer-sandbox">
                <img
                  src="/info-icon.png"
                  alt=""
                  width={17}
                  height={17}
                  className="cw-footer-sandbox-icon"
                />
                <span>
                  This demo uses sample data in a sandbox environment and is not connected to live customer
                  systems.
                </span>
              </p>
            </footer>
          )}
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