"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import VaporizeTextCycle, { Tag } from "@/components/VaporizeTextCycle";
import { ContainerScroll } from "@/components/ui/container-scroll";
import { ScrollLinked } from "@/components/ui/scroll-linked";
import DashboardCard from "@/components/DashboardCard";
import LiquidCrystalBackground from "@/components/ui/liquid-crystal-background";
import LanguageToggle from "@/components/LanguageToggle";
import { useLocale } from "@/lib/i18n/locale-context";

const CONTACT_EMAIL = "naelpalluau17@gmail.com";

type Phase = "intro" | "portfolio";

export default function Home() {
  const { m, locale } = useLocale();
  const [textDone, setTextDone] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [phase, setPhase] = useState<Phase>("intro");

  const handleVaporizeComplete = () => {
    setTextDone(true);
    setTimeout(() => setShowButton(true), 100);
  };

  return (
    <>
      <div className="fixed right-4 top-4 z-[200]">
        <LanguageToggle />
      </div>

      <div className={`bg-white ${phase === "intro" ? "h-screen w-screen overflow-hidden" : ""}`}>
        <AnimatePresence mode="wait">
          {phase === "intro" ? (
            <motion.main
              key="intro"
              className="flex h-screen w-screen flex-col items-center justify-center gap-8 bg-white px-6"
              exit={{
                scale: 5,
                opacity: 0,
                transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] },
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: textDone ? "0px" : "200px",
                  overflow: "hidden",
                  transition: "height 0.4s ease-out",
                }}
              >
                <VaporizeTextCycle
                  key={locale}
                  texts={[m.intro.welcome]}
                  font={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "60px",
                    fontWeight: 600,
                  }}
                  color="rgb(20, 20, 20)"
                  spread={5}
                  density={5}
                  animation={{
                    vaporizeDuration: 2,
                    fadeInDuration: 1,
                    waitDuration: 0.5,
                  }}
                  direction="left-to-right"
                  alignment="center"
                  tag={Tag.H1}
                  loop={false}
                  onVaporizeComplete={handleVaporizeComplete}
                />
              </div>

              <motion.button
                type="button"
                initial={false}
                animate={{
                  opacity: showButton ? 1 : 0,
                  y: showButton ? 0 : 14,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: showButton ? "auto" : "none" }}
                onClick={() => setPhase("portfolio")}
                className={[
                  "group relative isolate inline-flex min-h-11 items-center justify-center rounded-full",
                  "border border-zinc-200 bg-white px-10 py-2.5 text-sm font-semibold text-zinc-900",
                  "shadow-sm outline-none ring-offset-2 ring-offset-white",
                  "transition-[border-color,box-shadow,background-color,transform] duration-200",
                  "hover:border-zinc-300 hover:bg-zinc-50 hover:shadow-md",
                  "focus-visible:ring-2 focus-visible:ring-zinc-400",
                  "active:scale-[0.98]",
                ].join(" ")}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-zinc-100/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative">{m.intro.cta}</span>
              </motion.button>
            </motion.main>
          ) : (
            <motion.div
              key="portfolio"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative min-h-screen"
            >
              <div className="pointer-events-none absolute inset-0 z-0">
                <LiquidCrystalBackground speed={0.45} />
              </div>

              <div className="relative z-10">
                <ScrollLinked />

                <ContainerScroll
                  titleComponent={
                    <div className="mb-4 text-center">
                      <p className="mb-3 text-sm uppercase tracking-widest text-zinc-400">
                        — Nael Palluau
                      </p>
                      <h1 className="text-5xl font-bold leading-tight text-zinc-900 md:text-7xl">
                        {m.hero.roleLine}{" "}
                        <span className="bg-gradient-to-r from-zinc-500 to-zinc-300 bg-clip-text text-transparent">
                          {m.hero.roleGradient}
                        </span>
                      </h1>
                      <p className="mt-4 text-base text-zinc-400">{m.hero.scrollHint}</p>
                    </div>
                  }
                >
                  <div className="flex h-full w-full flex-col justify-between rounded-xl bg-white px-10 py-8 md:px-14 md:py-10">
                    <h2 className="text-4xl font-bold leading-tight tracking-tight text-zinc-900 md:text-5xl">
                      {m.who.titleWho}{" "}
                      <span className="bg-gradient-to-r from-zinc-500 to-zinc-300 bg-clip-text text-transparent">
                        {m.who.titleAm}
                      </span>
                    </h2>

                    <div className="flex flex-col gap-5">
                      <p className="text-base font-light leading-relaxed text-zinc-600 md:text-lg">
                        {m.who.p1a}{" "}
                        <span className="font-normal text-zinc-900">{m.who.p1bold}</span> {m.who.p1b}
                      </p>
                      <p className="text-base font-light leading-relaxed text-zinc-500 md:text-lg">
                        {m.who.p2a}
                        <span className="font-normal text-zinc-700">{m.who.fw1}</span> {m.who.p2and}{" "}
                        <span className="font-normal text-zinc-700">{m.who.fw2}</span>
                        {m.who.p2end}
                      </p>
                      <p className="text-base font-light leading-relaxed text-zinc-400 md:text-lg">
                        {m.who.p3a}{" "}
                        <span className="text-zinc-500">{m.who.p3tools}</span>
                      </p>
                    </div>

                    <p className="text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
                      {m.who.closingA}{" "}
                      <span className="bg-gradient-to-r from-zinc-500 to-zinc-300 bg-clip-text text-transparent">
                        {m.who.closingGradient}
                      </span>
                    </p>
                  </div>
                </ContainerScroll>

                <div className="-mt-72 md:-mt-96">
                  <ContainerScroll
                    cardHeightClassName="h-[min(42rem,calc(100svh-5rem))] md:h-[min(54rem,calc(100svh-4rem))]"
                    titleComponent={
                      <div className="mb-4 text-center">
                        <p className="mb-3 text-sm uppercase tracking-widest text-zinc-400">
                          {m.work.kicker}
                        </p>
                        <h1 className="text-5xl font-bold leading-tight text-zinc-900 md:text-7xl">
                          <span className="bg-gradient-to-r from-zinc-500 to-zinc-300 bg-clip-text text-transparent">
                            {m.work.title}
                          </span>
                        </h1>
                        <p className="mt-4 w-full text-center text-base text-zinc-400">
                          {m.work.scrollHint}
                        </p>
                      </div>
                    }
                  >
                    <DashboardCard />
                  </ContainerScroll>
                </div>

                <section className="relative mx-auto -mt-48 max-w-3xl px-6 py-16 md:-mt-64 md:py-20">
                  <div className="mb-12 text-center">
                    <p className="mb-3 text-sm uppercase tracking-widest text-zinc-400">
                      {m.contact.kicker}
                    </p>
                    <h2 className="text-4xl font-bold leading-tight tracking-tight text-zinc-900 md:text-5xl">
                      {m.contact.title}{" "}
                      <span className="chrome-text">{m.contact.titleGradient}</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-zinc-400">
                      {m.contact.subtitle}
                    </p>
                  </div>

                  <form
                    action={`https://formsubmit.co/${CONTACT_EMAIL}`}
                    method="POST"
                    className="flex flex-col gap-4"
                  >
                    <input type="hidden" name="_subject" value={m.contact.subjectMail} />
                    <input type="hidden" name="_captcha" value="true" />
                    <input type="hidden" name="_next" value="https://naelpalluau.com" />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <input
                        type="text"
                        name="name"
                        placeholder={m.contact.name}
                        required
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-300"
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder={m.contact.email}
                        required
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-300"
                      />
                    </div>
                    <input
                      type="text"
                      name="subject"
                      placeholder={m.contact.subject}
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-300"
                    />
                    <textarea
                      name="message"
                      placeholder={m.contact.message}
                      rows={5}
                      required
                      className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-300"
                    />
                    <button
                      type="submit"
                      className="mt-2 cursor-pointer self-center rounded-full bg-zinc-900 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
                    >
                      {m.contact.submit}
                    </button>
                  </form>

                  <div className="mt-12 flex items-center justify-center gap-6">
                    <a
                      href="https://www.linkedin.com/in/nael-palluau/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-zinc-400 transition-colors hover:text-zinc-900"
                    >
                      LinkedIn
                    </a>
                    <span className="text-zinc-200">·</span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-sm text-zinc-400 transition-colors hover:text-zinc-900"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
