export type Note = {
  slug: string;
  title: string;
  excerpt: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  href: string;
};

export type WorkCard = {
  title: string;
  description: string;
};

export type WorkflowCard = {
  title: string;
  description: string;
  tools: string[];
};

export type ToolCard = {
  name: string;
  description: string;
};
