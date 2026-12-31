import {
  Binary, Boxes, Braces, ChartScatter, Cpu, Database, DatabaseZap, FileSearch, Grid3x3, Image, Network,
  ScanEye, ShieldCheck, Table2, Waypoints, Workflow, type LucideIcon,
} from 'lucide-react';

/** Icons for skills that are ideas rather than brands. */
export const CONCEPT_ICONS: Record<string, LucideIcon> = {
  'SQL': DatabaseZap,
  'Relational Database Design': Table2,
  'REST API concepts': Braces,
  'Reinforcement Learning': Waypoints,
  'Q-learning': Grid3x3,
  'Machine Learning': ChartScatter,
  'Computer Vision': ScanEye,
  'Digital Image Processing': Image,
  'Retrieval-Augmented Generation (RAG)': FileSearch,
  'Data Structures and Algorithms': Binary,
  'Object-Oriented Programming': Boxes,
  'Database Management Systems': Database,
  'Operating Systems': Cpu,
  'Software Engineering': Workflow,
  'Computer Networks': Network,
  'Computer Security': ShieldCheck,
};
