"use client";

import { useLang } from "@/lib/lang";
import { lockAvocat } from "@/lib/secret";
import { useRouter } from "next/navigation";
import { useDossiers } from "@/lib/store";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Building2, CalendarDays, FolderKanban, Home, Languages, Lock, PlusCircle, QrCode, Scale, Search, CheckCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

export function DashShell({ role, children }: { role: "client" | "avocat"; children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { lang, setLang } = useLang();
  const { notifications, unreadCount, markAllRead, dossiers } = useDossiers();
  const [showNotifs, setShowNotifs] = useState(false);

  const nextAudience = dossiers.find((d) => d.dateAudience && d.statut !== "refuse" && d.statut !== "finalise");

  const links =
    role === "client"
      ? [
        { href: "/client", icon: Home, label: "Tableau de bord" },
        { href: "/client/nouvelle-demande", icon: PlusCircle, label: "Nouvelle demande" },
        { href: "/verify/ADV-89F2", icon: QrCode, label: "Vérifier un QR" },
      ]
      : [
        { href: "/avocat", icon: FolderKanban, label: "Demandes" },
        { href: "/avocat/bureau", icon: Building2, label: "Bureau & équipe" },
        { href: "/client", icon: Home, label: "Vue client" },
        { href: "/", icon: Scale, label: "Site public" },
      ];

  return (
    <div className="min-h-screen bg-[#070b14]">
      <div className="grid-pattern pointer-events-none fixed inset-0" />
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#070b14]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14]"><Scale size={18} /></span>
            <span className="font-display text-[16px] font-bold">ADALA<span className="text-[#c9a86a]">.</span></span>
          </Link>
          <span className={cn("rounded-full border px-3 py-1 text-[12px] font-bold", role === "client" ? "border-sky-400/30 bg-sky-400/10 text-sky-300" : "border-[#c9a86a]/30 bg-[#c9a86a]/10 text-[#e8cf9a]")}>
            {role === "client" ? "Espace Client" : "Espace Avocat"}
          </span>
          <div className="relative ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/50 md:flex">
              <Search size={14} /> Rechercher un dossier…
            </div>
            <button onClick={() => setShowNotifs(!showNotifs)} className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10">
              <Bell size={17} />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[11px] font-bold">{unreadCount}</span>
              )}
            </button>
            <button onClick={() => setLang(lang === "fr" ? "ar" : "fr")} className="flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 text-[13px] font-semibold hover:bg-white/10">
              <Languages size={14} /> {lang === "fr" ? "AR" : "FR"}
            </button>

            <AnimatePresence>
              {showNotifs && (
                <motion.div initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }} className="absolute right-0 top-12 z-50 w-[340px] overflow-hidden rounded-3xl border border-white/10 bg-[#0b1220] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 p-4">
                    <p className="font-bold">Notifications liées aux dossiers</p>
                    <button onClick={markAllRead} className="flex items-center gap-1 text-[12px] text-[#e8cf9a] hover:underline"><CheckCheck size={14} /> Tout lire</button>
                  </div>
                  <div className="max-h-[320px] space-y-2 overflow-y-auto p-3">
                    {notifications.map((n) => (
                      <Link key={n.id} href={`/client/dossiers/${n.dossierId}`} onClick={() => setShowNotifs(false)} className={cn("block rounded-2xl border p-3 text-[13px] transition hover:border-[#c9a86a]/40", n.read ? "border-white/8 bg-white/[0.02] text-white/55" : "border-[#c9a86a]/25 bg-[#c9a86a]/8")}>
                        <p className="font-bold">{n.title}</p>
                        <p className="mt-0.5 text-white/60">{n.body}</p>
                        <p className="mt-1 text-[11px] text-white/35">{new Date(n.at).toLocaleString("fr-FR")} → {n.dossierId} ↗</p>
                      </Link>
                    ))}
                    {notifications.length === 0 && <p className="p-4 text-center text-sm text-white/40">Aucune notification.</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[230px_1fr]">
        <aside className="h-fit rounded-3xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-xl lg:sticky lg:top-20">
          <nav className="grid gap-1">
            {links.map((l) => (
              <Link key={l.href + l.label} href={l.href} className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition", path === l.href ? "bg-[#c9a86a] text-[#070b14]" : "text-white/65 hover:bg-white/8 hover:text-white")}>
                <l.icon size={17} /> {l.label}
              </Link>
            ))}
          </nav>
          <Link href={nextAudience ? `/client/dossiers/${nextAudience.id}` : "/avocat"} className="mt-3 block rounded-2xl border border-[#c9a86a]/20 bg-[#c9a86a]/8 p-4 text-[13px] transition hover:border-[#c9a86a]/50">
            <p className="flex items-center gap-1.5 font-bold text-[#e8cf9a]"><CalendarDays size={14} /> Prochaine audience</p>
            <p className="mt-1 text-white/65">{nextAudience ? `${new Date(nextAudience.dateAudience!).toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })} — ${nextAudience.id} ↗` : "Aucune — liée auto au statut"}</p>
          </Link>
          {role === "avocat" && (
            <button onClick={() => { lockAvocat(); router.push("/"); }} className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-2xl border border-white/10 p-3 text-[13px] font-semibold text-white/50 transition hover:border-rose-400/40 hover:text-rose-300">
              <Lock size={14} /> Verrouiller l'espace
            </button>
          )}
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
