export type ResourceItem = {
  title: string;
  description: string;
};

export type ResourceSection = {
  title: string;
  items: ResourceItem[];
};

export const resourceSections: ResourceSection[] = [
  {
    title: "Useful tools",
    items: [
      { title: "Figma", description: "Interface design and prototyping." },
      { title: "Notion", description: "Notes, planning, and project systems." },
      { title: "Cursor", description: "AI-assisted coding and prototyping." },
    ],
  },
  {
    title: "Experiments",
    items: [
      {
        title: "AppliedLab.so",
        description: "Practical systems and local solutions, still being tested.",
      },
    ],
  },
  {
    title: "Reading list",
    items: [
      {
        title: "Notes on design thinking",
        description: "Ongoing reading on how design clarifies problems.",
      },
    ],
  },
  {
    title: "Product references",
    items: [
      {
        title: "Interfaces I study",
        description: "Products with clear, calm, well-structured UX.",
      },
    ],
  },
  {
    title: "Workflow references",
    items: [
      {
        title: "Idea-to-product systems",
        description: "How small teams move from idea to shipped product.",
      },
    ],
  },
  {
    title: "Design references",
    items: [
      {
        title: "Typography and spacing",
        description: "References for type scale, spacing, and layout rhythm.",
      },
    ],
  },
];
