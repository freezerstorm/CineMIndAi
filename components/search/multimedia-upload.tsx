"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ImageIcon, Music, UploadCloud, Video, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadedFile {
  name: string;
  kind: "image" | "video" | "audio";
}

function kindOf(file: File): UploadedFile["kind"] {
  if (file.type.startsWith("image")) return "image";
  if (file.type.startsWith("video")) return "video";
  return "audio";
}

const ICON = { image: ImageIcon, video: Video, audio: Music };

export function MultimediaUpload() {
  const t = useTranslations("search");
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const add = (list: FileList | null) => {
    if (!list) return;
    setFiles((prev) => [
      ...prev,
      ...Array.from(list).map((f) => ({ name: f.name, kind: kindOf(f) })),
    ]);
  };

  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <h3 className="font-display text-sm font-semibold">{t("uploadTitle")}</h3>
        <span className="text-xs text-muted">— {t("uploadHint")}</span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-6 py-7 text-center transition-colors",
          dragging
            ? "border-accent bg-accent/10"
            : "border-white/15 bg-white/[0.02] hover:border-white/25 hover:bg-white/5",
        )}
      >
        <UploadCloud className="size-7 text-accent-soft" />
        <p className="text-sm text-content/90">{t("dropHere")}</p>
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <ImageIcon className="size-3.5" /> {t("image")}
          </span>
          <span className="inline-flex items-center gap-1">
            <Video className="size-3.5" /> {t("video")}
          </span>
          <span className="inline-flex items-center gap-1">
            <Music className="size-3.5" /> {t("audio")}
          </span>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*,audio/*"
          className="hidden"
          onChange={(e) => add(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {files.map((f, i) => {
            const Icon = ICON[f.kind];
            return (
              <span
                key={`${f.name}-${i}`}
                className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs"
              >
                <Icon className="size-3.5 text-accent-soft" />
                <span className="max-w-[140px] truncate">{f.name}</span>
                <button
                  type="button"
                  onClick={() => setFiles((p) => p.filter((_, idx) => idx !== i))}
                  className="text-muted hover:text-content cursor-pointer"
                  aria-label="Remove"
                >
                  <X className="size-3.5" />
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
