"use client";

import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/primitives";
import { TRIBUNAUX, type Litige } from "@/lib/data";
import { generateDossierId } from "@/lib/qr";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CloudUpload, FileText, Scale } from "lucide-react";
import { useState } from "react";

const TYPES: Litige[] = ["Civil", "Pénal", "Commercial", "Familial", "Administratif", "Travail"];

export function MultiStepDemande() {
  const [step, setStep] = useState(0);
  const [type, setType] = useState<Litige>("Civil");
  const [desc, setDesc] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [doneId, setDoneId] = useState<string | null>(null);

  const onDrop = (list: FileList | null) => {
    if (!list) return;
    setFiles((f) => [...f, ...Array.from(list)].slice(0, 6));
  };

  const submit = () => setDoneId(generateDossierId());

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-6 py-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div animate={{ width: i <= step ? "100%" : "0%" }} className="h-full bg-gradient-to-r from-[#e8cf9a] to-[#c9a86a]" />
          </div>
        ))}
      </div>

      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {doneId ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-300"><Check size={28} /></span>
              <h3 className="font-display mt-4 text-3xl font-bold">Demande envoyée</h3>
              <p className="mx-auto mt-2 max-w-md text-white/60">Votre dossier <strong className="text-[#e8cf9a]">{doneId}</strong> est en attente de validation. Vous serez notifié par email et push à chaque changement.</p>
              <div className="mt-6 flex justify-center gap-2">
                <Button onClick={() => { setDoneId(null); setStep(0); }}>Nouvelle demande</Button>
                <Button variant="outline" onClick={() => (window.location.href = "/client")}>Suivre mon dossier</Button>
              </div>
            </motion.div>
          ) : step === 0 ? (
            <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h3 className="font-display text-2xl font-bold">Quel est votre type de litige ?</h3>
              <p className="mt-1 text-sm text-white/55">Étape 1/4 — cela détermine le tribunal compétent (المحكمة).</p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {TYPES.map((t) => (
                  <button key={t} onClick={() => setType(t)} className={`rounded-2xl border p-4 text-left transition ${type === t ? "border-[#c9a86a] bg-[#c9a86a]/10 shadow-lg" : "border-white/10 bg-white/5 hover:border-white/25"}`}>
                    <Scale size={18} className={type === t ? "text-[#e8cf9a]" : "text-white/40"} />
                    <p className="mt-2 font-semibold">{t}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : step === 1 ? (
            <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h3 className="font-display text-2xl font-bold">Décrivez votre situation</h3>
              <p className="mt-1 text-sm text-white/55">Étape 2/4 — soyez précis : dates, montants, personnes impliquées.</p>
              <div className="mt-5 space-y-4">
                <Field label="Titre du dossier"><Input placeholder="Ex : Rupture de contrat fournisseur" /></Field>
                <Field label="Description détaillée"><Textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Expliquez les faits dans l'ordre chronologique…" /></Field>
              </div>
            </motion.div>
          ) : step === 2 ? (
            <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h3 className="font-display text-2xl font-bold">Joignez vos documents</h3>
              <p className="mt-1 text-sm text-white/55">Étape 3/4 — PDF, JPG, PNG • chiffrés & prévisualisés.</p>
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); onDrop(e.dataTransfer.files); }}
                className="mt-5 grid cursor-pointer place-items-center rounded-3xl border-2 border-dashed border-[#c9a86a]/30 bg-[#c9a86a]/5 px-6 py-10 text-center transition hover:border-[#c9a86a]/60"
                onClick={() => document.getElementById("filepick")?.click()}
              >
                <CloudUpload className="text-[#c9a86a]" size={30} />
                <p className="mt-3 font-semibold">Glissez vos fichiers ici ou cliquez</p>
                <p className="text-[13px] text-white/50">CIN • Contrat • Preuves • Correspondances</p>
                <input id="filepick" type="file" multiple hidden onChange={(e) => onDrop(e.target.files)} accept=".pdf,.jpg,.jpeg,.png" />
              </div>
              {files.length > 0 && (
                <div className="mt-4 grid gap-2">
                  {files.map((f, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm">
                      <FileText size={16} className="text-[#c9a86a]" />
                      <span className="flex-1 truncate">{f.name}</span>
                      <span className="text-white/40">{(f.size / 1024).toFixed(0)} Ko</span>
                      <button onClick={() => setFiles(files.filter((_, j) => j !== i))} className="text-white/40 hover:text-rose-300">✕</button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div key="s3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h3 className="font-display text-2xl font-bold">Récapitulatif</h3>
              <p className="mt-1 text-sm text-white/55">Étape 4/4 — vérifiez avant envoi sécurisé.</p>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm">
                <p><span className="text-white/50">Type :</span> <strong>{type}</strong></p>
                <p className="mt-1"><span className="text-white/50">Tribunal suggéré :</span> <strong>{TRIBUNAUX[0].fr}</strong> <span className="text-white/50">• {TRIBUNAUX[0].ar}</span></p>
                <p className="mt-1"><span className="text-white/50">Documents :</span> <strong>{files.length} fichier(s)</strong></p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!doneId && (
          <div className="mt-7 flex items-center justify-between">
            <button disabled={step === 0} onClick={() => setStep(step - 1)} className="flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/70 transition hover:bg-white/10 disabled:opacity-30">
              <ArrowLeft size={15} /> Retour
            </button>
            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)}>Continuer <ArrowRight size={15} /></Button>
            ) : (
              <Button onClick={submit}>Envoyer ma demande <Check size={15} /></Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
