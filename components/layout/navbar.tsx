"use client";

import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Languages, Menu, Scale, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500",
            scrolled ? "glass shadow-2xl" : "bg-transparent border border-transparent"
          )}
        >
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14]">
              <Scale size={20} strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="font-display block text-[17px] font-bold tracking-wide">ADALA<span className="text-[#c9a86a]">.</span>JUSTICE</span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-white/50">Cabinet d'avocats</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-white/70 lg:flex">
            <Link className="transition hover:text-white" href="#services">{t.nav_features}</Link>
            <Link className="transition hover:text-white" href="#processus">{t.nav_process}</Link>
            <Link className="transition hover:text-white" href="/client">{t.nav_dashboard}</Link>
            <Link className="flex items-center gap-1.5 transition hover:text-white" href="/verify/ADV-89F2">
              <ShieldCheck size={15} className="text-[#c9a86a]" /> {t.nav_verify}
            </Link>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              onClick={() => setLang(lang === "fr" ? "ar" : "fr")}
              className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-[13px] font-semibold text-white/80 transition hover:bg-white/10"
            >
              <Languages size={15} /> {lang === "fr" ? "العربية" : "Français"}
            </button>
            <Link href="/client/nouvelle-demande"><Button size="sm">{t.cta_start}</Button></Link>
          </div>

          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 lg:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="glass mt-2 rounded-2xl p-4 lg:hidden"
            >
              <div className="grid gap-1 text-[15px]">
                {[["#services", t.nav_features], ["#processus", t.nav_process], ["/client", t.nav_dashboard], ["/avocat", t.cta_avocat]].map(([h, l]) => (
                  <Link key={h} href={h} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-white/10">{l}</Link>
                ))}
                <div className="mt-2 flex gap-2">
                  <button onClick={() => setLang(lang === "fr" ? "ar" : "fr")} className="flex-1 rounded-full border border-white/15 py-2.5 text-sm font-semibold">{lang === "fr" ? "العربية" : "Français"}</button>
                  <Link href="/client/nouvelle-demande" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-[#c9a86a] py-2.5 text-center text-sm font-bold text-[#070b14]">{t.cta_start}</Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
