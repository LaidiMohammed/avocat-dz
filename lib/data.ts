export type Role = "client" | "avocat";
export type DossierStatut =
  | "en_attente"
  | "accepte"
  | "refuse"
  | "en_cours"
  | "finalise";

export type Litige = "Civil" | "Pénal" | "Commercial" | "Familial" | "Administratif" | "Travail";

export interface Dossier {
  id: string;
  type: Litige;
  titre: string;
  description: string;
  statut: DossierStatut;
  tribunalFr: string;
  tribunalAr: string;
  chambre: string;
  dateAudience?: string;
  avocat: string;
  client: string;
  createdAt: string;
  urgence: "normale" | "urgente" | "critique";
  progression: number;
}

export const TRIBUNAUX = [
  { fr: "Tribunal de Première Instance", ar: "المحكمة الابتدائية" },
  { fr: "Cour d'Appel", ar: "محكمة الاستئناف" },
  { fr: "Tribunal de Commerce", ar: "المحكمة التجارية" },
  { fr: "Tribunal Administratif", ar: "المحكمة الإدارية" },
  { fr: "Cour de Cassation", ar: "محكمة النقض" },
];

export const MOCK_DOSSIERS: Dossier[] = [
  {
    id: "ADV-89F2",
    type: "Commercial",
    titre: "Litige contrat fournisseur",
    description: "Rupture abusive de contrat de distribution exclusive.",
    statut: "en_cours",
    tribunalFr: "Tribunal de Commerce",
    tribunalAr: "المحكمة التجارية",
    chambre: "Chambre 3",
    dateAudience: "2026-10-02T10:00:00",
    avocat: "Me. Salma Bennani",
    client: "Yassine El Amrani",
    createdAt: "2026-08-14",
    urgence: "urgente",
    progression: 62,
  },
  {
    id: "ADV-41KQ",
    type: "Familial",
    titre: "Garde d'enfants & pension",
    description: "Demande de révision de garde et pension alimentaire.",
    statut: "accepte",
    tribunalFr: "Tribunal de Première Instance",
    tribunalAr: "المحكمة الابتدائية",
    chambre: "Chambre de la famille",
    dateAudience: "2026-09-28T09:30:00",
    avocat: "Me. Salma Bennani",
    client: "Khadija Mansouri",
    createdAt: "2026-09-02",
    urgence: "normale",
    progression: 28,
  },
  {
    id: "ADV-77ZX",
    type: "Pénal",
    titre: "Défense plainte abusive",
    description: "Constitution de dossier de défense pénale.",
    statut: "en_attente",
    tribunalFr: "Tribunal de Première Instance",
    tribunalAr: "المحكمة الابتدائية",
    chambre: "—",
    avocat: "—",
    client: "Omar Tazi",
    createdAt: "2026-09-16",
    urgence: "critique",
    progression: 8,
  },
  {
    id: "ADV-12AB",
    type: "Civil",
    titre: "Conflit de voisinage foncier",
    description: "Bornage et servitude de passage contestée.",
    statut: "finalise",
    tribunalFr: "Cour d'Appel",
    tribunalAr: "محكمة الاستئناف",
    chambre: "Chambre civile",
    avocat: "Me. Salma Bennani",
    client: "Rachid Berrada",
    createdAt: "2026-05-20",
    urgence: "normale",
    progression: 100,
  },
];

export const STATUT_META: Record<DossierStatut, { fr: string; ar: string; color: string; dot: string }> = {
  en_attente: { fr: "En attente", ar: "قيد الانتظار", color: "bg-amber-400/10 text-amber-300 border-amber-400/20", dot: "bg-amber-400" },
  accepte: { fr: "Accepté", ar: "مقبول", color: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20", dot: "bg-emerald-400" },
  refuse: { fr: "Refusé", ar: "مرفوض", color: "bg-rose-400/10 text-rose-300 border-rose-400/20", dot: "bg-rose-400" },
  en_cours: { fr: "En cours", ar: "قيد المعالجة", color: "bg-sky-400/10 text-sky-300 border-sky-400/20", dot: "bg-sky-400" },
  finalise: { fr: "Finalisé", ar: "مكتمل", color: "bg-violet-400/10 text-violet-300 border-violet-400/20", dot: "bg-violet-400" },
};

export const TIMELINE_STEPS = [
  { key: "en_attente", fr: "Soumise", ar: "تم الإرسال" },
  { key: "accepte", fr: "Acceptée", ar: "تم القبول" },
  { key: "en_cours", fr: "En traitement", ar: "قيد المعالجة" },
  { key: "finalise", fr: "Finalisée", ar: "انتهى الملف" },
] as const;
