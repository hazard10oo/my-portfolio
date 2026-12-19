import {
  Component,
  Layers,
  MonitorSmartphone,
  MousePointerClick,
  Plug,
  Rocket,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Responsive websites",
    description: "Layouts that work across phones, tablets and desktops.",
    icon: MonitorSmartphone,
  },
  {
    title: "Reusable React components",
    description: "Composable building blocks that keep code consistent.",
    icon: Component,
  },
  {
    title: "Interactive interfaces",
    description:
      "Forms, filters, modals and states that feel smooth and clear.",
    icon: MousePointerClick,
  },
  {
    title: "State management",
    description: "Predictable app state built with React hooks.",
    icon: Layers,
  },
  {
    title: "API integration",
    description:
      "Fetching data from APIs and displaying it in a clean interface.",
    icon: Plug,
  },
  {
    title: "Modern frontend apps",
    description: "Apps built with React, TypeScript and Tailwind CSS.",
    icon: Rocket,
  },
];
