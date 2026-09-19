"use client";

import { AudienceCalendar } from "@/components/calendar/AudienceCalendar";
import { DashShell } from "@/components/layout/DashShell";
import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import { Reveal } from "@/components/motion/reveal";
import { AvocatGuard } from "@/components/avocat/AvocatGuard";
import { Building2 } from "lucide-react";
import Link from "next/link";

export default function AvocatDashboard() {
  return (
    <AvocatGuard>
    <DashShell role="avocat">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-black sm:text-4xl">Demandes entrantes</h1>
          <p className="mt-1 text-white/55">Filtrez, consultez, acceptez — le client est notifié instantanément.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-[13px]">
          <Link href="/avocat/bureau" className="flex items-center gap-1.5 rounded-full bg-[#c9a86a] px-4 py-2 font-bold text-[#070b14] hover:brightness-105">
            <Building2 size={14} /> Bureau & équipe
          </Link>
          {["Tous", "Urgent", "Pénal", "Commercial"].map((f) => (
            <button key={f} className="rounded-full border border-white/15 px-4 py-2 font-semibold text-white/65 hover:bg-white/10">{f}</button>
          ))}
        </div>
      </div>
      <Reveal className="mt-6"><KanbanBoard /></Reveal>
      <div className="mt-6"><AudienceCalendar /></div>
    </DashShell>
    </AvocatGuard>
  );
}
