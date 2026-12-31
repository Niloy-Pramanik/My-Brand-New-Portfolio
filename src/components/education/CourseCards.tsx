import { COURSE_VISUALS } from '@/components/education/CourseVisuals';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { EDUCATION } from '@/lib/data';

const PANELS = ['expertise-card-coral', 'expertise-card-lime', 'panel-light'];

export function CourseCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
      {EDUCATION.courses.map((course, index) => (
        <ScrollShift key={course.code} y={60 + index * 40} rotate={(index - 1) * 6}>
          <article className={`${PANELS[index % PANELS.length]} h-full p-5 md:p-7 flex flex-col`}>
            <div className="relative">{COURSE_VISUALS[course.icon]}</div>
            <div className="relative mt-8 md:mt-14 flex flex-col flex-1">
              <p className="text-sm font-medium">
                {course.code}{course.status && ` · ${course.status}`}
              </p>
              <h3 className="font-display font-extrabold text-2xl md:text-[1.75rem] leading-none tracking-tight mt-2">{course.title}</h3>
              <p className="text-sm md:text-base leading-relaxed mt-3">{course.description}</p>
            </div>
          </article>
        </ScrollShift>
      ))}
    </div>
  );
}
