"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Bot, RotateCcw, Sparkles } from "lucide-react";
import { SAMPLE_CONVERSATION } from "@/lib/mock/search";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ConversationalAgent() {
  const t = useTranslations("search");
  const [count, setCount] = useState(1);
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const visible = SAMPLE_CONVERSATION.slice(0, count);
  const next = SAMPLE_CONVERSATION[count];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [count, typing]);

  const advance = () => {
    if (count >= SAMPLE_CONVERSATION.length) return;
    if (next?.role === "ai") {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setCount((c) => c + 1);
      }, 900);
    } else {
      setCount((c) => c + 1);
    }
  };

  const done = count >= SAMPLE_CONVERSATION.length;

  return (
    <div className="flex h-full flex-col glass rounded-2xl">
      <div className="flex items-center gap-3 border-b border-white/5 p-4">
        <span className="grid size-9 place-items-center rounded-xl accent-gradient">
          <Bot className="size-5 text-white" />
        </span>
        <div>
          <h3 className="font-display text-sm font-semibold">
            {t("conversationTitle")}
          </h3>
          <p className="text-xs text-muted">{t("conversationHint")}</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        <AnimatePresence initial={false}>
          {visible.map((turn, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex",
                turn.role === "user" ? "justify-end" : "justify-start",
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                  turn.role === "user"
                    ? "accent-gradient text-white"
                    : "bg-white/5 text-content/90",
                )}
              >
                {turn.role === "ai" && (
                  <span className="mb-0.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-accent-soft">
                    <Sparkles className="size-3" /> {t("ai")}
                  </span>
                )}
                {turn.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {typing && (
          <div className="flex justify-start">
            <div className="flex gap-1 rounded-2xl bg-white/5 px-4 py-3">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="size-1.5 rounded-full bg-accent-soft"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-white/5 p-4">
        {done ? (
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => setCount(1)}
          >
            <RotateCcw className="size-4" />
            {t("newSearch")}
          </Button>
        ) : next?.role === "user" ? (
          <Button className="w-full" onClick={advance} disabled={typing}>
            {t("you")}: « {next.text} »
          </Button>
        ) : (
          <Button
            variant="secondary"
            className="w-full"
            onClick={advance}
            disabled={typing}
          >
            {t("ai")}…
          </Button>
        )}
      </div>
    </div>
  );
}
