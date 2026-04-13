"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useState } from "react";
import { PlayCircle } from "lucide-react";

const crmFeatures = [
  {
    title: "Sales Pipeline Tracking",
    subtitle: "Monitor every lead from first contact to final closure with a visual pipeline.",
  },
  {
    title: "Automated Follow-ups",
    subtitle: "AI-powered reminders to send timely, personalized messages to every lead.",
  },
  {
    title: "Custom Reports",
    subtitle: "Generate tailored reports to measure results and guide decisions.",
  },
  {
    title: "Team Collaboration",
    subtitle: "Share updates, assign tasks and align efforts to close deals faster.",
  },
];

const integrations = [
  { name: "Salesforce", subtitle: "Enterprise CRM", domain: "salesforce.com" },
  { name: "HubSpot", subtitle: "Inbound & sales", domain: "hubspot.com" },
  { name: "Zoho CRM", subtitle: "Affordable CRM", domain: "zoho.com" },
  { name: "Pipedrive", subtitle: "Pipeline mgmt", domain: "pipedrive.com" },
  { name: "Freshsales", subtitle: "Freshworks CRM", domain: "freshworks.com" },
  { name: "Dynamics 365", subtitle: "Microsoft suite", domain: "dynamics.com" },
  { name: "Copper CRM", subtitle: "Google CRM", domain: "copper.com" },
  { name: "Insightly", subtitle: "Project & CRM", domain: "insightly.com" },
];

export default function SalesStatsSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="w-full h-full overflow-y-auto text-zinc-900 bg-white px-1 pb-4 space-y-4">
      {/* Header */}
      <h1 className="text-2xl font-semibold tracking-tight leading-tight pt-1">
        Empowering sales <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-300">
          with AI-driven solutions.
        </span>
      </h1>

      {/* Main grid */}
      <section className="grid grid-cols-3 gap-2">
        {/* Video/image card */}
        <Card className="col-span-2 bg-zinc-50 border-zinc-200 overflow-hidden relative group min-h-[160px]">
          <CardContent className="p-0 relative h-full">
            {isPlaying ? (
              <video
                src="https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/crm(1)(1)(1).mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <>
                <Image
                  width={500}
                  height={300}
                  src="https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/crm-featured.png"
                  alt="CRM Thumbnail"
                  className="w-full h-full object-cover rounded-lg"
                />
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <PlayCircle className="w-10 h-10 text-zinc-700 drop-shadow-lg" />
                </button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Feature cards */}
        <div className="grid grid-cols-1 gap-2">
          {crmFeatures.map((feature, i) => (
            <div
              key={i}
              className="flex flex-col border border-zinc-200 rounded-xl p-2 hover:border-zinc-300 transition-colors cursor-pointer"
            >
              <Card className="bg-zinc-100 border-0 flex-grow rounded-md h-6" />
              <div className="mt-1.5">
                <h3 className="text-xs font-medium text-zinc-800 leading-tight">{feature.title}</h3>
                <p className="text-[10px] text-zinc-400 leading-relaxed mt-0.5">{feature.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Integrations */}
      <section className="grid grid-cols-4 gap-1">
        {integrations.map((intg) => (
          <div
            key={intg.name}
            className="p-2 flex items-center gap-2 hover:bg-zinc-50 rounded-xl transition cursor-pointer"
          >
            <Image
              src={`https://logo.clearbit.com/${intg.domain}`}
              alt={intg.name}
              width={28}
              height={28}
              className="w-7 h-7 object-contain rounded-lg bg-zinc-100 p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-normal text-zinc-700 truncate">{intg.name}</div>
              <div className="text-[10px] text-zinc-400 truncate">{intg.subtitle}</div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
