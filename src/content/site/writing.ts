export type Post = { slug: string; title: string; date: string; draft: boolean; body: string[]; caseStudy?: string; };

export const writing: Post[] = [
  {
    "slug": "redesigning-nasiye",
    "title": "Redesigning Nasiye through user research",
    "date": "2026-10-18",
    "draft": false,
    "caseStudy": "nasiye-redesign",
    "body": [
      "I work as Product Development Manager at Nasiye. For the redesign, we started by talking to the people who use the product. We conducted user interviews both locally and with people in the Somali diaspora.",
      "Those conversations were part of our research. We used what we learned to guide the design and then moved into prototyping, so we could explore the experience through screens and flows.",
      "The examples in the Nasiye redesign case study show the home screen before and after, alongside Live TV, categories, the title page, and the kids section. They make the design work concrete and show how the screens fit together.",
      "My work connects that research and design process with product priorities and coordination with engineering. This is the part of product development I enjoy: understanding a problem, exploring it through design, and helping turn it into something people can use."
    ]
  }
];

export function getPost(slug: string) { return writing.find((p) => p.slug === slug); }
