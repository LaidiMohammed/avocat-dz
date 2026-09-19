"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "fr" | "ar";

const dict = {
  fr: {
    nav_features: "Services",
    nav_process: "Procédure",
    nav_dashboard: "Espaces",
    nav_verify: "Vérifier un dossier",
    cta_start: "Déposer un dossier",
    cta_avocat: "Espace avocat",
    hero_badge: "Cabinet digital • Mohakma connectée",
    hero_title_a: "Votre affaire,",
    hero_title_b: "suivie comme un vol.",
    hero_sub:
      "Déposez votre dossier en 3 minutes, suivez chaque étape en temps réel, recevez votre fiche tribunal avec QR vérifiable. L'IA du cabinet vous guide avant même le premier rendez-vous.",
    hero_cta1: "Créer ma demande",
    hero_cta2: "Voir une fiche démo",
    stats_dossiers: "Dossiers suivis",
    stats_tribunaux: "Tribunaux couverts",
    stats_delai: "Délai moyen d'acceptation",
    stats_sat: "Clients satisfaits",
    services_title: "Tout le cabinet, dans une seule interface",
    services_sub: "Du dépôt au QR d'audience — chaque étape est pensée pour rassurer le client et faire gagner du temps à l'avocat.",
    process_title: "De la demande au QR en 4 étapes",
    chatbot_title: "Assistant juridique du cabinet",
    chatbot_sub: "Il vérifie vos documents, explique la procédure et prépare votre demande.",
    footer_tag: "Justice lisible. Procédure traçable.",
  },
  ar: {
    nav_features: "الخدمات",
    nav_process: "المسطرة",
    nav_dashboard: "الفضاءات",
    nav_verify: "التحقق من ملف",
    cta_start: "إيداع ملف",
    cta_avocat: "فضاء المحامي",
    hero_badge: "مكتب رقمي • محكمة متصلة",
    hero_title_a: "قضيتك،",
    hero_title_b: "متابعة لحظة بلحظة.",
    hero_sub:
      "أودع ملفك في ٣ دقائق، وتتبع كل مرحلة مباشرة، واستلم بطاقة المحكمة مع رمز QR قابل للتحقق. ذكاء المكتب الاصطناعي يرشدك حتى قبل أول موعد.",
    hero_cta1: "أنشئ طلبك",
    hero_cta2: "شاهد بطاقة تجريبية",
    stats_dossiers: "ملف مُتابع",
    stats_tribunaux: "محاكم مشمولة",
    stats_delai: "متوسط مدة القبول",
    stats_sat: "عملاء راضون",
    services_title: "المكتب كله في واجهة واحدة",
    services_sub: "من الإيداع إلى رمز QR الخاص بالجلسة — كل خطوة مصممة لطمأنة العميل وتوفير وقت المحامي.",
    process_title: "من الطلب إلى QR في ٤ خطوات",
    chatbot_title: "المساعد القانوني للمكتب",
    chatbot_sub: "يتحقق من وثائقك، ويشرح المسطرة، ويُجهز طلبك.",
    footer_tag: "عدالة واضحة. مسطرة قابلة للتتبع.",
  },
} as const;

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof dict)[Lang];
  rtl: boolean;
}

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");
  return (
    <Ctx.Provider value={{ lang, setLang, t: dict[lang], rtl: lang === "ar" }}>
      <div dir={lang === "ar" ? "rtl" : "ltr"}>{children}</div>
    </Ctx.Provider>
  );
}

export function useLang() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLang outside provider");
  return v;
}
