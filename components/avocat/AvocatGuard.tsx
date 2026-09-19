"use client";

import { isAvocatUnlocked } from "@/lib/secret";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

export function AvocatGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ok, setOk] = useState<boolean | null>(null);

  useEffect(() => {
    const allowed = isAvocatUnlocked();
    setOk(allowed);
    if (!allowed) router.replace("/");
  }, [router]);

  if (ok === null) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#070b14]">
        <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="grid h-12 w-12 place-items-center rounded-full border border-white/10">
          <Lock size={18} className="text-[#c9a86a]" />
        </motion.span>
      </main>
    );
  }
  if (!ok) return null;
  return <>{children}</>;
}
