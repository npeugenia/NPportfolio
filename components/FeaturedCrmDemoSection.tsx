"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useState } from "react";
import { PlayCircle } from "lucide-react";

export default function FeaturedCrmDemoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const crmFeatures = [
    {
      title: "Sales Pipeline Tracking",
      subtitle:
        "Easily monitor every lead from first contact to final closure with a simple, visual pipeline that keeps your entire sales process clear and on track.",
    },
    {
      title: "Automated Follow-ups",
      subtitle:
        "Use AI-powered reminders to send timely, personalized messages, helping you maintain momentum with leads and ensure no opportunity is ever lost.",
    },
    {
      title: "Custom Reports",
      subtitle:
        "Quickly generate tailored, data-rich reports to measure results, uncover new opportunities, and guide your business decisions with precision and clarity.",
    },
    {
      title: "Team Collaboration",
      subtitle:
        "Share updates instantly, assign tasks efficiently, and align your entire team's efforts so you can close deals faster and deliver consistent results.",
    },
  ];

  return (
    <div className="w-full h-full bg-white text-zinc-900">
      <div className="px-10 py-8 md:px-14 md:py-10">
        <header className="text-left">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Sales Stats
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-300">
              AI-driven CRM overview.
            </span>
          </h1>
          <p className="text-zinc-500 text-sm md:text-base mt-3 max-w-2xl font-light leading-relaxed">
            A compact dashboard-style view: product demo, key features, and the CRM ecosystem.
          </p>
        </header>

        <section className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-3">
          <Card className="lg:col-span-2 bg-zinc-50 border-zinc-200 p-2 overflow-hidden relative mb-2 lg:mb-0 flex flex-col min-h-[360px]">
            <CardContent className="p-0 relative flex-grow group rounded-lg overflow-hidden">
            {isPlaying ? (
              <video
                src="https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/crm(1)(1)(1).mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <Image
                  width={500}
                  height={500}
                  src="https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/crm-featured.png"
                  alt="CRM Thumbnail"
                  className="w-full h-full object-cover"
                />

                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center border border-zinc-200">
                    <PlayCircle className="w-9 h-9 text-zinc-700 drop-shadow-lg" />
                  </div>
                </button>
              </>
            )}
          </CardContent>
        </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
          {crmFeatures.map((feature, i) => (
            <div
              key={i}
                className="flex flex-col border border-zinc-200 rounded-2xl p-3 hover:border-zinc-300 cursor-pointer transition-colors bg-zinc-50"
            >
              <Card className="bg-zinc-200 flex-grow rounded-lg p-0" />

                <div className="mt-2">
                  <h3 className="text-sm font-semibold text-zinc-800 mb-1">
                  {feature.title}
                </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed font-light">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

        <section className="mt-8">
          <p className="text-zinc-400 text-xs uppercase tracking-widest mb-3">
            Integrations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
        {[
          { name: "Salesforce", subtitle: "Enterprise CRM platform", domain: "salesforce.com" },
          { name: "HubSpot CRM", subtitle: "Inbound marketing & sales", domain: "hubspot.com" },
          { name: "Zoho CRM", subtitle: "Affordable CRM solution", domain: "zoho.com" },
          { name: "Pipedrive", subtitle: "Sales pipeline management", domain: "pipedrive.com" },
          { name: "Freshsales", subtitle: "Freshworks sales CRM", domain: "freshworks.com" },
          { name: "Microsoft Dynamics 365", subtitle: "Microsoft business suite", domain: "dynamics.com" },
          { name: "Copper CRM", subtitle: "Google Workspace CRM", domain: "copper.com" },
          { name: "Insightly", subtitle: "Project & CRM management", domain: "insightly.com" },
        ].map((integration) => (
          <div
            key={integration.name}
                className="p-3 flex items-center gap-3 hover:bg-zinc-50 rounded-2xl transition border border-transparent hover:border-zinc-200"
          >
            <Image
              src={`https://logo.clearbit.com/${integration.domain}`}
              alt={integration.name}
              width={40}
              height={40}
                  className="w-10 h-10 object-contain rounded-xl bg-zinc-100 p-1 shrink-0"
            />
                <div className="min-w-0">
                  <div className="font-normal text-zinc-700 truncate">{integration.name}</div>
                  <div className="text-xs text-zinc-400 truncate">{integration.subtitle}</div>
            </div>
          </div>
        ))}
          </div>
        </section>

        <footer className="text-center mt-8">
          <div className="text-zinc-400 text-sm">Browse your fit</div>
        </footer>
      </div>
    </div>
  );
}
