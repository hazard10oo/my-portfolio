export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  codeUrl: string;
  demoUrl: string;
  image?: string;
  isPlaceholder?: boolean;
};

export const projects: Project[] = [
  {
    id: 2,
    title: "Nexa",
    description:
      "A business management dashboard for projects, tasks and clients. It has live stats, global search, deadline notifications, and clients loaded from a public REST API.",

    tags: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],

    codeUrl: "https://github.com/hazard10oo/nexa.git",

    demoUrl: "https://nexa-nu-wheat.vercel.app/",
    image: `${import.meta.env.BASE_URL}nexa.png`,
  },
  {
    id: 1,
    title: "Movie Explorer",
    description:
      "A movie browsing app built with the TMDB API. It has a hero of trending titles, genre filters, search, and a watchlist.",

    tags: ["React", "JavaScript", "REST APIs"],

    codeUrl: "https://github.com/hazard10oo/movie-explorer.git",

    demoUrl: "https://movie-explorer-hazard11.vercel.app/",
    image: `${import.meta.env.BASE_URL}movie-explorer.png`,
  },
];
