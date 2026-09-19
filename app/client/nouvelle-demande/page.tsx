"use client";

import { MultiStepDemande } from "@/components/forms/MultiStepDemande";
import { DashShell } from "@/components/layout/DashShell";
import { Reveal } from "@/components/motion/reveal";

export default function NouvelleDemande() {
  return (
    <DashShell role="client">
      <Reveal>
        <h1 className="font-display text-3xl font-black sm:text-4xl">Nouvelle demande de dossier</h1>
        <p className="mt-1 text-white/55">Guidée par l'IA du cabinet • Réponse sous 24h • Notifications automatiques.</p>
      </Reveal>
      <div className="mt-6"><MultiStepDemande /></div>
    </DashShell>
  );
}
