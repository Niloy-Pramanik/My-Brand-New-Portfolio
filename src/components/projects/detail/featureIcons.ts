import {
  Activity, AppWindow, Boxes, Briefcase, CalendarClock, ClipboardCheck, Copy, FileText, Flag, Gauge, Globe, Inbox,
  Languages, Layers, ListChecks, MapPin, MessagesSquare, Mail, Network, Plug, Radar, RadioTower, ScanSearch, Search, ShieldCheck,
  ShoppingBag, ShoppingCart, Smartphone, SquareDashed, SquareUser, Timer, Users, Video, Waypoints, type LucideIcon,
} from 'lucide-react';

/** Icon for each key feature, by its exact text in `PROJECTS`. */
export const FEATURE_ICONS: Record<string, LucideIcon> = {
  'Sink-side relay planning': RadioTower,
  'Energy- and trust-aware relay selection': ShieldCheck,
  'Adaptive clustering and network control': Network,
  'Routing-hop and relay-load constraints': Waypoints,
  'Organizations → teams → projects': Boxes,
  'Task and issue management': ListChecks,
  'Milestones, progress logs and time tracking': Timer,
  'JWT authentication and context-specific role-based authorization': ShieldCheck,
  'Invitations and an activity inbox': Inbox,
  'English and Bengali language support': Languages,
  'Responsive product catalog and product details': ShoppingBag,
  'Shopping cart and checkout workflows': ShoppingCart,
  'Outlet discovery and customer inquiries': MapPin,
  'SEO metadata and Vercel deployment': Search,
  'Candidate, employer and interviewer workflows': Users,
  'Video interviewing and interview rooms': Video,
  'Online examinations and candidate assessment': ClipboardCheck,
  'Job applications and interview scheduling': CalendarClock,
  'Contextual floating conversations': MessagesSquare,
  'ChatGPT and Claude adapters': Plug,
  'Multiple conversations and local persistence': Layers,
  'Copy and insert-back interactions': Copy,
  'Interface isolation from the host page': SquareDashed,
  'YOLOv8 road-damage detection': Radar,
  'Bounding-box region-of-interest extraction': ScanSearch,
  'Grayscale intensity analysis': Activity,
  'Simulated depth and repair-material estimates': Gauge,
  'Threshold-based repair prioritization': Flag,
  'Seven dedicated project detail pages': Briefcase,
  'Home-only sticky profile card': SquareUser,
  'Dedicated skills, education, research, certificates and contact pages': AppWindow,
  'Responsive navigation and existing animation system': Smartphone,
  'Page-level metadata and Formspree contact functionality': Mail,
};

export const FALLBACK_ICONS = { feature: FileText, tech: Globe };
