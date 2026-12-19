import { Code, Palette, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: Code,
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "TypeScript"],
  },
  {
    title: "Styling",
    icon: Palette,
    skills: ["Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code"],
  },
];
