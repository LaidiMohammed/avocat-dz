"use client";

import { AudienceCalendar } from "@/components/calendar/AudienceCalendar";
import { DossierWidget } from "@/components/dossier/DossierWidget";
import { Timeline } from "@/components/dossier/Timeline";
import { Navbar } from "@/components/layout/navbar";
import { Reveal, ZoomText } from "@/components/motion/reveal";
import { VideoHero } from "@/components/motion/VideoHero";
import { ChargilyMock } from "@/components/payment/ChargilyMock";
import { Button } from "@/components/ui/button";
import { MOCK_DOSSIERS } from "@/lib/data";
import { useLang } from "@/lib/lang";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  Bot,
  CalendarDays,
  FileUp,
  QrCode,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const SERVICES = [
  { icon: FileUp, fr: "Dépôt multi-étapes", ar: "إيداع متعدد المراحل", d: "Type de litige, description guidée, upload drag-and-drop chiffré avec aperçu instantané." },
  { icon: BellRing, fr: "Timeline temps réel", ar: "تتبع مباشر", d: "En attente → Accepté → En cours → Finalisé. Push + email à chaque changement." },
  { icon: QrCode, fr: "Fiche + QR vérifiable", ar: "بطاقة + QR قابل للتحقق", d: "ID 8 caractères, tribunal / المحكمة, chambre, audience. Scan = authenticité." },
  { icon: Bot, fr: "IA du cabinet", ar: "ذكاء اصطناعي", d: "Vérifie vos pièces, explique la procédure, pré-remplit la demande. Droit applicable uniquement." },
  { icon: CalendarDays, fr: "Audiences & rappels", ar: "الجلسات والتذكير", d: "Calendrier Mohakma interactif, rappel automatique J-24h au client." },
  { icon: BadgeCheck, fr: "PDF + Paiement démo", ar: "PDF + دفع تجريبي", d: "Export fiche + QR en PDF. Interface Chargily simulée, sans transaction réelle." },
];

export default function Home() {
  const { t, lang } = useLang();
  const demo = MOCK_DOSSIERS[0];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b14]">
      <Navbar />

      {/* HERO — fond vidéo balance de justice */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-44">
        <VideoHero />
        <div className="grid-pattern absolute inset-0" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#c9a86a]/12 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-[#c9a86a]/30 bg-[#c9a86a]/10 px-4 py-1.5 text-[13px] font-semibold text-[#e8cf9a]">
              <Sparkles size={14} /> {t.hero_badge}
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.1 }} className="font-display mt-6 text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
              {t.hero_title_a}<br /><span className="gold-text">{t.hero_title_b}</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/65">
              {t.hero_sub}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-8 flex flex-wrap gap-3">
              <Link href="/client/nouvelle-demande"><Button size="lg">{t.hero_cta1} <ArrowRight size={17} className="rtl-flip" /></Button></Link>
              <Link href="/client"><Button size="lg" variant="dark">{t.hero_cta2}</Button></Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-10 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                ["2.4k+", t.stats_dossiers],
                ["18", t.stats_tribunaux],
                ["< 24h", t.stats_delai],
                ["98%", t.stats_sat],
              ].map(([v, l]) => (
                <div key={l}><p className="font-display text-2xl font-black text-[#e8cf9a]">{v}</p><p className="mt-0.5 text-[12px] text-white/50">{l}</p></div>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }} className="relative">
            <div className="animate-float"><DossierWidget dossier={demo} /></div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="glass absolute -bottom-6 -left-4 flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[13px] shadow-2xl">
              <ShieldCheck size={17} className="text-emerald-300" /> QR vérifié à l'audience
            </motion.div>
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="glass absolute -top-5 -right-3 flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[13px] shadow-2xl">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Audience : 02 oct. 10h00
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative mx-auto max-w-7xl px-4 py-20">
        <Reveal><p className="text-[12px] font-bold uppercase tracking-[0.3em] text-[#c9a86a]">Plateforme</p></Reveal>
        <ZoomText><h2 className="font-display mt-3 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">{t.services_title}</h2></ZoomText>
        <Reveal delay={0.1}><p className="mt-3 max-w-xl text-white/60">{t.services_sub}</p></Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.fr} delay={i * 0.06}>
              <div className="group h-full rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c9a86a]/40 hover:shadow-[0_24px_60px_-20px_rgba(201,168,106,0.35)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14] shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <s.icon size={21} />
                </span>
                <h3 className="mt-4 text-[17px] font-bold">{lang === "fr" ? s.fr : s.ar}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="processus" className="relative border-y border-white/8 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <ZoomText><h2 className="font-display text-center text-4xl font-black sm:text-5xl">{t.process_title}</h2></ZoomText>
          <div className="mx-auto mt-10 max-w-4xl rounded-[28px] border border-white/10 bg-[#0b1220] p-6 sm:p-8">
            <Timeline statut="en_cours" />
            <div className="mt-8 grid gap-3 sm:grid-cols-4">
              {[["01", "Déposez", "أودع", "3 min, guidé par l'IA"], ["02", "Avocat valide", "المحامي يصادق", "Accepté / Refusé + notif"], ["03", "Fiche + QR", "بطاقة + QR", "Tribunal, chambre, ID"], ["04", "Audience", "الجلسة", "Rappel J-24h + PDF"]].map(([n, fr, ar, d], i) => (
                <Reveal key={n} delay={i * 0.08}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="font-display text-3xl font-black text-[#c9a86a]/80">{n}</p>
                    <p className="mt-1 font-bold">{lang === "fr" ? fr : ar}</p>
                    <p className="text-[13px] text-white/50">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEMO + SIDE */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 lg:grid-cols-2">
        <Reveal><AudienceCalendar /></Reveal>
        <Reveal delay={0.1}><ChargilyMock amount={750} /></Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <Reveal>
          <div className="noise relative overflow-hidden rounded-[32px] border border-[#c9a86a]/25 bg-gradient-to-br from-[#141f38] to-[#070b14] p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-[#c9a86a]/15 blur-[100px]" />
            <Scale className="mx-auto text-[#c9a86a]" size={34} />
            <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl font-black sm:text-5xl">Prêt à confier votre affaire au cabinet ?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/60">Dépôt en 3 minutes, réponse sous 24h, suivi vérifiable par QR jusqu'à l'audience.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/client/nouvelle-demande"><Button size="lg">Déposer mon dossier <ArrowRight size={17} /></Button></Link>
              <Link href="/suivi"><Button size="lg" variant="outline">Suivre mon dossier par ID</Button></Link>
            </div>
          </div>
        </Reveal>
        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-[13px] text-white/40 sm:flex-row">
          <p className="flex items-center gap-2"><Scale size={15} className="text-[#c9a86a]" /> ADALA.JUSTICE — {t.footer_tag}</p>
          <div className="flex gap-5"><Link href="/verify/ADV-89F2" className="hover:text-white">Vérification QR</Link><Link href="/suivi" className="hover:text-white">Suivi dossier</Link><Link href="/client" className="hover:text-white">Espace client</Link></div>
        </footer>
      </section>
    </main>
  );
}
