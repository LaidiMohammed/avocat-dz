"use client";

import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, FileCheck2, Gavel, Send, Sparkles, X } from "lucide-react";
import { useState } from "react";

const QUICK = [
  { icon: FileCheck2, fr: "Quels documents fournir ?", ar: "ما الوثائق المطلوبة؟" },
  { icon: Gavel, fr: "Étapes de la procédure ?", ar: "ما مراحل المسطرة؟" },
  { icon: Sparkles, fr: "Préparer ma demande", ar: "جهّز طلبي" },
];

export function Chatbot() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: lang === "fr" ? "Bonjour, je suis l'assistant du cabinet. Décrivez votre litige et je vous guide vers les bons documents." : "مرحباً، أنا مساعد المكتب. صف نزاعك وسأرشدك إلى الوثائق المناسبة." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const send = (text?: string) => {
    const v = (text ?? input).trim();
    if (!v) return;
    setMessages((m) => [...m, { role: "user", text: v }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          role: "bot",
          text:
            lang === "fr"
              ? "D'après les règles du cabinet : pour ce type de dossier, joignez CIN + contrat / preuve + toute correspondance. Voulez-vous que je pré-remplisse votre demande ?"
              : "حسب قواعد المكتب: لهذا النوع من الملفات، أرفق البطاقة الوطنية + العقد / الإثبات + أي مراسلات. هل تريد أن أجهّز طلبك مسبقاً؟",
        },
      ]);
    }, 1100);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[60] grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14] shadow-[0_16px_50px_-10px_rgba(201,168,106,0.7)]"
        aria-label="chatbot"
      >
        {open ? <X size={22} /> : <Bot size={24} />}
        {!open && <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#070b14] bg-emerald-400" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed bottom-24 right-4 z-[60] flex h-[520px] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b1220]/95 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-[#c9a86a]/15 to-transparent p-4">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14]"><Bot size={20} /></span>
              <div className="flex-1">
                <p className="text-sm font-bold">{lang === "fr" ? "Assistant du cabinet" : "مساعد المكتب"}</p>
                <p className="flex items-center gap-1.5 text-[12px] text-emerald-300"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> {lang === "fr" ? "En ligne • Droit applicable" : "متصل • القانون المعمول به"}</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={m.role === "bot" ? "flex justify-start" : "flex justify-end"}>
                  <p className={m.role === "bot" ? "max-w-[85%] rounded-2xl rounded-tl-md border border-white/10 bg-white/5 px-3.5 py-2.5 text-[13.5px] leading-relaxed text-white/90" : "max-w-[85%] rounded-2xl rounded-tr-md bg-[#c9a86a] px-3.5 py-2.5 text-[13.5px] font-medium text-[#070b14]"}>
                    {m.text}
                  </p>
                </motion.div>
              ))}
              {typing && <p className="flex gap-1 px-1">{[0, 1, 2].map((d) => <motion.span key={d} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: d * 0.2 }} className="h-2 w-2 rounded-full bg-[#c9a86a]" />)}</p>}
            </div>

            <div className="space-y-3 border-t border-white/10 p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {QUICK.map((q) => (
                  <button key={q.fr} onClick={() => send(lang === "fr" ? q.fr : q.ar)} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[12px] text-white/75 transition hover:border-[#c9a86a]/40 hover:text-white">
                    <q.icon size={13} className="text-[#c9a86a]" /> {lang === "fr" ? q.fr : q.ar}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder={lang === "fr" ? "Posez votre question…" : "اطرح سؤالك…"} className="h-11 flex-1 rounded-full border border-white/10 bg-white/5 px-4 text-sm outline-none placeholder:text-white/30 focus:border-[#c9a86a]/60" />
                <Button size="icon" onClick={() => send()} className="!h-11 !w-11 !rounded-full"><Send size={17} /></Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
