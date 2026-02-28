import React from "react";
import { Building2, Database, UploadCloud, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  file: File | null;
  setFile: (file: File | null) => void;
  onIngest: () => void;
  isUploading: boolean;
  docCount: number;
  className?: string;
}

export function Sidebar({
  file,
  setFile,
  onIngest,
  isUploading,
  docCount,
  className,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        "w-80 border-r border-[var(--omc-border)] bg-[var(--omc-navy)] p-6 flex flex-col gap-6",
        className
      )}
    >
      {/* OMC Branding */}
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-[var(--omc-gold)]/10 rounded-lg ring-1 ring-[var(--omc-gold)]/20">
          <Building2 className="text-[var(--omc-gold)] w-6 h-6" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-100">
            OMC DocIntel
          </h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">
            Document Intelligence
          </p>
        </div>
      </div>

      {/* Document Upload Section */}
      <div className="space-y-4">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Database size={14} className="text-[var(--omc-gold-dim)]" /> Knowledge Base
        </label>

        {/* Document Count Badge */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--omc-surface)] border border-[var(--omc-border)]">
          <FileText size={14} className="text-[var(--omc-gold)]" />
          <span className="text-xs text-slate-300">
            {docCount > 0 ? `${docCount} chunks indexed` : "No documents ingested"}
          </span>
        </div>

        {/* Upload Dropzone */}
        <div
          className={cn(
            "border-2 border-dashed border-[var(--omc-gold)]/20 rounded-xl p-4 text-center transition-all bg-[var(--omc-navy-dark)]/50",
            "hover:border-[var(--omc-gold)]/40 hover:bg-[var(--omc-navy-dark)]/80"
          )}
        >
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="hidden"
            id="pdf-upload"
          />
          <label
            htmlFor="pdf-upload"
            className="cursor-pointer flex flex-col items-center gap-2"
          >
            <UploadCloud className="text-slate-500" />
            <span className="text-sm text-slate-300 truncate max-w-[200px]">
              {file ? file.name : "Select PDF Document"}
            </span>
            <span className="text-[10px] text-slate-500">
              .pdf files only
            </span>
          </label>
        </div>

        {/* Ingest Button */}
        <button
          onClick={onIngest}
          disabled={!file || isUploading}
          className={cn(
            "w-full font-medium py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 text-sm",
            "bg-gradient-to-r from-[var(--omc-gold-dim)] to-[var(--omc-gold)] hover:from-[var(--omc-gold)] hover:to-[var(--omc-gold-light)] text-[var(--omc-navy-dark)] font-semibold shadow-lg",
            "disabled:bg-slate-700 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed disabled:shadow-none"
          )}
        >
          {isUploading ? "Processing..." : "Ingest Document"}
        </button>
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-[var(--omc-border)] pt-4 space-y-3">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          On-Premise Engine: Active
        </div>
        <p className="text-[10px] text-slate-600 leading-relaxed">
          Odisha Mining Corporation Ltd.
          <br />
          All data processed locally.
        </p>
      </div>
    </aside>
  );
}
