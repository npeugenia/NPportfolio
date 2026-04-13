"use client";

import { useRouter } from "next/navigation";
import LiquidCrystalBackground from "@/components/ui/liquid-crystal-background";
import EgerieImpactDashboard from "@/components/EgerieImpactDashboard";

export default function SalesStatsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen text-zinc-900 px-6 py-10 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <LiquidCrystalBackground speed={0.45} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="text-zinc-400 hover:text-zinc-900 transition-colors text-[13px] font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none" className="mt-px">
              <path d="M6 1L1 6L6 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>
        </div>

        <section className="grid grid-cols-1 gap-4 mt-4">
          <EgerieImpactDashboard />
        </section>
      </div>
    </main>
  );
}
