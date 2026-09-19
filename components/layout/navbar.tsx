"use client";

import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";
import { isAvocatUnlocked, tryUnlockAvocat } from "@/lib/secret";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Languages, Lock, Menu, Scale, Search, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export function Navbar() {
  const { t, lang, setLang } = useLang();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Accès avocat privé : 5 clics sur le logo → invite mot de passe
  const [clicks, setClicks] = useState(0);
  const [showGate, setShowGate] = useState(false);
  const [pw, setPw] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const onLogoClick = (e: React.MouseEvent) => {
    // 5 clics rapides → porte secrète avocat (sans empêcher la navigation au 1er clic si déjà déverrouillé)
    const n = clicks + 1;
    setClicks(n);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setClicks(0), 2500);
    if (n >= 5) {
      e.preventDefault();
      setClicks(0);
      if (isAvocatUnlocked()) {
        router.push("/avocat");
      } else {
        setShowGate(true);
      }
    }
  };

  const submitGate = (e: React.FormEvent) => {
    e.preventDefault();
    if (tryUnlockAvocat(pw.trim())) {
      setShowGate(false);
      setPw("");
      toast.success("Accès avocat déverrouillé");
      router.push("/avocat");
    } else {
      toast.error("Mot de passe incorrect");
    }
  };

  return (
    <>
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
            <Link href="/" onClick={onLogoClick} className="flex select-none items-center gap-3" aria-label="Accueil">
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
              <Link className="flex items-center gap-1.5 transition hover:text-white" href="/suivi">
                <Search size={15} className="text-[#c9a86a]" /> Suivre mon dossier
              </Link>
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
                  {[["#services", t.nav_features], ["#processus", t.nav_process], ["/suivi", "Suivre mon dossier"], ["/client", t.nav_dashboard]].map(([h, l]) => (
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

      {/* Porte secrète avocat */}
      <AnimatePresence>
        {showGate && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setShowGate(false)}>
            <motion.form onSubmit={submitGate} onClick={(e) => e.stopPropagation()} initial={{ scale: 0.92, y: 16 }} animate={{ scale: 1, y: 0 }} className="w-full max-w-xs rounded-3xl border border-[#c9a86a]/30 bg-[#0b1220] p-6 text-center shadow-2xl">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14]"><Lock size={20} /></span>
              <h3 className="font-display mt-3 text-xl font-bold">Espace réservé</h3>
              <p className="mt-1 text-[13px] text-white/55">Accès privé du cabinet — mot de passe requis.</p>
              <input
                type="password"
                autoFocus
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Mot de passe"
                className="mt-4 h-11 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-center text-sm tracking-[0.3em] outline-none placeholder:tracking-normal focus:border-[#c9a86a]/60"
              />
              <Button className="mt-3 w-full" size="sm">Entrer</Button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
