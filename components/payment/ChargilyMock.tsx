"use client";

import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { CreditCard, Receipt, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function ChargilyMock({ amount = 500 }: { amount?: number }) {
  const [open, setOpen] = useState(false);
  const [paid, setPaid] = useState(false);

  const pay = () => {
    setTimeout(() => {
      setPaid(true);
      setOpen(false);
      toast.success("Paiement simulé accepté", { description: "Interface Chargily — aucune transaction réelle (démo)." });
    }, 1200);
  };

  return (
    <div className="rounded-[28px] border border-[#c9a86a]/25 bg-gradient-to-br from-[#c9a86a]/10 to-transparent p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#c9a86a] text-[#070b14]"><CreditCard size={20} /></span>
        <div><p className="font-bold">Honoraires / Frais d'ouverture</p><p className="text-[13px] text-white/55">Via Chargily — <strong className="text-amber-300">interface démo uniquement</strong></p></div>
        <p className="font-display ml-auto text-3xl font-black">{amount} <span className="text-sm font-semibold">MAD</span></p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={() => setOpen(true)}>{paid ? "Reçu disponible" : "Payer (démo)"}</Button>
        <button className="flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/70 hover:bg-white/10"><Receipt size={15} /> Facture</button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
            <motion.div onClick={(e) => e.stopPropagation()} initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#0b1220] p-6 text-center">
              <p className="flex items-center justify-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-amber-300"><ShieldCheck size={14} /> Chargily • Sandbox UI</p>
              <p className="font-display mt-2 text-4xl font-black">{amount} MAD</p>
              <p className="mt-1 text-sm text-white/55">Aucun débit réel — maquette d'intégration.</p>
              <div className="mt-4 grid gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-left text-sm">
                <p>Carte •••• 4242</p><p className="text-white/50">Expiration 12/28 • CVC •••</p>
              </div>
              <Button onClick={pay} className="mt-4 w-full">Confirmer (simulé)</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
