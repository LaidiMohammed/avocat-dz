"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

/**
 * Fond vidéo cinématique "balance de justice" (fichier local /hero-justice.mp4).
 * - autoplay muted loop, overlay dégradés encre/or pour lisibilité
 * - bouton pause/play discret
 * - fallback poster si la vidéo échoue
 */
export function VideoHero() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [failed, setFailed] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {!failed ? (
        <motion.video
          ref={ref}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
          className="h-full w-full object-cover"
          src="/hero-justice.mp4"
          poster="/hero-justice.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setFailed(true)}
        />
      ) : (
        // Fallback cinématique : poster + zoom lent (effet Ken Burns)
        <motion.img
          src="/hero-justice.jpg"
          alt="Balance de justice"
          className="h-full w-full object-cover"
          initial={{ scale: 1 }}
          animate={{ scale: 1.12 }}
          transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        />
      )}

      {/* Voiles cinématiques : lisibilité + teinte cabinet */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/80 via-[#070b14]/55 to-[#070b14]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070b14]/85 via-[#070b14]/35 to-transparent" />
      <div className="absolute inset-0 bg-[#0b1220]/20 mix-blend-multiply" />
      <motion.div
        aria-hidden
        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#c9a86a]/10 to-transparent"
        animate={{ x: ["-100%", "400%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />

      {/* Contrôle lecture */}
      <div className="pointer-events-auto absolute bottom-6 left-4 sm:left-8">
        <button
          onClick={toggle}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-2 text-[12px] font-semibold text-white/75 backdrop-blur-md transition hover:border-[#c9a86a]/50 hover:text-white"
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? "Pause fond" : "Lecture fond"}
        </button>
      </div>

      <AnimatePresence>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-6 right-4 hidden text-[11px] uppercase tracking-[0.25em] text-white/35 sm:right-8 md:block"
        >
          المحكمة • La justice en mouvement
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
