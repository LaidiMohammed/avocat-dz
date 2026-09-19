"use client";

import { Badge } from "@/components/ui/primitives";
import { STATUT_META, type Dossier } from "@/lib/data";
import { buildQrPayload } from "@/lib/qr";
import { motion } from "framer-motion";
import { BadgeCheck, Building2, CalendarDays, Download, Scale, User } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import Link from "next/link";

export function DossierWidget({ dossier, compact = false }: { dossier: Dossier; compact?: boolean }) {
  const meta = STATUT_META[dossier.statut];
  const qrValue = buildQrPayload({
    id: dossier.id,
    avocat: dossier.avocat,
    tribunalFr: dossier.tribunalFr,
    tribunalAr: dossier.tribunalAr,
    statut: dossier.statut,
  });

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="noise relative overflow-hidden rounded-[28px] border border-[#c9a86a]/25 bg-gradient-to-br from-[#101a30] via-[#0b1220] to-[#070b14] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#c9a86a]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14] shadow-lg">
            <Scale size={22} />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#c9a86a]">Fiche affaire • ملف القضية</p>
            <h3 className="font-display text-2xl font-bold tracking-tight">{dossier.id}</h3>
          </div>
        </div>
        <Badge className={meta.color}>
          <span className={`h-1.5 w-1.5 rounded-full ${meta.dot} animate-pulse`} />
          {meta.fr} • {meta.ar}
        </Badge>
      </div>

      <div className="relative mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="space-y-3 text-sm">
          <p className="flex items-center gap-2.5 text-white/85">
            <Building2 size={16} className="shrink-0 text-[#c9a86a]" />
            <span><strong>{dossier.tribunalFr}</strong> <span className="text-white/50">• {dossier.tribunalAr}</span></span>
          </p>
          <p className="flex items-center gap-2.5 text-white/70">
            <User size={16} className="shrink-0 text-[#c9a86a]" /> {dossier.avocat} — {dossier.chambre}
          </p>
          <p className="flex items-center gap-2.5 text-white/70">
            <CalendarDays size={16} className="shrink-0 text-[#c9a86a]" />
            {dossier.dateAudience ? new Date(dossier.dateAudience).toLocaleString("fr-FR", { day: "2-digit", month: "long", hour: "2-digit", minute: "2-digit" }) : "Audience à fixer"}
          </p>
          {!compact && (
            <div className="pt-1">
              <div className="mb-1.5 flex justify-between text-[12px] text-white/55"><span>Progression</span><span>{dossier.progression}%</span></div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${dossier.progression}%` }} transition={{ duration: 1 }} className="h-full rounded-full bg-gradient-to-r from-[#e8cf9a] to-[#c9a86a]" />
              </div>
            </div>
          )}
        </div>

        <div className="mx-auto rounded-2xl border border-white/10 bg-white p-3 shadow-xl">
          <QRCodeSVG value={qrValue} size={112} />
          <p className="mt-1.5 flex items-center justify-center gap-1 text-center text-[11px] font-bold text-emerald-700">
            <BadgeCheck size={13} /> Vérifiable
          </p>
        </div>
      </div>

      {!compact && (
        <div className="relative mt-5 flex flex-wrap gap-2">
          <Link href={`/verify/${dossier.id}`} className="rounded-full bg-[#c9a86a] px-4 py-2 text-[13px] font-bold text-[#070b14] transition hover:brightness-110">
            Vérifier le QR
          </Link>
          <button className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-[13px] font-semibold text-white/80 transition hover:bg-white/10">
            <Download size={14} /> Export PDF
          </button>
        </div>
      )}
    </motion.div>
  );
}
