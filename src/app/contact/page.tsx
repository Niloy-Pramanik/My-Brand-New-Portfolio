import { ContactDetails } from '@/components/contact/ContactDetails';
import { ContactForm } from '@/components/contact/ContactForm';
import { Sticker } from '@/components/home/stickers';
import { StickerTrail } from '@/components/home/StickerTrail';
import { FolderFrame } from '@/components/shared/FolderFrame';
import { PageHero } from '@/components/shared/PageHero';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { pageMetadata } from '@/lib/metadata';
import { VIOLET } from '@/lib/palette';

export const metadata = pageMetadata('Contact — Niloy Pramanik', 'Contact Niloy Pramanik in Dhaka, Bangladesh about software engineering, applied AI, research and collaborative projects.', '/contact');

const CLUSTER = [
  { name: 'mail', className: 'w-[34%] left-[8%] top-[22%] -rotate-8' },
  { name: 'coffee', className: 'w-[27%] left-[42%] top-0 rotate-6' },
  { name: 'robot', className: 'w-[30%] left-[66%] top-[34%] rotate-3' },
];

/** Decorative. Phones go straight from the title to the form. */
function StickerCluster() {
  return (
    <div aria-hidden="true" className="hidden lg:block relative w-full max-w-md ml-auto aspect-[2/1]">
      {CLUSTER.map(({ name, className }) => (
        <div key={name} className={`absolute ${className}`}><Sticker name={name} /></div>
      ))}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="page-shell">
      <StickerTrail>
        <PageHero line1="GET IN" line2="TOUCH" description="For opportunities, research discussions and collaborative projects." aside={<StickerCluster />} />
      </StickerTrail>

      <ScrollShift y={60} rotate={2}>
        <FolderFrame label="New message" panel="dark">
          <div className="grid @4xl:grid-cols-[7fr_5fr]">
            <div className="bg-sawad-card-dark px-5 @2xl:px-10 pt-16 @2xl:pt-24 pb-8 @2xl:pb-12"><ContactForm /></div>
            <div className="px-5 @2xl:px-10 pt-9 @2xl:pt-12 @4xl:pt-24 pb-8 @2xl:pb-12" style={{ backgroundColor: VIOLET }}><ContactDetails /></div>
          </div>
        </FolderFrame>
      </ScrollShift>
    </div>
  );
}
