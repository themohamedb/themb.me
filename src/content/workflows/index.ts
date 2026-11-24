import type { WorkflowCard, ToolCard, WorkCard } from "@/types/content";

export const howIWork: WorkCard[] = [
  {
    title: "Product Design",
    description: "Turning rough ideas into clear user flows, interfaces, and product direction.",
  },
  {
    title: "UI/UX",
    description: "Designing mobile and web experiences that feel simple, useful, and human.",
  },
  {
    title: "AI-Assisted Production",
    description: "Using modern coding and research tools to move faster without losing taste or control.",
  },
  {
    title: "Workflow Systems",
    description: "Creating systems with Notion, Figma, Canva, Claude, Codex, Cursor, Perplexity, and other tools.",
  },
  {
    title: "Build & Test",
    description: "Turning designs into working websites, apps, prototypes, and experiments.",
  },
];

export const workflowCards: WorkflowCard[] = [
  {
    title: "Idea to Product",
    description:
      "Capture rough ideas, clarify the problem, design the interface, build the first version, test, and improve.",
    tools: ["Notion", "Figma", "Claude", "Cursor", "Codex"],
  },
  {
    title: "Design to Code",
    description:
      "Start with a mobile-first Figma design, turn it into responsive components, then build clean frontend code.",
    tools: ["Figma", "Cursor", "Codex", "Tailwind", "Next.js"],
  },
  {
    title: "Research to Decision",
    description:
      "Use research to compare tools, stacks, products, markets, and user needs before building.",
    tools: ["Perplexity", "Claude", "Notion"],
  },
  {
    title: "Notes to Content",
    description: "Turn what I learn and build into notes, posts, carousels, and public documentation.",
    tools: ["Notion", "Claude", "Canva", "Figma"],
  },
  {
    title: "System Building",
    description: "Create repeatable workflows for projects, content, product decisions, and team operations.",
    tools: ["Notion", "Claude", "Figma", "Cursor"],
  },
  {
    title: "Build and Test",
    description: "Ship small versions, test the result, review what worked, and improve the next version.",
    tools: ["Cursor", "Codex", "Vercel", "InstantDB later"],
  },
];

export const toolCards: ToolCard[] = [
  { name: "Figma", description: "Interface design, systems, prototypes, and visual thinking." },
  { name: "Notion", description: "Notes, planning, project systems, workflows, and documentation." },
  { name: "Cursor", description: "Building websites, apps, and prototypes with AI-assisted coding." },
  { name: "Codex", description: "Code generation, debugging, automation, and technical execution." },
  { name: "Claude", description: "Planning, writing, product thinking, and system design." },
  { name: "Perplexity", description: "Research, references, market checks, and learning." },
  { name: "Canva", description: "Fast visual production, posters, carousels, and campaign assets." },
  { name: "InstantDB", description: "Future dynamic data layer for selected website features." },
];
