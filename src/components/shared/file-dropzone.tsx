"use client";

import { useRef, useState } from "react";
import { FileUp, Paperclip, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function FileDropzone({
  files,
  onChange,
  hint = "PDF, ZIP, DOCX, atau gambar · maks. 10 MB per file",
}: {
  files: string[];
  onChange: (files: string[]) => void;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const names = Array.from(list).map((file) => file.name);
    onChange([...files, ...names.filter((name) => !files.includes(name))]);
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-label="Unggah file pendukung"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 py-8 text-center transition-colors",
          dragging ? "border-gold-500/60 bg-gold-500/5" : "border-line hover:border-gold-500/40 hover:bg-surface-2/60",
        )}
      >
        <span className="mb-3 grid size-10 place-items-center rounded-full border border-line bg-surface text-gold-400">
          <FileUp className="size-4" />
        </span>
        <p className="font-display text-sm font-medium text-fg">Tarik file ke sini, atau klik untuk memilih</p>
        <p className="mt-1 text-[0.68rem] text-fg-subtle">{hint}</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(event) => addFiles(event.target.files)}
        />
      </div>
      {files.length ? (
        <ul className="mt-3 space-y-1.5">
          {files.map((file) => (
            <li key={file} className="flex items-center gap-2 rounded-lg border border-line bg-surface-2/60 px-3 py-2 text-xs text-fg-muted">
              <Paperclip className="size-3 text-gold-500" />
              <span className="min-w-0 flex-1 truncate">{file}</span>
              <button
                type="button"
                aria-label={`Hapus ${file}`}
                onClick={() => onChange(files.filter((item) => item !== file))}
                className="text-fg-subtle transition-colors hover:text-danger"
              >
                <Trash2 className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
