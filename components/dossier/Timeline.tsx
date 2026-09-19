"use client";

import { TIMELINE_STEPS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const order = ["en_attente", "accepte", "en_cours", "finalise"];

export function Timeline({ statut }: { statut: string }) {
  const idx = order.indexOf(statut === "refuse" ? "en_attente" : statut);
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      {TIMELINE_STEPS.map((s, i) => {
        const done = i <= idx;
        const active = i === idx;
        return (
          <div key={s.key} className="flex flex-1 items-center gap-1 sm:gap-2 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <motion.span
                initial={false}
                animate={{ scale: active ? 1.15 : 1 }}
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-full border text-xs font-bold transition-all",
                  done ? "border-[#c9a86a] bg-[#c9a86a] text-[#070b14]" : "border-white/15 bg-white/5 text-white/40"
                )}
              >
                {done ? <Check size={15} strokeWidth={3} /> : i + 1}
              </motion.span>
              <span className={cn("whitespace-nowrap text-[11px] font-medium", done ? "text-white" : "text-white/35")}>
                {s.fr}
              </span>
            </div>
            {i < TIMELINE_STEPS.length - 1 && (
              <div className="mb-6 h-[2px] flex-1 overflow-hidden rounded bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: done ? "100%" : "0%" }}
                  transition={{ duration: 0.8, delay: i * 0.15 }}
                  className="h-full bg-gradient-to-r from-[#e8cf9a] to-[#c9a86a]"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
