import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { Reveal } from '@/components/shared/Reveal';
import { PROFILE, SOCIALS } from '@/lib/data';

const DETAILS = [
  { icon: Mail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: Phone, label: 'Phone', value: PROFILE.phone, href: PROFILE.phoneHref },
  { icon: Globe, label: 'Portfolio', value: 'niloypramanik.me', href: PROFILE.website },
  { icon: MapPin, label: 'Location', value: PROFILE.location },
];

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  LinkedIn: <FaLinkedinIn size={18} aria-hidden="true" />,
  GitHub: <SiGithub size={18} aria-hidden="true" />,
};

export function ContactDetails() {
  return (
    <div className="h-full flex flex-col text-[#0f0f1c]">
      <h2 className="font-display font-extrabold text-2xl md:text-3xl leading-tight tracking-tight">Or reach me directly</h2>
      <ul className="mt-6 md:mt-8">
        {DETAILS.map(({ icon: Icon, label, value, href }, index) => {
          const row = (
            <>
              <span className="w-11 h-11 rounded-full bg-[#0f0f1c] text-white flex items-center justify-center shrink-0"><Icon size={18} aria-hidden="true" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm">{label}</span>
                <span className="block font-display font-bold text-[clamp(0.8rem,3.9vw,1rem)] md:text-lg leading-tight tracking-tight [overflow-wrap:anywhere]">{value}</span>
              </span>
            </>
          );
          return (
            <Reveal as="li" key={label} from="right" delay={index * 0.08} className="border-t border-[#0f0f1c]/20">
              {href ? (
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 py-3.5">
                  {row}
                  <ArrowUpRight size={20} aria-hidden="true" className="max-sm:hidden shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              ) : <div className="flex items-center gap-4 py-3.5">{row}</div>}
            </Reveal>
          );
        })}
      </ul>
      <div className="flex flex-wrap gap-2 mt-auto pt-6">
        {SOCIALS.filter((social) => social.href.startsWith('http')).map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#0f0f1c] text-white font-medium hover:bg-white hover:text-[#0f0f1c] transition-colors"
          >
            {SOCIAL_ICONS[social.label]} {social.label}
          </a>
        ))}
      </div>
    </div>
  );
}
