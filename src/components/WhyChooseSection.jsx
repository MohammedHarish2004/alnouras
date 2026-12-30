import { Award, BadgeCheck, Clock, Leaf, ShieldCheck, Users } from 'lucide-react';
import ImageWithSkeleton from './ImageWithSkeleton';
import { FadeUp, StaggerContainer, StaggerItem } from './Motion';

const PILLARS = [
  {
    id: 'est-1988',
    icon: Award,
    title: 'Established Since 1988',
    description: 'Over three decades of dependable waste collection, recycling, and transporting expertise across Dubai.',
    image: '/images/why-1988.jpg',
    imageAlt: 'Modern waste management corporate headquarters and fleet lineup in Dubai',
  },
  {
    id: 'dm-approved',
    icon: BadgeCheck,
    title: 'Dubai Municipality Approved',
    description: 'Licensed operations and full pre-acceptance guidance for General Waste and Hazardous Waste disposal.',
    image: '/images/why-municipality.jpg',
    imageAlt: 'Environmental compliance supervisor reviewing checklist beside a waste collection truck in Dubai',
  },
  {
    id: 'iso-certified',
    icon: ShieldCheck,
    title: 'ISO Certified Quality & Safety',
    description: 'Consistent safety, quality, and compliance standards maintained across commercial, medical, and industrial routes.',
    image: '/images/why-iso-safety.jpg',
    imageAlt: 'Safety and quality assurance inspector conducting vehicle safety inspection in Dubai yard',
  },
  {
    id: 'env-responsible',
    icon: Leaf,
    title: 'Environmentally Responsible',
    description: 'Focused on recycling, C&D recovery, and safe treatment pathways that protect our environment.',
    image: '/images/why-sustainability.jpg',
    imageAlt: 'Solar-powered Dubai recycling facility with color-coded recycling bins and waste collection truck',
  },
  {
    id: 'twenty-four-hour',
    icon: Clock,
    title: '24-Hour Service & Modern Fleet',
    description: 'Equipped with plastic bins, galvanized trolleys, skips, roll-on/off containers, and static/portable compactors.',
    image: '/images/why-24hr-fleet.jpg',
    imageAlt: 'Fleet of white and navy waste collection trucks ready for 24-hour dispatch under yard floodlights',
  },
  {
    id: 'trained-crews',
    icon: Users,
    title: 'Uniformed & Trained Drivers',
    description: 'Courteous collection crews holding regular safety meetings and coordinating closely with site security.',
    image: '/images/why-drivers.jpg',
    imageAlt: 'Two uniformed waste collection drivers in safety vests and gloves beside a collection truck in Dubai',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#0B1D36]" aria-hidden="true" />
              <p className="text-xs font-bold tracking-[0.16em] text-[#0B1D36] uppercase">
                Why Choose Us
              </p>
              <span className="h-[1px] w-7 bg-[#0B1D36]" aria-hidden="true" />
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
              What Sets Us Apart
            </h2>
          </div>
        </FadeUp>

        <StaggerContainer
          staggerDelay={0.14}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.id}>
                <article className="group relative h-72 overflow-hidden rounded-2xl bg-[#0B1D36] shadow-sm sm:h-80">
                  <ImageWithSkeleton
                    src={item.image}
                    alt={item.imageAlt}
                    skeletonClassName="bg-[#132C4E]"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Deep Navy Gradient Scrim */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/65 via-[#0B1D36]/35 to-[#0B1D36]/10 transition-opacity duration-300 group-hover:via-[#0B1D36]/25"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-0 flex flex-col justify-between p-6 text-white sm:p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-xs transition-colors group-hover:border-[#C8232C] group-hover:bg-[#C8232C]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
