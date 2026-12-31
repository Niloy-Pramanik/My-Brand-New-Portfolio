export interface Trimester {
  term: string;
  gpa: number;
  cgpa: number;
  /** The GPA was read off the shape of the university graph, not from a printed number. */
  approx?: boolean;
  /** Print the GPA on the chart, on this side of the point. */
  tag?: 'above' | 'below';
}

export const TRIMESTERS: Trimester[] = [
  { term: 'Fall 2022', gpa: 2.26, cgpa: 2.89, tag: 'below' },
  { term: 'Spring 2023', gpa: 2.96, cgpa: 2.93 },
  { term: 'Summer 2023', gpa: 3, cgpa: 2.96, approx: true },
  { term: 'Fall 2023', gpa: 2, cgpa: 2.67, tag: 'below' },
  { term: 'Spring 2024', gpa: 2.64, cgpa: 2.66, approx: true },
  { term: 'Summer 2024', gpa: 2.42, cgpa: 2.61 },
  { term: 'Fall 2024', gpa: 3.36, cgpa: 2.74 },
  { term: 'Spring 2025', gpa: 4, cgpa: 2.91, tag: 'above' },
  { term: 'Summer 2025', gpa: 3.75, cgpa: 2.99 },
  { term: 'Fall 2025', gpa: 4, cgpa: 3.11, tag: 'above' },
  { term: 'Spring 2026', gpa: 3, cgpa: 3.1, approx: true },
  { term: 'Summer 2026', gpa: 3.47, cgpa: 3.13, tag: 'above' },
];
