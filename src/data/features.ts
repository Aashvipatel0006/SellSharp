import type { IconType } from "react-icons/lib";
import { FaChartLine, FaUsers, FaTasks } from "react-icons/fa";

export interface Feature {
  title: string;
  description: string;
  icon: IconType;
}

export const features: Feature[] = [
  {
    title: "Sales Analytics",
    description: "Track performance with real-time insights.",
    icon: FaChartLine,
  },
  {
    title: "Lead Management",
    description: "Organize and manage leads effectively.",
    icon: FaUsers,
  },
  {
    title: "Task Automation",
    description: "Automate repetitive sales tasks.",
    icon: FaTasks,
  },
];
