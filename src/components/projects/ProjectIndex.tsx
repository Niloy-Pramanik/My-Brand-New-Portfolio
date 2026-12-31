import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/data';

/** Typographic list of every project. Desktop only: on phones the cards start right away. */
export function ProjectIndex() {
  return (
    <nav aria-label="Project index" className="hidden lg:block">
      <ul>
        {PROJECTS.map((project) => (
          <li key={project.slug} className="border-b border-white/10">
            <Link href={`/projects/${project.slug}`} className="group flex items-center justify-between gap-6 py-3">
              <span className="font-display font-extrabold text-xl tracking-tight text-white/60 group-hover:text-white group-hover:translate-x-2 transition-[color,translate] duration-300">{project.title}</span>
              <ArrowRight size={18} aria-hidden="true" className="text-sawad-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
