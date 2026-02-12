export type Project = {
  title: string;
  desc: string;
  tech: string[];
  url: string;
  color: string;
  category: "main" | "side";
};

export const PROJECTS: Project[] = [
  {
    title: "SeedFi",
    desc: "Finance management system with smart lending, payments, and group loan features.",
    tech: ["React", "SCSS", "TypeScript", "Tailwind"],
    url: "https://theseedfi.com",
    color: "#00FF88",
    category: "main",
  },
  {
    title: "Stitchhouse",
    desc: "A fashion store for buying and selling clothes, including features for small and large scale production requests.",
    tech: ["React", "TypeScript", "Tailwind", "React Query"],
    url: "https://www.thestitchouse.com/",
    color: "#FF3366",
    category: "main",
  },
  {
    title: "Kwerty",
    desc: "A public data engine layered with AI. Leverages multiple global open datasets with a clean interactive view to improve decision making.",
    tech: ["Vue JS", "Vuex", "Vue Router", "Chart.js", "Sass"],
    url: "https://kwerty.io",
    color: "#00CCFF",
    category: "main",
  },
  {
    title: "Creatr",
    desc: "A content management app — a one-stop tool for creators, talent managers, and businesses.",
    tech: ["React", "TypeScript", "Tailwind"],
    url: "https://creatr.aeone.co/",
    color: "#FF3366",
    category: "main",
  },
  {
    title: "Rigour-OS",
    desc: "A comprehensive healthcare management system with platforms for customers and providers.",
    tech: ["Next.js", "SCSS", "TypeScript"],
    url: "https://rigourplus.com",
    color: "#00FF88",
    category: "main",
  },
  {
    title: "HRMS",
    desc: "A Human Resource management system designed to streamline HR work including employee management, leave, exit, and appraisal reviews.",
    tech: ["React", "GraphQL", "Chakra", "React Router"],
    url: "https://ghana-hrms.enyata.com/login",
    color: "#00CCFF",
    category: "main",
  },
  {
    title: "Notes App",
    desc: "A notes app for taking, saving, editing, deleting, archiving, and searching notes.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    url: "https://note.salmasali.com/",
    color: "#00FF88",
    category: "side",
  },
  {
    title: "Hangman",
    desc: "A hangman game to improve worldly knowledge — guess the right movie, TV show, country, and more.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://hangman.salmasali.com/",
    color: "#FF3366",
    category: "side",
  },
  {
    title: "Tic Tac Toe",
    desc: "Can you form a continuous line of three? Try beating yourself or the CPU in this classic game.",
    tech: ["React", "TypeScript", "Tailwind"],
    url: "https://tic-tac-toe.salmasali.com/",
    color: "#00CCFF",
    category: "side",
  },
  {
    title: "Pokemon",
    desc: "A Pokémon app to learn about Pokémon characteristics and similarities with other Pokémon.",
    tech: ["Vue JS", "Pinia"],
    url: "https://pokebook.salmasali.com/",
    color: "#00FF88",
    category: "side",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter(
  (p) => p.category === "main",
).slice(0, 2);

export const STACK = [
  "React",
  "Next.js",
  "Vue",
  "Nuxt",
  "TypeScript",
  "Tailwind",
  "SCSS",
];
