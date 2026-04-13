import type { IconType } from "react-icons";
import {
  SiN8N,
  SiMake,
  SiZapier,
  SiOpenai,
  SiAnthropic,
  SiPerplexity,
  SiSalesforce,
  SiHubspot,
  SiPython,
  SiNotion,
  SiAirtable,
} from "react-icons/si";
import { TbBrandLinkedin } from "react-icons/tb";

export type ToolLogo = { name: string; Icon: IconType; /** Couleur de marque (hex) */ color: string };

/** Icônes embarquées + couleurs officielles / guidelines marques (Simple Icons & brand kits). */
export const TOOL_LOGOS: ToolLogo[] = [
  { name: "n8n", Icon: SiN8N, color: "#EA4B71" },
  { name: "Make", Icon: SiMake, color: "#6F00FF" },
  { name: "Zapier", Icon: SiZapier, color: "#FF4A00" },
  { name: "ChatGPT", Icon: SiOpenai, color: "#10A37F" },
  { name: "Claude", Icon: SiAnthropic, color: "#D97757" },
  { name: "Perplexity", Icon: SiPerplexity, color: "#22B8CF" },
  { name: "Salesforce", Icon: SiSalesforce, color: "#00A1E0" },
  { name: "HubSpot", Icon: SiHubspot, color: "#FF7A59" },
  { name: "Sales Navigator", Icon: TbBrandLinkedin, color: "#0A66C2" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Notion", Icon: SiNotion, color: "#FFFFFF" },
  { name: "Airtable", Icon: SiAirtable, color: "#FCB400" },
];
