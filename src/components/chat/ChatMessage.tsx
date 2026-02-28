import React from "react";
import { Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

export interface Message {
  role: "user" | "bot";
  content: string;
  timestamp: string;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex w-full animate-in fade-in slide-in-from-bottom-2 duration-300",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "flex gap-4 max-w-[85%] md:max-w-[75%]",
          isUser ? "flex-row-reverse" : "flex-row"
        )}
      >
        {/* AVATAR */}
        <div
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg ring-2 ring-white/5 mt-1",
            isUser
              ? "bg-[var(--omc-gold)] text-[var(--omc-navy-dark)]"
              : "bg-[var(--omc-gold-dim)] text-white"
          )}
        >
          {isUser ? <User size={18} /> : <Bot size={18} />}
        </div>

        {/* CONTENT WRAPPER */}
        <div className="flex flex-col min-w-0">
          {/* MESSAGE BUBBLE */}
          <div
            className={cn(
              "p-4 rounded-2xl text-sm leading-relaxed shadow-md backdrop-blur-sm overflow-hidden",
              isUser
                ? "bg-gradient-to-br from-[var(--omc-gold)] to-[var(--omc-gold-dim)] text-[var(--omc-navy-dark)] rounded-tr-none border border-[var(--omc-gold-light)]/20"
                : "bg-[var(--omc-surface)] border border-[var(--omc-border)] text-slate-200 rounded-tl-none"
            )}
          >
            <div className="prose prose-invert prose-sm max-w-none break-words">
              {isUser ? (
                <p className="whitespace-pre-wrap">{message.content}</p>
              ) : (
                <ReactMarkdown>{message.content}</ReactMarkdown>
              )}
            </div>
            <div
              className={cn(
                "text-[10px] mt-2 opacity-60 font-medium",
                isUser ? "text-right text-[var(--omc-navy)]" : "text-left text-slate-400"
              )}
              suppressHydrationWarning={true}
            >
              {message.timestamp}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
