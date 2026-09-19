"use client";

import { DossierWidget } from "@/components/dossier/DossierWidget";
import { Timeline } from "@/components/dossier/Timeline";
import { Navbar } from "@/components/layout/navbar";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { STATUT_META } from "@/lib/data";
import { useDossiers } from "@/lib/store";
import { motion } from "framer-motion";
import { FileSearch, ScanLine } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SuiviPage() {
  const { getDossier, getEvents } = useDossiers();
  const [input, setInput] = useState("");
  const [searched, setSearched] = useState<string | null>(null);

  const dossier = searched ? getDossier(searched.trim().toUpperCase()) : undefined;
  const evts = searched ? getEvents(searched.trim().toUpperCase()) : [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(input.trim().toUpperCase());
  };

  return (
    <main className="relative min-h-screen bg-[#070b14]">
      <Navbar />
      <div className="grid-pattern pointer-events-none fixed inset-0" />
      <section className="relative mx-auto max-w-2xl px-4 pb-24 pt-32">
        <Reveal>
          <p className="text-center text-[12px] font-bold uppercase tracking-[0.3em] text-[#c9a86a]">Suivi • تتبع الملف</p>
          <h1 className="font-display mt-3 text-center text-4xl font-black sm:text-5xl">Suivez votre dossier <span className="gold-text">par son ID</span></h1>
          <p className="mx-auto mt-3 max-w-md text-center text-[15px] text-white/60">
            Entrez l'identifiant à 8 caractères reçu lors du dépôt (ex : <strong className="font-mono text-[#e8cf9a]">ADV-89F2</strong>). Aucun compte requis.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass mt-8 flex gap-2 rounded-full p-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value.toUpperCase())}
              placeholder="ADV-XXXX"
              maxLength={8}
              className="h-12 flex-1 rounded-full bg-transparent px-5 font-mono text-lg font-bold uppercase tracking-[0.2em] outline-none placeholder:text-white/25"
            />
            <Button type="submit" size="lg" className="!rounded-full"><FileSearch size={17} /> Suivre</Button>
          </form>
          <div className="mt-3 flex flex-wrap justify-center gap-2 text-[12px]">
            <span className="text-white/35">Essai :</span>
            {["ADV-89F2", "ADV-41KQ", "ADV-77ZX"].map((id) => (
              <button key={id} onClick={() => { setInput(id); setSearched(id); }} className="rounded-full border border-white/15 px-3 py-1 font-mono text-white/60 hover:border-[#c9a86a]/50 hover:text-white">{id}</button>
            ))}
          </div>
        </Reveal>

        {searched !== null && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
            {dossier ? (
              <div className="space-y-5">
                <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-mono text-xl font-bold text-[#e8cf9a]">{dossier.id}</h2>
                    <Badge className={STATUT_META[dossier.statut].color}>{STATUT_META[dossier.statut].fr} • {STATUT_META[dossier.statut].ar}</Badge>
                  </div>
                  <p className="mt-1 font-bold">{dossier.titre}</p>
                  <p className="text-sm text-white/55">{dossier.tribunalFr} • {dossier.tribunalAr}</p>
                  <div className="mt-5"><Timeline statut={dossier.statut} /></div>
                </div>
                {dossier.statut !== "refuse" && dossier.statut !== "en_attente" && <DossierWidget dossier={dossier} />}
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="font-bold">Journal du dossier</h3>
                  <ul className="mt-3 space-y-2 text-sm text-white/65">
                    {evts.map((e) => <li key={e.id}>• {e.messageFr} — <span className="text-white/40">{new Date(e.at).toLocaleString("fr-FR")}</span></li>)}
                  </ul>
                </div>
                <Link href={`/verify/${dossier.id}`} className="flex items-center justify-center gap-2 rounded-full border border-[#c9a86a]/40 py-3 text-sm font-bold text-[#e8cf9a] hover:bg-[#c9a86a]/10">
                  <ScanLine size={16} /> Vérifier l'authenticité du QR
                </Link>
              </div>
            ) : (
              <div className="rounded-[28px] border border-rose-400/30 bg-rose-400/5 p-8 text-center">
                <p className="font-display text-2xl font-bold">Dossier introuvable</p>
                <p className="mt-2 text-white/55">Aucun dossier <strong className="font-mono">{searched}</strong>. Vérifiez l'ID sur votre reçu de dépôt.</p>
              </div>
            )}
          </motion.div>
        )}
      </section>
    </main>
  );
}
