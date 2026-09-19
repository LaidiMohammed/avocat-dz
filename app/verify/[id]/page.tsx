"use client";

import { DossierWidget } from "@/components/dossier/DossierWidget";
import { Timeline } from "@/components/dossier/Timeline";
import { Reveal } from "@/components/motion/reveal";
import { useDossiers } from "@/lib/store";
import { motion } from "framer-motion";
import { BadgeCheck, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function VerifyPage() {
  const { id } = useParams<{ id: string }>();
  const { getDossier, getEvents } = useDossiers();
  const dossier = getDossier(id);
  const evts = id ? getEvents(id) : [];

  return (
    <main className="grid min-h-screen place-items-center bg-[#070b14] px-4 py-16">
      <div className="grid-pattern pointer-events-none fixed inset-0" />
      <Reveal className="relative w-full max-w-xl">
        {dossier && dossier.statut !== "refuse" ? (
          <div className="text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
              <BadgeCheck size={30} />
            </motion.span>
            <h1 className="font-display mt-4 text-4xl font-black">Fiche authentique</h1>
            <p className="mt-2 text-white/55">QR vérifié en direct • {dossier.id} • {dossier.tribunalFr} / {dossier.tribunalAr} • {dossier.statut}</p>
            <div className="mt-6 text-left"><DossierWidget dossier={dossier} /></div>
            <div className="mt-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-left">
              <Timeline statut={dossier.statut} />
              <ul className="mt-4 space-y-1.5 text-[13px] text-white/60">
                {evts.map((e) => <li key={e.id}>• {e.messageFr} — {new Date(e.at).toLocaleString("fr-FR")}</li>)}
              </ul>
            </div>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/" className="rounded-full bg-[#c9a86a] px-6 py-3 text-sm font-bold text-[#070b14]">Accueil</Link>
              <Link href={`/client/dossiers/${dossier.id}`} className="rounded-full border border-white/15 px-6 py-3 text-sm font-bold">Ouvrir la fiche ↗</Link>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-rose-400/30 bg-rose-400/5 p-10 text-center">
            <ShieldAlert className="mx-auto text-rose-300" size={32} />
            <h1 className="font-display mt-3 text-3xl font-black">{dossier?.statut === "refuse" ? "Fiche désactivée" : "QR invalide"}</h1>
            <p className="mt-2 text-white/55">{dossier?.statut === "refuse" ? <>Dossier <strong>{id}</strong> refusé — QR révoqué. <Link className="text-[#e8cf9a] underline" href={`/client/dossiers/${id}`}>Voir le journal</Link>.</> : <>Aucun dossier <strong>{id}</strong> trouvé. Essayez <Link className="text-[#e8cf9a] underline" href="/verify/ADV-89F2">ADV-89F2</Link>.</>}</p>
          </div>
        )}
      </Reveal>
    </main>
  );
}
