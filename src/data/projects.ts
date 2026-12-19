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
    id: 1,
    title: "Movie Explorer",
    description:
      "A movie browsing app built with the TMDB API. It has a hero of trending titles, genre filters, search, and a watchlist.",
    // TODO: confirm the real tags used in the project
    tags: ["React", "JavaScript", "REST APIs"],
    // TODO: add the real GitHub repository URL
    codeUrl: "https://github.com/hazard10oo/movie-explorer.git",
    // TODO: add the real live demo URL
    demoUrl: "https://movie-explorer-hazard11.vercel.app/",
    image: "/movie-explorer.png",
  },
  {
    id: 2,
    title: "Project Two — Your title here",
    description:
      "Placeholder. A great spot for an app that fetches data from an API and shows it in a clean interface.",
    tags: ["React", "JavaScript", "CSS"],
    codeUrl: "#",
    demoUrl: "#",
    isPlaceholder: true,
  },
  {
    id: 3,
    title: "Project Three — Your title here",
    description:
      "Placeholder. Showcase an interactive project here, like a dashboard or a task manager built with React hooks.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    codeUrl: "#",
    demoUrl: "#",
    isPlaceholder: true,
  },
];
