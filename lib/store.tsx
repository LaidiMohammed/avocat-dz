"use client";

import { MOCK_DOSSIERS, type Dossier, type DossierStatut } from "@/lib/data";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

export interface TimelineEvent {
  id: string;
  dossierId: string;
  statut: DossierStatut;
  messageFr: string;
  messageAr: string;
  at: string;
  by: "client" | "avocat" | "system";
}

export interface AppNotification {
  id: string;
  dossierId: string;
  title: string;
  body: string;
  at: string;
  read: boolean;
}

const PROGRESSION: Record<DossierStatut, number> = {
  en_attente: 8,
  accepte: 28,
  refuse: 100,
  en_cours: 62,
  finalise: 100,
};

const EVENT_MSG: Record<DossierStatut, { fr: string; ar: string }> = {
  en_attente: { fr: "Demande soumise par le client", ar: "تم إرسال الطلب من طرف العميل" },
  accepte: { fr: "Demande acceptée — fiche tribunal + QR générés", ar: "تم قبول الطلب — تم إنشاء بطاقة المحكمة + QR" },
  refuse: { fr: "Demande refusée avec motif envoyé au client", ar: "تم رفض الطلب مع إرسال السبب للعميل" },
  en_cours: { fr: "Dossier en traitement — audience fixée", ar: "الملف قيد المعالجة — تم تحديد الجلسة" },
  finalise: { fr: "Dossier finalisé — décision rendue", ar: "اكتمل الملف — صدر القرار" },
};

interface Store {
  dossiers: Dossier[];
  events: Record<string, TimelineEvent[]>;
  notifications: AppNotification[];
  getDossier: (id: string) => Dossier | undefined;
  getEvents: (id: string) => TimelineEvent[];
  updateStatut: (id: string, statut: DossierStatut, by?: TimelineEvent["by"]) => void;
  markAllRead: () => void;
  unreadCount: number;
}

const Ctx = createContext<Store | null>(null);

function seedEvents(): Record<string, TimelineEvent[]> {
  const now = new Date().toISOString();
  const out: Record<string, TimelineEvent[]> = {};
  for (const d of MOCK_DOSSIERS) {
    const evs: TimelineEvent[] = [
      { id: `${d.id}-e1`, dossierId: d.id, statut: "en_attente", messageFr: "Demande soumise par le client", messageAr: "تم إرسال الطلب", at: d.createdAt, by: "client" },
    ];
    if (d.statut !== "en_attente") {
      evs.push({ id: `${d.id}-e2`, dossierId: d.id, statut: "accepte", messageFr: EVENT_MSG.accepte.fr, messageAr: EVENT_MSG.accepte.ar, at: d.createdAt, by: "avocat" });
    }
    if (d.statut === "en_cours" || d.statut === "finalise") {
      evs.push({ id: `${d.id}-e3`, dossierId: d.id, statut: "en_cours", messageFr: EVENT_MSG.en_cours.fr, messageAr: EVENT_MSG.en_cours.ar, at: d.createdAt, by: "avocat" });
    }
    if (d.statut === "finalise") {
      evs.push({ id: `${d.id}-e4`, dossierId: d.id, statut: "finalise", messageFr: EVENT_MSG.finalise.fr, messageAr: EVENT_MSG.finalise.ar, at: now, by: "avocat" });
    }
    out[d.id] = evs;
  }
  return out;
}

export function DossiersProvider({ children }: { children: ReactNode }) {
  const [dossiers, setDossiers] = useState<Dossier[]>(MOCK_DOSSIERS);
  const [events, setEvents] = useState<Record<string, TimelineEvent[]>>(seedEvents);
  const [notifications, setNotifications] = useState<AppNotification[]>([
    { id: "n1", dossierId: "ADV-89F2", title: "Audience fixée", body: "02 oct. 10h00 — Tribunal de Commerce, Chambre 3", at: new Date().toISOString(), read: false },
    { id: "n2", dossierId: "ADV-41KQ", title: "Dossier accepté", body: "Fiche tribunal + QR disponibles", at: new Date().toISOString(), read: false },
  ]);

  const getDossier = useCallback((id: string) => dossiers.find((d) => d.id === id), [dossiers]);
  const getEvents = useCallback((id: string) => events[id] ?? [], [events]);

  const updateStatut = useCallback((id: string, statut: DossierStatut) => {
    const by: TimelineEvent["by"] = "avocat";
    const at = new Date().toISOString();
    setDossiers((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        // Relations automatiques :
        // - accepté → génère chambre + QR (progression 28)
        // - en_cours → fixe une audience si absente
        // - finalisé → progression 100
        // - refusé → garde la fiche mais masque QR/audience
        const patch: Partial<Dossier> = { statut, progression: PROGRESSION[statut] };
        if (statut === "accepte" && d.chambre === "—") {
          patch.chambre = "Chambre 3";
          patch.avocat = d.avocat === "—" ? "Me. Salma Bennani" : d.avocat;
        }
        if (statut === "en_cours" && !d.dateAudience) {
          const dt = new Date();
          dt.setDate(dt.getDate() + 14);
          dt.setHours(10, 0, 0, 0);
          patch.dateAudience = dt.toISOString();
        }
        return { ...d, ...patch };
      })
    );
    setEvents((prev) => ({
      ...prev,
      [id]: [...(prev[id] ?? []), { id: `${id}-e${Date.now()}`, dossierId: id, statut, messageFr: EVENT_MSG[statut].fr, messageAr: EVENT_MSG[statut].ar, at, by }],
    }));
    setNotifications((prev) => [
      { id: `n-${Date.now()}`, dossierId: id, title: `Dossier ${id} → ${statut}`, body: `${EVENT_MSG[statut].fr} • Email + push envoyés`, at, read: false },
      ...prev,
    ]);
    toast.success(`Dossier ${id} → ${statut}`, { description: "Timeline, fiche, QR, calendrier et notifications mis à jour." });
  }, []);

  const markAllRead = useCallback(() => setNotifications((p) => p.map((n) => ({ ...n, read: true }))), []);
  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);

  const value = useMemo(
    () => ({ dossiers, events, notifications, getDossier, getEvents, updateStatut, markAllRead, unreadCount }),
    [dossiers, events, notifications, getDossier, getEvents, updateStatut, markAllRead, unreadCount]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDossiers() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDossiers outside provider");
  return v;
}
