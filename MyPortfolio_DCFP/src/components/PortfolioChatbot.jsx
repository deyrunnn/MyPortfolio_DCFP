import React, { useEffect, useRef, useState } from 'react';

const QUICK_PROMPTS = [
  'Portfolio Overview',
  'Projects & Awards',
  'Technical Stack',
  'Timeline & Leadership',
  'Certificates',
  'Contact Details',
];

function CloseIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function SendIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
    </svg>
  );
}

function ChatBubbleIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function PortfolioChatbot({ visible = true }) {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(true);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Welcome. I am Dyron's AI Assistant. I can help you review his academic and technical projects, core stack, leadership milestones, certifications, or contact channels.",
    },
  ]);

  const endRef = useRef(null);

  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      setUnread(false);
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, isLoading]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await res.json();
      const replyText =
        res.ok && data?.reply
          ? data.reply
          : 'Unable to reach the assistant service at the moment. Please use the Contact section for direct inquiries.';

      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, sender: 'bot', text: replyText },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: 'Connection interrupted. Please try again shortly.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!visible) return null;

  const lastMessage = messages[messages.length - 1];
  const showQuickTopics = !isLoading && lastMessage?.sender === 'bot';

  return (
    <div className="fixed right-4 bottom-4 z-[60] flex flex-col items-end sm:right-6 sm:bottom-6">
      {open && (
        <section
          role="dialog"
          aria-label="Dyron's AI Assistant"
          className="mb-3 flex h-[470px] w-[calc(100vw-2rem)] max-w-[376px] flex-col overflow-hidden rounded-3xl border"
          style={{
            backgroundColor: '#231b14',
            borderColor: 'rgba(216, 176, 122, 0.28)',
            boxShadow: '0 26px 56px -18px rgba(0, 0, 0, 0.78)',
          }}
        >
          {/* Header */}
          <header
            className="flex items-center justify-between border-b px-4 py-3.5"
            style={{
              backgroundColor: '#2f241b',
              borderColor: 'rgba(216, 176, 122, 0.18)',
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold tracking-wider text-[#241c15]"
                style={{ backgroundColor: '#d8b07a' }}
              >
                DP
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-[#f5efe6]">
                  Dyron&apos;s AI Assistant
                </h2>
                <p className="truncate text-[11px] text-[#cbb79d]">
                  Portfolio &amp; Technical Guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border text-[#e5c99f] transition-colors hover:bg-[#e5c99f]/15"
              style={{ borderColor: 'rgba(229, 201, 159, 0.22)' }}
            >
              <CloseIcon />
            </button>
          </header>

          {/* Conversation & Quick Topics */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className="max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed"
                  style={
                    msg.sender === 'user'
                      ? {
                          backgroundColor: '#d8b07a',
                          color: '#241c15',
                          fontWeight: 600,
                        }
                      : {
                          backgroundColor: '#3a2c20',
                          color: '#f5efe6',
                          border: '1px solid rgba(216, 176, 122, 0.24)',
                        }
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {showQuickTopics && (
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#b9a489]">
                  {messages.length === 1 ? 'Suggested Topics' : 'Continue Exploring'}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="flex h-8 cursor-pointer items-center justify-center rounded-full border px-3 text-[11px] font-medium text-[#f5efe6] transition-colors hover:bg-[#d8b07a]/15"
                      style={{
                        backgroundColor: 'rgba(245, 239, 230, 0.05)',
                        borderColor: 'rgba(216, 176, 122, 0.28)',
                      }}
                    >
                      <span className="truncate">{prompt}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div
                  className="rounded-2xl px-3.5 py-2.5 text-xs font-medium text-[#cbb79d]"
                  style={{
                    backgroundColor: '#3a2c20',
                    border: '1px solid rgba(216, 176, 122, 0.24)',
                  }}
                >
                  Preparing response...
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t px-3.5 py-3"
            style={{
              backgroundColor: '#2a2018',
              borderColor: 'rgba(216, 176, 122, 0.18)',
            }}
          >
            <input
              type="text"
              value={input}
              disabled={isLoading}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about Dyron's work..."
              className="h-10 flex-1 rounded-full border bg-[#1d150f] px-4 text-xs text-[#f5efe6] placeholder-[#9f8b73] focus:border-[#d8b07a] focus:outline-none disabled:opacity-50"
              style={{ borderColor: 'rgba(216, 176, 122, 0.28)' }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#241c15] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
              style={{ backgroundColor: '#d8b07a' }}
            >
              <SendIcon />
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close Dyron's AI Assistant" : "Open Dyron's AI Assistant"}
        className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
        style={{
          backgroundColor: '#6f4c28',
          borderColor: 'rgba(216, 176, 122, 0.35)',
          color: '#f5efe6',
          boxShadow: '0 14px 32px -12px rgba(0, 0, 0, 0.6)',
        }}
      >
        {unread && !open && (
          <span
            aria-label="1 unread greeting"
            className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full border-2 px-1 text-[9px] font-bold leading-none text-[#241c15]"
            style={{
              backgroundColor: '#d8b07a',
              borderColor: '#231b14',
            }}
          >
            1
          </span>
        )}

        {open ? <CloseIcon className="h-5 w-5" /> : <ChatBubbleIcon />}
      </button>
    </div>
  );
}

export default PortfolioChatbot;