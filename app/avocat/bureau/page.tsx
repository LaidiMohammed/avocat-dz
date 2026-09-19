"use client";

import { AudienceCalendar } from "@/components/calendar/AudienceCalendar";
import { DashShell } from "@/components/layout/DashShell";
import { AvocatGuard } from "@/components/avocat/AvocatGuard";
import { Reveal } from "@/components/motion/reveal";
import { ChargilyMock } from "@/components/payment/ChargilyMock";
import { Badge } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { STATUT_META, type DossierStatut } from "@/lib/data";
import { useDossiers } from "@/lib/store";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  History,
  Mail,
  MapPin,
  Phone,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";
import Link from "next/link";

const EQUIPE = [
  { nom: "Me. Salma Bennani", role: "Associée fondatrice • Barreau de Casablanca", specs: "Commercial • Civil", dossiers: 3, color: "from-[#e8cf9a] to-[#a98548]" },
  { nom: "Me. Karim El Fassi", role: "Collaborateur • Barreau de Rabat", specs: "Pénal • Administratif", dossiers: 1, color: "from-sky-300 to-blue-600" },
  { nom: "Sara Idrissi", role: "Secrétaire juridique", specs: "Accueil • Classement • Rappels J-24h", dossiers: 0, color: "from-emerald-300 to-teal-600" },
];

const HONORAIRES: Record<string, number> = { "ADV-89F2": 2500, "ADV-41KQ": 750, "ADV-77ZX": 0, "ADV-12AB": 5000 };

export default function BureauPage() {
  const { dossiers, events, updateStatut, unreadCount } = useDossiers();

  const actifs = dossiers.filter((d) => d.statut === "en_cours" || d.statut === "accepte");
  const ca = dossiers.reduce((s, d) => s + (HONORAIRES[d.id] ?? 0), 0);
  const accepteCount = dossiers.filter((d) => d.statut !== "en_attente").length;
  const taux = Math.round((accepteCount / Math.max(dossiers.length, 1)) * 100);
  const audiences = dossiers.filter((d) => d.dateAudience && d.statut !== "refuse");

  const feed = Object.values(events)
    .flat()
    .sort((a, b) => +new Date(b.at) - +new Date(a.at))
    .slice(0, 8);

  const nextStep: Partial<Record<DossierStatut, DossierStatut>> = { en_attente: "accepte", accepte: "en_cours", en_cours: "finalise" };

  return (
    <AvocatGuard>
    <DashShell role="avocat">
      {/* En-tête bureau */}
      <Reveal>
        <div className="noise relative overflow-hidden rounded-[28px] border border-[#c9a86a]/25 bg-gradient-to-br from-[#141f38] via-[#0b1220] to-[#070b14] p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c9a86a]/15 blur-3xl" />
          <div className="relative flex flex-wrap items-start gap-5">
            <span className="grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14] shadow-xl">
              <Building2 size={30} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#c9a86a]">Bureau • مكتب المحاماة</p>
              <h1 className="font-display text-3xl font-black sm:text-4xl">Cabinet ADALA Justice</h1>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-white/60">
                <span className="flex items-center gap-1.5"><MapPin size={13} className="text-[#c9a86a]" /> 12, Bd Anfa, Casablanca • الدار البيضاء</span>
                <span className="flex items-center gap-1.5"><Phone size={13} className="text-[#c9a86a]" /> +212 5 22 00 00 00</span>
                <span className="flex items-center gap-1.5"><Mail size={13} className="text-[#c9a86a]" /> contact@adala-justice.ma</span>
              </div>
            </div>
            <Badge className="border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> {unreadCount} notification(s) live
            </Badge>
          </div>
        </div>
      </Reveal>

      {/* KPIs liés au store */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Wallet, l: "Honoraires suivis", v: `${ca.toLocaleString("fr-FR")} MAD`, d: "Chargily démo — sans transaction" },
          { icon: Briefcase, l: "Dossiers actifs", v: String(actifs.length), d: "Acceptés + en cours" },
          { icon: TrendingUp, l: "Taux de traitement", v: `${taux}%`, d: "Dossiers sortis de l'attente" },
          { icon: Users, l: "Audiences planifiées", v: String(audiences.length), d: "Rappel auto J-24h" },
        ].map((k, i) => (
          <Reveal key={k.l} delay={i * 0.06}>
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
              <k.icon size={19} className="text-[#c9a86a]" />
              <p className="font-display mt-2 text-[26px] font-black leading-none">{k.v}</p>
              <p className="mt-1 text-[12px] font-bold uppercase tracking-widest text-white/45">{k.l}</p>
              <p className="mt-0.5 text-[12px] text-white/40">{k.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Table dossiers détaillée */}
      <Reveal className="mt-6">
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 p-5">
            <h2 className="font-display text-xl font-bold">Registre des dossiers • سجل الملفات</h2>
            <Link href="/avocat" className="flex items-center gap-1 text-[13px] font-bold text-[#e8cf9a] hover:underline">Vue Kanban <ArrowRight size={14} /></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-widest text-white/40">
                  <th className="px-5 py-3">ID / Client</th>
                  <th className="px-5 py-3">Type • Tribunal</th>
                  <th className="px-5 py-3">Statut</th>
                  <th className="px-5 py-3">Audience</th>
                  <th className="px-5 py-3">Honoraires</th>
                  <th className="px-5 py-3 text-right">Actions liées</th>
                </tr>
              </thead>
              <tbody>
                {dossiers.map((d) => (
                  <motion.tr key={d.id} layout className="border-t border-white/8 transition hover:bg-white/[0.03]">
                    <td className="px-5 py-3.5">
                      <Link href={`/client/dossiers/${d.id}`} className="font-mono font-bold text-[#e8cf9a] hover:underline">{d.id}</Link>
                      <p className="text-[12px] text-white/50">{d.client} • {d.titre}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold">{d.type}</p>
                      <p className="text-[12px] text-white/50">{d.tribunalFr} • {d.tribunalAr}</p>
                    </td>
                    <td className="px-5 py-3.5"><Badge className={STATUT_META[d.statut].color}>{STATUT_META[d.statut].fr}</Badge></td>
                    <td className="px-5 py-3.5 text-[13px] text-white/65">
                      {d.dateAudience ? new Date(d.dateAudience).toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : <span className="text-white/35">— auto à l'acceptation</span>}
                    </td>
                    <td className="px-5 py-3.5 font-bold">{(HONORAIRES[d.id] ?? 0).toLocaleString("fr-FR")} MAD</td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        {d.statut === "en_attente" && (
                          <>
                            <button onClick={() => updateStatut(d.id, "accepte")} title="Accepter" className="grid h-8 w-8 place-items-center rounded-full bg-emerald-400 text-[#070b14] hover:brightness-110"><Check size={15} /></button>
                            <button onClick={() => updateStatut(d.id, "refuse")} title="Refuser" className="grid h-8 w-8 place-items-center rounded-full border border-rose-400/40 text-rose-300 hover:bg-rose-400/10"><X size={15} /></button>
                          </>
                        )}
                        {nextStep[d.statut] && d.statut !== "en_attente" && (
                          <button onClick={() => updateStatut(d.id, nextStep[d.statut]!)} title={`Passer → ${nextStep[d.statut]}`} className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/70 hover:bg-white/10"><ArrowRight size={15} /></button>
                        )}
                        <Link href={`/verify/${d.id}`} title="Vérifier QR" className="grid h-8 w-8 place-items-center rounded-full border border-[#c9a86a]/40 text-[#e8cf9a] hover:bg-[#c9a86a]/10">QR</Link>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="border-t border-white/10 px-5 py-3 text-[12px] text-white/40">Chaque action met à jour : Kanban, fiche client, timeline, QR/verify, calendrier, notifications et CA.</p>
        </div>
      </Reveal>

      {/* Équipe + journal + finances */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Reveal>
          <div className="h-full rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
            <h3 className="flex items-center gap-2 font-bold"><Users size={17} className="text-[#c9a86a]" /> Équipe du bureau</h3>
            <div className="mt-4 space-y-3">
              {EQUIPE.map((m) => (
                <div key={m.nom} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1220] p-3.5">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br font-black text-[#070b14] ${m.color}`}>{m.nom.replace("Me. ", "").charAt(0)}</span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{m.nom}</p>
                    <p className="truncate text-[12px] text-white/50">{m.role}</p>
                    <p className="truncate text-[12px] text-[#e8cf9a]/80">{m.specs}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="h-full rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
            <h3 className="flex items-center gap-2 font-bold"><History size={17} className="text-[#c9a86a]" /> Journal d'activité global</h3>
            <ul className="mt-4 max-h-[320px] space-y-3 overflow-y-auto text-[13px]">
              {feed.map((e) => (
                <li key={e.id} className="flex gap-2.5 rounded-2xl border border-white/8 bg-white/[0.02] p-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c9a86a]" />
                  <span>
                    <Link href={`/client/dossiers/${e.dossierId}`} className="font-mono font-bold text-[#e8cf9a] hover:underline">{e.dossierId}</Link>
                    {" — "}{e.messageFr}
                    <br /><span className="text-white/35">{new Date(e.at).toLocaleString("fr-FR")} • {e.by}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="space-y-6">
            <ChargilyMock amount={750} />
            <AudienceCalendar />
          </div>
        </Reveal>
      </div>
    </DashShell>
    </AvocatGuard>
  );
}
