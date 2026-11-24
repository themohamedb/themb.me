import type { L } from "@/site/i18n";
import type { IconKey } from "@/site/icons";

/**
 * SAMPLE TOOLS — keep the ones you use, delete the rest.
 * `icon` is a key from src/site/icons.ts; without one, the tile shows `mark` instead.
 * `note` is one plain line on how you actually use it.
 */

export type Tool = { name: string; icon?: IconKey; mark?: string; note: string; href: string };
export type ToolGroup = { id: string; label: L; tools: Tool[] };

export const tools: ToolGroup[] = [
  {
    id: "design",
    label: { en: "Design", so: "Naqshad", ar: "تصميم" },
    tools: [
      { name: "Figma", icon: "figma", note: "Where every screen starts, and where the team argues about it.", href: "https://figma.com" },
      { name: "Framer", icon: "framer", note: "Quick sites and prototypes that need to feel real.", href: "https://framer.com" },
      { name: "Rive", icon: "rive", note: "Small animations that ship inside the app.", href: "https://rive.app" },
    ],
  },
  {
    id: "build",
    label: { en: "Build", so: "Dhis", ar: "بناء" },
    tools: [
      { name: "Cursor", icon: "cursor", note: "My editor. Most prototypes start here now, not in Figma.", href: "https://cursor.com" },
      { name: "Claude Code", icon: "claude", note: "Pairing in the terminal. Built half of this site with it.", href: "https://claude.com/claude-code" },
      { name: "GitHub", icon: "github", note: "Everything I make lives here, even the bad ideas.", href: "https://github.com/themohamedb" },
      { name: "Vercel", icon: "vercel", note: "Push and it's live.", href: "https://vercel.com" },
      { name: "Next.js", icon: "nextjs", note: "Default for anything on the web.", href: "https://nextjs.org" },
    ],
  },
  {
    id: "ai",
    label: { en: "AI", so: "AI", ar: "ذكاء اصطناعي" },
    tools: [
      { name: "Claude", icon: "claude", note: "Thinking partner for specs, writing and code reviews.", href: "https://claude.ai" },
      { name: "ChatGPT", icon: "openai", note: "Quick questions, image ideas, translating copy.", href: "https://chatgpt.com" },
      { name: "Midjourney", icon: "midjourney", note: "Mood boards before a big visual change.", href: "https://midjourney.com" },
      { name: "v0", icon: "v0", note: "First drafts of UI when I want to see ten options fast.", href: "https://v0.dev" },
    ],
  },
  {
    id: "work",
    label: { en: "Productivity", so: "Waxqabad", ar: "إنتاجية" },
    tools: [
      { name: "Notion", icon: "notion", note: "Specs, meeting notes, and this site's drafts.", href: "https://notion.so" },
      { name: "Linear", icon: "linear", note: "What the team is building this cycle.", href: "https://linear.app" },
      { name: "Slack", mark: "S", note: "Where decisions get made, then written down in Notion.", href: "https://slack.com" },
      { name: "Raycast", icon: "raycast", note: "Launcher, clipboard history, snippets. Opened a hundred times a day.", href: "https://raycast.com" },
      { name: "Arc", icon: "arc", note: "Browser, with a space for work and one for everything else.", href: "https://arc.net" },
    ],
  },
];
