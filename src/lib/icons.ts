import {
  AppWindow,
  StickyNote,
  Timer,
  Ruler,
  MessagesSquare,
  Github,
  GitBranch,
  Globe,
  Cloud,
  Video,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  AppWindow,
  StickyNote,
  Timer,
  Ruler,
  MessagesSquare,
  Github,
  GitBranch,
  Globe,
  Cloud,
  Video,
  BarChart3,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? AppWindow;
}
