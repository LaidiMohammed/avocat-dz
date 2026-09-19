"use client";

import { DossierWidget } from "@/components/dossier/DossierWidget";
import { Timeline } from "@/components/dossier/Timeline";
import { DashShell } from "@/components/layout/DashShell";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/primitives";
import { STATUT_META } from "@/lib/data";
import { useDossiers } from "@/lib/store";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

export default function ClientDashboard() {
  const { dossiers, unreadCount } = useDossiers();
  const actifs = dossiers.filter((d) => d.statut !== "finalise" && d.statut !== "refuse").length;
  const attente = dossiers.filter((d) => d.statut === "en_attente").length;

  return (
    <DashShell role="client">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-black sm:text-4xl">Bonjour, Yassine 👋</h1>
          <p className="mt-1 text-white/55">Chaque changement d'état met à jour fiche, QR, calendrier et notifications.</p>
        </div>
        <Link href="/client/nouvelle-demande" className="flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#e8cf9a] to-[#c9a86a] px-5 py-2.5 text-sm font-bold text-[#070b14] hover:brightness-105">
          <Plus size={16} /> Nouvelle demande
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        {[
          ["Dossiers actifs", String(actifs)],
          ["En attente", String(attente)],
          ["Audience proche", "02 oct."],
          ["Notifications", `${unreadCount} non lues`],
        ].map(([l, v]) => (
          <div key={l} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-[12px] uppercase tracking-widest text-white/45">{l}</p>
            <p className="font-display mt-1 text-2xl font-black text-[#e8cf9a]">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-5">
        {dossiers.map((d, i) => (
          <Reveal key={d.id} delay={i * 0.05}>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Link href={`/client/dossiers/${d.id}`} className="font-mono text-sm font-bold text-[#e8cf9a] hover:underline">{d.id}</Link>
                <Badge className={STATUT_META[d.statut].color}>{STATUT_META[d.statut].fr} • {STATUT_META[d.statut].ar}</Badge>
                <span className="ml-auto text-[12px] text-white/40">{d.type} • {d.tribunalFr}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold">{d.titre}</h3>
              <div className="mt-4"><Timeline statut={d.statut} /></div>
              {d.statut !== "en_attente" && d.statut !== "refuse" && (
                <div className="mt-4"><DossierWidget dossier={d} compact /></div>
              )}
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
                <Link href={`/client/dossiers/${d.id}`} className="inline-flex items-center gap-1 text-[#e8cf9a] hover:underline">
                  Ouvrir la fiche complète <ArrowRight size={15} />
                </Link>
                {d.statut !== "en_attente" && d.statut !== "refuse" && (
                  <Link href={`/verify/${d.id}`} className="inline-flex items-center gap-1 text-white/60 hover:text-white hover:underline">
                    Vérifier le QR ↗
                  </Link>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </DashShell>
  );
}
