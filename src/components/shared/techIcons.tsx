import {
  SiC, SiCplusplus, SiPython, SiJavascript, SiTypescript,
  SiReact, SiNextdotjs, SiFlask, SiDjango,
  SiMysql, SiSqlite, SiMongodb,
  SiScikitlearn, SiTensorflow, SiPytorch, SiLangchain,
  SiPycharm, SiGithub, SiJira, SiN8N, SiCursor, SiDocker,
  SiTailwindcss, SiHtmx, SiAlpinedotjs, SiPostgresql, SiNodedotjs,
  SiSpringboot, SiPreact, SiOpencv, SiVercel, SiOpenjdk,
  SiVite, SiFlyway, SiDrizzle, SiZod, SiSqlalchemy, SiJinja, SiNumpy, SiFramer, SiUltralytics, SiGooglechrome
} from 'react-icons/si';
import { TbBrandVscode } from 'react-icons/tb';

/** Brand marks, drawn for a white tile. Skills without a brand have no entry. */
export const TECH_ICONS: Record<string, React.ReactNode> = {
  'C': <SiC color="#A8B9CC" size={24} />,
  'C++': <SiCplusplus color="#00599C" size={24} />,
  'Python': <SiPython color="#3776AB" size={24} />,
  'JavaScript': <SiJavascript color="#F7DF1E" size={24} />,
  'TypeScript': <SiTypescript color="#3178C6" size={24} />,

  'React': <SiReact color="#61DAFB" size={24} />,
  'Next.js': <SiNextdotjs color="#000000" size={24} />,
  'Tailwind CSS': <SiTailwindcss color="#06B6D4" size={24} />,
  'HTMX': <SiHtmx color="#3D72D7" size={24} />,
  'Alpine.js': <SiAlpinedotjs color="#8BC0D0" size={24} />,

  'Flask': <SiFlask color="#000000" size={24} />,
  'Django': <SiDjango color="#092E20" size={24} />,
  'Java': <SiOpenjdk color="#241F21" size={24} />,

  'MySQL': <SiMysql color="#4479A1" size={24} />,
  'SQLite': <SiSqlite color="#003B57" size={24} />,
  'MongoDB': <SiMongodb color="#47A248" size={24} />,

  'Scikit-learn': <SiScikitlearn color="#F7931E" size={24} />,
  'PostgreSQL': <SiPostgresql color="#4169E1" size={24} />,
  'Node.js': <SiNodedotjs color="#339933" size={24} />,
  'Spring Boot': <SiSpringboot color="#6DB33F" size={24} />,
  'Preact': <SiPreact color="#673AB8" size={24} />,
  'OpenCV': <SiOpencv color="#5C3EE8" size={24} />,
  'Vercel': <SiVercel color="#000000" size={24} />,
  'TensorFlow': <SiTensorflow color="#FF6F00" size={24} />,
  'PyTorch': <SiPytorch color="#EE4C2C" size={24} />,
  'LangChain': <SiLangchain color="#1C3C3C" size={24} />,

  'Vite': <SiVite color="#646CFF" size={24} />,
  'Flyway': <SiFlyway color="#CC0200" size={24} />,
  'Drizzle ORM': <SiDrizzle color="#5B7A00" size={24} />,
  'Zod': <SiZod color="#3E67B1" size={24} />,
  'SQLAlchemy': <SiSqlalchemy color="#D71F00" size={24} />,
  'Jinja2': <SiJinja color="#B41717" size={24} />,
  'NumPy': <SiNumpy color="#013243" size={24} />,
  'Framer Motion': <SiFramer color="#0055FF" size={24} />,
  'YOLOv8': <SiUltralytics color="#111F68" size={24} />,
  'Manifest V3': <SiGooglechrome color="#4285F4" size={24} />,

  'VS Code': <TbBrandVscode color="#007ACC" size={24} />,
  'PyCharm': <SiPycharm color="#000000" size={24} />,
  'GitHub': <SiGithub color="#181717" size={24} />,
  'Jira': <SiJira color="#0052CC" size={24} />,
  'n8n': <SiN8N color="#FF6D5A" size={24} />,
  'Cursor': <SiCursor color="#000000" size={24} />,
  'Docker': <SiDocker color="#2496ED" size={24} />,
};
