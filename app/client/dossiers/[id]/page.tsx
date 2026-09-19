"use client";

import { AudienceCalendar } from "@/components/calendar/AudienceCalendar";
import { DossierWidget } from "@/components/dossier/DossierWidget";
import { Timeline } from "@/components/dossier/Timeline";
import { DashShell } from "@/components/layout/DashShell";
import { ChargilyMock } from "@/components/payment/ChargilyMock";
import { Badge } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { STATUT_META, type DossierStatut } from "@/lib/data";
import { useDossiers } from "@/lib/store";
import { Check, FileText, History, Lock, StickyNote, X } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function FicheDossier() {
  const { id } = useParams<{ id: string }>();
  const { getDossier, getEvents, updateStatut } = useDossiers();
  const dossier = getDossier(id) ?? getDossier("ADV-89F2")!;
  const meta = STATUT_META[dossier.statut];
  const evts = getEvents(dossier.id);

  const step: DossierStatut[] = ["en_attente", "accepte", "en_cours", "finalise"];

  return (
    <DashShell role="client">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="font-display text-3xl font-black">{dossier.id}</h1>
        <Badge className={meta.color}>{meta.fr} • {meta.ar}</Badge>
        <Link href={`/verify/${dossier.id}`} className="ml-auto text-[13px] font-bold text-[#e8cf9a] hover:underline">Vérifier le QR ↗</Link>
      </div>
      <p className="mt-1 text-white/55">{dossier.titre} — {dossier.type} • {dossier.client}</p>

      {/* Actions liées : changer l'état ici met à jour Kanban + dashboard + calendrier + notifs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {dossier.statut === "en_attente" && (
          <>
            <Button size="sm" onClick={() => updateStatut(dossier.id, "accepte")}><Check size={14} /> Accepter (démo)</Button>
            <Button size="sm" variant="dark" onClick={() => updateStatut(dossier.id, "refuse")}><X size={14} /> Refuser</Button>
          </>
        )}
        {dossier.statut === "accepte" && <Button size="sm" onClick={() => updateStatut(dossier.id, "en_cours")}>Passer en traitement</Button>}
        {dossier.statut === "en_cours" && <Button size="sm" onClick={() => updateStatut(dossier.id, "finalise")}>Finaliser le dossier</Button>}
        {(dossier.statut === "finalise" || dossier.statut === "refuse") && (
          <Button size="sm" variant="outline" onClick={() => updateStatut(dossier.id, "en_attente")}>Rouvrir (retour en attente)</Button>
        )}
        <span className="self-center text-[12px] text-white/40">État lié → {step.join(" → ")}</span>
      </div>

      <div className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
        <Timeline statut={dossier.statut} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {dossier.statut !== "refuse" ? (
          <DossierWidget dossier={dossier} />
        ) : (
          <div className="grid place-items-center rounded-[28px] border border-rose-400/25 bg-rose-400/5 p-10 text-center">
            <X className="text-rose-300" size={28} />
            <p className="mt-2 font-bold">Dossier refusé — QR désactivé</p>
            <p className="text-sm text-white/55">Repassez en attente pour régénérer la fiche.</p>
          </div>
        )}
        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
            <h3 className="flex items-center gap-2 font-bold"><FileText size={17} className="text-[#c9a86a]" /> Pièces jointes (chiffrées)</h3>
            <div className="mt-3 space-y-2 text-sm">
              {["CIN_recto.pdf", "contrat_fournisseur.pdf", "echanges_whatsapp.pdf"].map((f) => (
                <div key={f} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5">
                  <Lock size={13} className="text-emerald-300" /><span className="flex-1 truncate">{f}</span><span className="text-white/40">Aperçu</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
            <h3 className="flex items-center gap-2 font-bold"><History size={17} className="text-[#c9a86a]" /> Journal lié au statut</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {evts.map((e) => (
                <li key={e.id} className="flex gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c9a86a]" />
                  <span><strong>{e.statut}</strong> — {e.messageFr}<br /><span className="text-white/40">{new Date(e.at).toLocaleString("fr-FR")} • par {e.by}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
            <h3 className="flex items-center gap-2 font-bold"><StickyNote size={17} className="text-[#c9a86a]" /> Étapes de procédure</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>• Dépôt conclusions introductives</li>
              <li>• Échange de pièces avec partie adverse</li>
              <li>• <strong className="text-white">{dossier.dateAudience ? `Plaidoirie — ${new Date(dossier.dateAudience).toLocaleString("fr-FR")}` : "Audience à fixer après acceptation"}</strong></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <AudienceCalendar highlightId={dossier.id} />
        <ChargilyMock amount={750} />
      </div>
    </DashShell>
  );
}
