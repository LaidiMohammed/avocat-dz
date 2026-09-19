"use client";

import { MOCK_DOSSIERS } from "@/lib/data";
import { useDossiers } from "@/lib/store";
import { motion } from "framer-motion";
import { BellRing, MapPin } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function AudienceCalendar({ highlightId }: { highlightId?: string }) {
  const { dossiers } = useDossiers();
  const audiences = dossiers.filter((d) => d.dateAudience && d.statut !== "refuse");
  const fallback = audiences.length === 0 ? MOCK_DOSSIERS.filter((d) => d.dateAudience) : audiences;

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-bold">Audiences • الجلسات</h3>
        <span className="flex items-center gap-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 px-3 py-1 text-[12px] text-amber-300"><BellRing size={13} /> Rappel J-24h auto</span>
      </div>
      <p className="mt-1 text-[13px] text-white/45">Synchronisé avec le statut : accepter / traiter un dossier crée sa date d'audience.</p>
      <div className="mt-4 space-y-3">
        {fallback.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
            <Link href={`/client/dossiers/${a.id}`} className={cn("flex items-center gap-4 rounded-2xl border p-4 transition hover:border-[#c9a86a]/50", highlightId === a.id ? "border-[#c9a86a]/60 bg-[#c9a86a]/8" : "border-white/10 bg-[#0b1220]")}>
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-center text-[#070b14]">
                <div><p className="text-lg font-black leading-none">{new Date(a.dateAudience!).getDate()}</p><p className="text-[11px] font-bold uppercase">{new Date(a.dateAudience!).toLocaleDateString("fr-FR", { month: "short" })}</p></div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">{a.id} — {a.titre}</p>
                <p className="flex items-center gap-1 text-[12px] text-white/50"><MapPin size={12} /> {a.tribunalFr} • {a.tribunalAr} — {a.chambre}</p>
              </div>
              <span className="hidden text-[12px] text-white/50 sm:block">{new Date(a.dateAudience!).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
            </Link>
          </motion.div>
        ))}
        {fallback.length === 0 && <p className="rounded-2xl border border-dashed border-white/10 p-5 text-center text-sm text-white/40">Aucune audience — acceptez un dossier pour en générer une.</p>}
      </div>
    </div>
  );
}
