
import {
  Accessibility,
  Activity,
  Baby,
  BookOpen,
  Brain,
  Calculator,
  CalendarCheck,
  CalendarDays,
  CalendarHeart,
  ClipboardCheck,
  ClipboardList,
  Droplets,
  FileCheck,
  FileText,
  FlaskConical,
  Footprints,
  GitPullRequest,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Home,
  LayoutGrid,
  Library,
  LineChart,
  Link as LinkIcon,
  ListChecks,
  ListTree,
  MessageSquareText,
  NotebookPen,
  Presentation,
  Printer,
  Route,
  Ruler,
  Scale,
  SearchCheck,
  Send,
  ShieldAlert,
  Smile,
  Timer,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  accessibility: Accessibility,
  activity: Activity,
  baby: Baby,
  "book-open": BookOpen,
  brain: Brain,
  calculator: Calculator,
  "calendar-check": CalendarCheck,
  "calendar-days": CalendarDays,
  "calendar-heart": CalendarHeart,
  "clipboard-check": ClipboardCheck,
  "clipboard-list": ClipboardList,
  droplets: Droplets,
  "file-check": FileCheck,
  "file-text": FileText,
  "flask-conical": FlaskConical,
  footprints: Footprints,
  "git-pull-request": GitPullRequest,
  "graduation-cap": GraduationCap,
  "heart-handshake": HeartHandshake,
  "heart-pulse": HeartPulse,
  home: Home,
  "layout-grid": LayoutGrid,
  library: Library,
  "line-chart": LineChart,
  link: LinkIcon,
  "list-checks": ListChecks,
  "list-tree": ListTree,
  "message-square-text": MessageSquareText,
  "notebook-pen": NotebookPen,
  presentation: Presentation,
  printer: Printer,
  route: Route,
  ruler: Ruler,
  scale: Scale,
  "search-check": SearchCheck,
  send: Send,
  "shield-alert": ShieldAlert,
  smile: Smile,
  timer: Timer,
  users: Users,
};

const TONES: Record<string, string> = {
  brown: "bg-brand/10 text-brand",
  orange: "bg-primary/15 text-brand",
  gold: "bg-gold/25 text-brand",
  teal: "bg-teal/15 text-teal-strong",
  aqua: "bg-aqua/30 text-teal-strong",
};

export function ToolIcon({
  icon,
  color,
  className,
}: {
  icon: string;
  color: string;
  className?: string;
}) {
  const Icon = ICONS[icon] ?? Wrench;
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-xl",
        TONES[color] ?? TONES["teal"],
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}
