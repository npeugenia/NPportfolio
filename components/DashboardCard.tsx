"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FeatureCarousel } from "@/components/ui/feature-carousel";
import FeaturedCrmDemoSection from "@/components/FeaturedCrmDemoSection";
import ToolsLogoCarousel from "@/components/ToolsLogoCarousel";
import N8nWorkflowDemo from "@/components/N8nWorkflowDemo";
import { useRouter } from "next/navigation";
import PianoRepertoire from "@/components/PianoRepertoire";
import MotorsportsGallery from "@/components/MotorsportsGallery";
import ChessPuzzles from "@/components/ChessPuzzles";
import RunningStravaFeed from "@/components/RunningStravaFeed";
import { HOBBIES, type HobbyId } from "@/components/hobbies-data";
import { useLocale } from "@/lib/i18n/locale-context";

type Tab = "stats" | "experience" | "studies" | "hobbies" | "tools";

export default function DashboardCard() {
  const { m } = useLocale();
  const [active, setActive] = useState<Tab | null>(null);
  const [hobbyTab, setHobbyTab] = useState<HobbyId>("motorsports");
  const router = useRouter();
  const chessFitsViewport = active === "hobbies" && hobbyTab === "chess";

  const LABELS = m.dashboard.labels;

  return (
    <div className="w-full h-full bg-white rounded-xl overflow-hidden">
      <AnimatePresence mode="wait">
        {!active ? (
          <motion.div
            key="carousel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            <FeatureCarousel
              onSelect={(id) => {
                if (id === "stats") {
                  router.push("/sales-stats");
                  return;
                }
                setActive(id as Tab);
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full flex flex-col px-10 py-8 md:px-14 md:py-10 bg-white"
          >
            <div className={`shrink-0 ${chessFitsViewport ? "mb-3" : "mb-6"}`}>
              <button
                onClick={() => setActive(null)}
                className="text-blue-500 hover:text-blue-600 transition-colors text-[13px] font-medium cursor-pointer flex items-center gap-1 mb-3"
              >
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" className="mt-px">
                  <path d="M6 1L1 6L6 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {m.dashboard.back}
              </button>
              <h2 className="text-[28px] md:text-[34px] font-bold tracking-tight text-zinc-900 leading-tight">
                {LABELS[active].title}
              </h2>
              <p className="text-zinc-400 text-[13px] mt-0.5 font-normal">
                {LABELS[active].subtitle}
              </p>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
              {active === "stats" && <FeaturedCrmDemoSection />}

              {active === "experience" && (
                <div className="flex flex-col gap-6">
                  <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                    <p className="text-[11px] text-zinc-400 uppercase tracking-widest font-semibold mb-3">
                      {m.dashboard.qualificationTitle}
                    </p>
                    <div className="flex flex-col gap-2">
                      {m.dashboard.qualification.map((line, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <span className="text-zinc-300 mt-[1px] shrink-0 text-[10px]">▸</span>
                          <span className="text-zinc-500 text-[11px] leading-relaxed">{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {m.experience.jobs.map((e, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="flex flex-col items-center mt-1.5 shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-400 shrink-0" />
                        {i < m.experience.jobs.length - 1 && <div className="w-px flex-1 bg-zinc-200 mt-1" />}
                      </div>
                      <div className="min-w-0">
                        <p className="text-zinc-400 text-[11px] tracking-wide uppercase">{e.period}</p>
                        <p className="text-zinc-900 font-semibold text-sm mt-0.5">{e.role}</p>
                        <p className="text-zinc-500 text-xs">{e.company}</p>
                        <ul className="mt-2 flex flex-col gap-1.5">
                          {e.bullets.map((b, j) => (
                            <li key={j} className="text-zinc-500 text-[11px] leading-relaxed flex gap-2">
                              <span className="text-zinc-300 mt-[3px] shrink-0">▸</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {active === "studies" && (
                <div className="flex flex-col gap-4">
                  {m.studiesData.map((s, i) => (
                    <div key={i} className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5">
                      <p className="text-zinc-400 text-[11px] tracking-wide uppercase">{s.period}</p>
                      <p className="text-zinc-900 font-semibold text-sm mt-0.5">{s.degree}</p>
                      <p className="text-zinc-500 text-xs">{s.school}</p>
                      <div className="mt-3 flex flex-col gap-1.5">
                        <p className="text-[11px] leading-relaxed">
                          <span className="text-zinc-400 font-medium">{m.dashboard.studies.coursework}</span>{" "}
                          <span className="text-zinc-500">{s.coursework}</span>
                        </p>
                        <p className="text-[11px] leading-relaxed">
                          <span className="text-zinc-400 font-medium">{m.dashboard.studies.tools}</span>{" "}
                          <span className="text-zinc-500">{s.tools}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {active === "hobbies" && (
                <div className="flex flex-col gap-5">
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {HOBBIES.map((h) => {
                      const Icon = h.Icon;
                      const isActive = hobbyTab === h.id;
                      const sub =
                        h.subKey != null
                          ? m.hobby[h.subKey]
                          : undefined;
                      return (
                        <button
                          key={h.id}
                          onClick={() => setHobbyTab(h.id)}
                          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all shrink-0 cursor-pointer ${
                            isActive
                              ? "bg-zinc-900 text-white shadow-sm"
                              : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-700"
                          }`}
                        >
                          <Icon className="w-4 h-4" style={{ color: isActive ? "#fff" : h.color }} />
                          <span>{m.hobby[h.id]}</span>
                          {sub && (
                            <span className={`text-[10px] ${isActive ? "text-zinc-400" : "text-zinc-400"}`}>
                              {sub}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={hobbyTab}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="min-h-[180px]"
                    >
                      {hobbyTab === "piano" ? (
                        <PianoRepertoire />
                      ) : hobbyTab === "motorsports" ? (
                        <MotorsportsGallery />
                      ) : hobbyTab === "chess" ? (
                        <ChessPuzzles />
                      ) : hobbyTab === "running" ? (
                        <RunningStravaFeed />
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                          {(() => {
                            const h = HOBBIES.find((x) => x.id === hobbyTab);
                            if (!h) return null;
                            const Icon = h.Icon;
                            const sub =
                              h.subKey != null
                                ? m.hobby[h.subKey]
                                : undefined;
                            return (
                              <>
                                <Icon className="w-10 h-10" style={{ color: h.color }} />
                                <span className="text-zinc-700 text-lg font-semibold">{m.hobby[h.id]}</span>
                                {sub && (
                                  <span className="text-zinc-400 text-xs">{sub}</span>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {active === "tools" && (
                <div className="flex w-full flex-1 flex-col items-center gap-6 px-2 py-4">
                  <ToolsLogoCarousel variant="full" className="max-w-5xl" />
                  <div className="w-full mt-2">
                    <h3 className="text-sm font-semibold text-zinc-700 mb-1 tracking-tight">
                      {m.dashboard.tools.pipelineTitle}
                    </h3>
                    <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
                      {m.dashboard.tools.pipelineDesc}
                    </p>
                    <N8nWorkflowDemo />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
