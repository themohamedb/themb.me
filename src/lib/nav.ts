export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "about me", href: "/about" },
  { label: "what I'm building", href: "/building" },
  { label: "notes & ideas", href: "/notes" },
  { label: "workflows", href: "/workflows" },
  { label: "resources / lab", href: "/resources" },
];
