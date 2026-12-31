'use client';

import { useEffect, useRef, useState } from 'react';

/** Jump links that follow the reader: a rail beside the text on desktop, chips above it on phones. */
export function ProjectToc({ items }: { items: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(items[0].id);
  const known = useRef(items.map((item) => item.id));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((candidate) => candidate.isIntersecting);
        if (entry) setCurrent(entry.target.id);
      },
      { rootMargin: '-40% 0px -59% 0px' }
    );
    known.current.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="toc">
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={item.id === current ? 'location' : undefined}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
