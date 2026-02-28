import React from "react";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;
  onSend: (e: React.FormEvent) => void;
  isLoading: boolean;
  className?: string;
}

export function ChatInput({
  input,
  setInput,
  onSend,
  isLoading,
  className,
}: ChatInputProps) {
  return (
    <div className={cn("relative group max-w-4xl mx-auto w-full", className)}>
      <form onSubmit={onSend} className="relative w-full">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your ingested documents..."
          className={cn(
            "w-full bg-[var(--omc-surface)] backdrop-blur-xl border border-[var(--omc-border)] rounded-2xl py-4 pl-6 pr-14",
            "text-slate-200 placeholder:text-slate-500",
            "focus:outline-none focus:border-[var(--omc-gold)]/40 focus:ring-4 focus:ring-[var(--omc-gold)]/10 focus:bg-[var(--omc-navy-light)]",
            "transition-all duration-300 shadow-xl hover:shadow-2xl hover:border-[var(--omc-gold)]/20 hover:bg-[var(--omc-navy-light)]"
          )}
          disabled={isLoading}
        />
        <button
          type="submit"
          className={cn(
            "absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all duration-300",
            "bg-gradient-to-br from-[var(--omc-gold-dim)] to-[var(--omc-gold)] hover:from-[var(--omc-gold)] hover:to-[var(--omc-gold-light)] text-[var(--omc-navy-dark)] shadow-lg hover:shadow-[var(--omc-gold)]/40 hover:scale-105 active:scale-95",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:from-slate-700 disabled:to-slate-700 disabled:shadow-none disabled:text-slate-500"
          )}
          disabled={!input.trim() || isLoading}
        >
          <Send size={20} />
        </button>
      </form>
      <p className="text-center text-[10px] text-slate-500/80 mt-4 uppercase tracking-widest font-medium flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 animate-pulse"></span>
        Secure On-Premise • No Data Leaves This Network
      </p>
    </div>
  );
}
