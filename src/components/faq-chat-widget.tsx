"use client";

import { MessageCircle, Phone, Send, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { findFaqAnswer } from "@/lib/faq-chat";
import type { SiteContent } from "@/lib/site-content";

interface FaqChatWidgetProps {
  content: SiteContent;
}

interface ChatMessage {
  id: number;
  role: "assistant" | "visitor";
  text: string;
}

export function FaqChatWidget({ content }: FaqChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: content.chatIntro,
    },
  ]);
  const nextIdRef = useRef(2);
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messageEndRef.current?.scrollIntoView({ block: "end" });
    }
  }, [isOpen, messages]);

  function addExchange(question: string) {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) {
      return;
    }

    const answer = findFaqAnswer(trimmedQuestion, content.faqs, content.chatFallback);

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: nextIdRef.current++,
        role: "visitor",
        text: trimmedQuestion,
      },
      {
        id: nextIdRef.current++,
        role: "assistant",
        text: answer.answer,
      },
    ]);
    setInput("");
    setIsOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addExchange(input);
  }

  return (
    <div className="fixed bottom-28 right-4 z-[60] flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {isOpen ? (
        <section
          aria-label="A1 Mitigation FAQ chat"
          className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-md border border-[#d9aa3f]/50 bg-[#070707] text-white shadow-2xl shadow-black/40"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-black p-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d9aa3f]">
                A1 FAQ Assistant
              </p>
              <p className="mt-1 text-sm font-semibold text-white/75">
                Fast guidance before you call.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="grid size-9 shrink-0 place-items-center rounded-md border border-white/15 text-white/80 transition hover:border-[#d9aa3f] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
              aria-label="Close FAQ chat"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <div className="max-h-[46vh] space-y-3 overflow-y-auto p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "visitor" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[86%] rounded-md px-3 py-2 text-sm leading-6 ${
                    message.role === "visitor"
                      ? "bg-[#b8872a] font-semibold text-black"
                      : "border border-white/10 bg-white/8 text-white/85"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}
            <div ref={messageEndRef} />
          </div>

          <div className="border-t border-white/10 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {content.chatSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => addExchange(suggestion)}
                  className="rounded-md border border-[#d9aa3f]/35 bg-[#d9aa3f]/10 px-3 py-2 text-left text-xs font-bold text-[#f7d890] transition hover:border-[#d9aa3f] hover:bg-[#d9aa3f]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <label htmlFor="faq-chat-message" className="sr-only">
                Ask A1 Mitigation a question
              </label>
              <input
                id="faq-chat-message"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about services..."
                className="min-h-11 flex-1 rounded-md border border-white/15 bg-white px-3 text-sm font-semibold text-[#111] placeholder:text-[#6b6256] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
              />
              <button
                type="submit"
                className="grid size-11 shrink-0 place-items-center rounded-md bg-[#b41219] text-white transition hover:bg-[#941117] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
                aria-label="Send FAQ question"
              >
                <Send aria-hidden="true" className="size-4" />
              </button>
            </form>

            <a
              href={content.phoneHref}
              className="mt-3 flex min-h-10 items-center justify-center gap-2 rounded-md border border-white/12 text-sm font-black text-white/85 transition hover:border-[#d9aa3f] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
            >
              <Phone aria-hidden="true" className="size-4" />
              Call {content.phoneDisplay}
            </a>
          </div>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex min-h-14 items-center gap-3 rounded-md bg-[#b41219] px-5 py-3 text-sm font-black text-white shadow-xl shadow-black/30 transition hover:bg-[#941117] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
        aria-expanded={isOpen}
        aria-controls="faq-chat-message"
      >
        <MessageCircle aria-hidden="true" className="size-5" />
        Ask A1
      </button>
    </div>
  );
}
