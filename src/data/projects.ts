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
      "Business management dashboard for projects, tasks and clients.",

    tags: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],

    codeUrl: "https://github.com/hazard10oo/nexa.git",

    demoUrl: "https://nexa-nu-wheat.vercel.app/",
    image: `${import.meta.env.BASE_URL}nexa.png`,
  },
  {
    id: 1,
    title: "Movie Explorer",
    description:
      "Movie browsing app built on the TMDB API, with search and favorites.",

    tags: ["React", "JavaScript", "REST APIs"],

    codeUrl: "https://github.com/hazard10oo/movie-explorer.git",

    demoUrl: "https://movie-explorer-beta-five.vercel.app/",
    image: `${import.meta.env.BASE_URL}movie-explorer.png`,
  },
];
