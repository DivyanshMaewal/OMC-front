"use client";

import React, { useState, useRef, useEffect } from "react";
import { FileText, Bot } from "lucide-react";
import { toast } from "sonner";
import { Sidebar } from "@/components/layout/Sidebar";
import { ChatMessage, Message } from "@/components/chat/ChatMessage";
import { ChatInput } from "@/components/chat/ChatInput";

export default function OMCDocIntel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content:
        "Welcome to the **OMC Document Intelligence System**. I am your on-premise document assistant.\n\nPlease upload a PDF document via the sidebar to begin, then ask me any questions about its contents.\n\nAll processing occurs locally — no data leaves this network.",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isChatting, setIsChatting] = useState(false);
  const [docCount, setDocCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isChatting]);

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

  // Fetch document count on mount and after ingestion
  const fetchDocCount = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/status`);
      if (res.ok) {
        const data = await res.json();
        setDocCount(data.document_count || 0);
      }
    } catch {
      // Backend not reachable — ignore silently
    }
  };

  useEffect(() => {
    fetchDocCount();
  }, []);

  // Handle PDF Ingestion
  const handleIngest = async () => {
    if (!file) return;
    setIsUploading(true);
    const toastId = toast.loading(
      "Processing document and updating knowledge base..."
    );

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${BACKEND_URL}/ingest`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      toast.success(data.message || "Document successfully ingested.", {
        id: toastId,
      });
      setFile(null);
      fetchDocCount(); // Refresh count
    } catch (error) {
      console.error("Ingestion error:", error);
      toast.error("Failed to connect to the on-premise backend.", { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  // Core Message Processing Logic
  const processMessage = async (text: string) => {
    if (!text.trim() || isChatting) return;

    const userMsg: Message = {
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsChatting(true);

    try {
      const response = await fetch(
        `${BACKEND_URL}/chat?query=${encodeURIComponent(text)}`,
        {
          method: "POST",
        }
      );

      if (!response.ok) throw new Error("Chat request failed");

      const data = await response.json();

      const botMsg: Message = {
        role: "bot",
        content: data.response || "No response received.",
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      toast.error("Error: Could not reach the on-premise engine.");
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content:
            "Connection error. Please ensure the on-premise backend is running on port 8000.",
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setIsChatting(false);
    }
  };

  // Handler for Manual Input
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    await processMessage(input);
  };

  return (
    <div className="flex h-screen bg-gradient-to-b from-[#0c1a3a] to-[#060e1f] text-slate-200 font-sans overflow-hidden">
      {/* SIDEBAR */}
      <Sidebar
        file={file}
        setFile={setFile}
        onIngest={handleIngest}
        isUploading={isUploading}
        docCount={docCount}
      />

      {/* MAIN: Chat Interface */}
      <main className="flex-1 flex flex-col relative bg-transparent">
        {/* Header */}
        <header className="h-16 border-b border-[var(--omc-border)] flex items-center px-8 bg-[#0c1a3a]/90 backdrop-blur-xl sticky top-0 z-10 justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--omc-gold)]/10 rounded-lg ring-1 ring-[var(--omc-gold)]/20">
              <FileText className="text-[var(--omc-gold)]" size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-100 tracking-tight">
                OMC Document Intelligence
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                Odisha Mining Corporation • On-Premise
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-xs font-medium text-emerald-500">
              System Online
            </span>
          </div>
        </header>

        {/* Chat Messages */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scroll-smooth"
        >
          {messages.map((msg, idx) => (
            <ChatMessage key={idx} message={msg} />
          ))}

          {isChatting && (
            <div className="flex justify-start w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex gap-4 max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-[var(--omc-gold-dim)] flex items-center justify-center shrink-0 shadow-lg ring-2 ring-white/5 mt-1">
                  <Bot size={18} />
                </div>
                <div className="bg-[var(--omc-surface)] border border-[var(--omc-border)] p-4 rounded-2xl rounded-tl-none text-slate-400 text-sm flex items-center gap-2 shadow-md backdrop-blur-sm">
                  <span className="w-2 h-2 bg-[var(--omc-gold)] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 bg-[var(--omc-gold)] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 bg-[var(--omc-gold)] rounded-full animate-bounce"></span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <footer className="p-6 bg-gradient-to-t from-[#060e1f] via-[#060e1f] to-transparent z-20">
          <ChatInput
            input={input}
            setInput={setInput}
            onSend={handleSendMessage}
            isLoading={isChatting}
          />
        </footer>
      </main>
    </div>
  );
}
