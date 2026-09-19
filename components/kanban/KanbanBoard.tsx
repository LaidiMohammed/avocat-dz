"use client";

import { Badge } from "@/components/ui/primitives";
import { STATUT_META, type DossierStatut } from "@/lib/data";
import { useDossiers } from "@/lib/store";
import { motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink, X } from "lucide-react";
import Link from "next/link";

const COLS: DossierStatut[] = ["en_attente", "accepte", "en_cours", "finalise"];

export function KanbanBoard() {
  const { dossiers, updateStatut } = useDossiers();

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      {COLS.map((c) => (
        <div key={c} className="rounded-3xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center justify-between px-2 py-1.5">
            <Badge className={STATUT_META[c].color}>{STATUT_META[c].fr}</Badge>
            <span className="text-xs text-white/40">{dossiers.filter((d) => d.statut === c).length}</span>
          </div>
          <div className="mt-2 space-y-3">
            {dossiers.filter((d) => d.statut === c).map((d) => (
              <motion.div key={d.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-[#0b1220] p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <Link href={`/client/dossiers/${d.id}`} className="flex items-center gap-1 font-mono text-[13px] font-bold text-[#e8cf9a] hover:underline">
                    {d.id} <ExternalLink size={12} />
                  </Link>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${d.urgence === "critique" ? "bg-rose-500/15 text-rose-300" : d.urgence === "urgente" ? "bg-amber-500/15 text-amber-300" : "bg-white/10 text-white/60"}`}>{d.urgence}</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold leading-snug">{d.titre}</p>
                <p className="mt-0.5 text-[12px] text-white/45">{d.client} • {d.type}</p>
                {c === "en_attente" && (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button onClick={() => updateStatut(d.id, "accepte")} className="flex items-center justify-center gap-1 rounded-full bg-emerald-400 py-1.5 text-[12px] font-bold text-[#070b14] hover:brightness-110"><Check size={13} /> Accepter</button>
                    <button onClick={() => updateStatut(d.id, "refuse")} className="flex items-center justify-center gap-1 rounded-full border border-rose-400/30 py-1.5 text-[12px] font-bold text-rose-300 hover:bg-rose-400/10"><X size={13} /> Refuser</button>
                  </div>
                )}
                {c !== "en_attente" && c !== "finalise" && (
                  <button onClick={() => updateStatut(d.id, COLS[COLS.indexOf(c) + 1])} className="mt-3 flex w-full items-center justify-center gap-1 rounded-full border border-white/10 py-1.5 text-[12px] font-semibold text-white/70 hover:bg-white/10">
                    Avancer <ArrowRight size={13} />
                  </button>
                )}
                <div className="mt-2 flex gap-3 text-[12px]">
                  <Link href={`/client/dossiers/${d.id}`} className="text-white/50 hover:text-white">Fiche ↗</Link>
                  <Link href={`/verify/${d.id}`} className="text-white/50 hover:text-white">QR ↗</Link>
                </div>
              </motion.div>
            ))}
            {dossiers.filter((d) => d.statut === c).length === 0 && (
              <p className="rounded-2xl border border-dashed border-white/10 p-4 text-center text-[12px] text-white/30">Aucun dossier</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
