"use client";

import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/primitives";
import { isAvocatUnlocked, tryUnlockAvocat } from "@/lib/secret";
import { motion } from "framer-motion";
import { Scale } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function LoginPage() {
  const [role, setRole] = useState<"client" | "avocat">("client");
  const [showAvocat, setShowAvocat] = useState(false);
  const [gatePw, setGatePw] = useState("");

  useEffect(() => {
    setShowAvocat(isAvocatUnlocked());
  }, []);

  const unlock = () => {
    if (tryUnlockAvocat(gatePw.trim())) {
      setShowAvocat(true);
      setRole("avocat");
      toast.success("Espace avocat déverrouillé");
    } else {
      toast.error("Mot de passe incorrect");
    }
  };

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Connexion simulée (Supabase à brancher)", { description: "Redirection vers l'espace " + role });
    window.location.href = role === "client" ? "/client" : "/avocat";
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#070b14] px-4">
      <div className="grid-pattern pointer-events-none fixed inset-0" />
      <motion.form onSubmit={login} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#e8cf9a] to-[#a98548] text-[#070b14]"><Scale size={22} /></span>
        <h1 className="font-display mt-4 text-3xl font-black">Connexion sécurisée</h1>
        <p className="mt-1 text-sm text-white/55">Supabase Auth • Email + Google OAuth (à configurer dans .env).</p>
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-sm font-bold">
          <button type="button" onClick={() => setRole("client")} className={`rounded-full py-2 capitalize transition ${role === "client" ? "bg-[#c9a86a] text-[#070b14]" : "text-white/60"}`}>client</button>
          {showAvocat ? (
            <button type="button" onClick={() => setRole("avocat")} className={`rounded-full py-2 capitalize transition ${role === "avocat" ? "bg-[#c9a86a] text-[#070b14]" : "text-white/60"}`}>avocat</button>
          ) : (
            <span className="grid place-items-center rounded-full py-2 text-[12px] font-semibold text-white/25">avocat 🔒</span>
          )}
        </div>
        {!showAvocat && (
          <div className="mt-3 flex gap-2">
            <input type="password" value={gatePw} onChange={(e) => setGatePw(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), unlock())} placeholder="Code privé avocat" className="h-10 flex-1 rounded-full border border-white/10 bg-white/5 px-4 text-center text-sm outline-none placeholder:text-white/30 focus:border-[#c9a86a]/60" />
            <button type="button" onClick={unlock} className="h-10 rounded-full border border-[#c9a86a]/40 px-4 text-[13px] font-bold text-[#e8cf9a] hover:bg-[#c9a86a]/10">Déverrouiller</button>
          </div>
        )}
        <div className="mt-5 space-y-4">
          <Field label="Email"><Input type="email" required placeholder="vous@exemple.ma" /></Field>
          <Field label="Mot de passe"><Input type="password" required placeholder="••••••••" /></Field>
        </div>
        <Button className="mt-6 w-full" size="lg">Se connecter</Button>
        <button type="button" onClick={() => toast.info("Google OAuth via Supabase", { description: "Activez le provider Google dans Supabase." })} className="mt-2 w-full rounded-full border border-white/15 py-3 text-sm font-semibold hover:bg-white/10">Continuer avec Google</button>
        <p className="mt-4 text-center text-[13px] text-white/45">Un dossier à suivre ? <Link href="/suivi" className="text-[#e8cf9a] underline">Suivi par ID</Link></p>
      </motion.form>
    </main>
  );
}
