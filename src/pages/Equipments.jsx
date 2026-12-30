import { useMemo, useState } from 'react';
import PageBanner from '../components/PageBanner';
import EquipmentCard from '../components/EquipmentCard';
import CTASection from '../components/CTASection';
import ImageWithSkeleton from '../components/ImageWithSkeleton';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/Motion';
import SEO from '../components/SEO';
import equipments from '../data/equipments.json';
import siteConfig from '../data/siteConfig.json';
import { DynamicIcon } from '../utils/iconMap';

const PRODUCT_RANGE = [
  {
    id: '140l-trolley',
    name: '140 Litre Trolley (Plastic Bin)',
    capacity: '140 Litres (60–240L Range)',
    dimensions: 'H: 1,060 mm × W: 480 mm × D: 550 mm',
    image: '/images/equip1.jpg',
    description: 'Durable & robust, easy to maneuver, ideal for daily commercial & residential use.',
  },
  {
    id: '1-1-2-cbm-trolley',
    name: '1.1 CBM & 2 CBM Trolleys',
    capacity: '1.1 Cu.M. & 2 Cu.M.',
    dimensions: '1.1 CBM: 1,370 × 1,070 × 1,245 mm | 2 CBM: 1,300 × 1,360 × 1,100 mm',
    image: '/images/equip2.jpg',
    description: 'Heavy-duty galvanized and reinforced designs for large commercial & industrial sites.',
  },
  {
    id: '5-cbm-skip',
    name: '5 CBM Skip',
    capacity: '5 Cu.M.',
    dimensions: 'H: 3,400 mm × W: 1,700 mm × D: 1,000 mm',
    image: '/images/equip3.jpg',
    description: 'Compact size ideal for small projects with easy skip-loader exchange.',
  },
  {
    id: '10-cbm-skip',
    name: '10 CBM Skip',
    capacity: '10 Cu.M. (10–14 Cu.M.)',
    dimensions: 'L: 3,700 mm × W: 1,800 mm × H: 1,600 mm',
    image: '/images/equip4.jpg',
    description: 'High-capacity heavy-duty steel skip built for construction & demolition waste.',
  },
  {
    id: '20-cbm-skip',
    name: '20 CBM Skip & Open Containers',
    capacity: '20 Cu.M. (10–26 Cu.M.)',
    dimensions: 'L: 5,600 mm × W: 2,300 mm × H: 1,600 mm',
    image: '/images/equip5.jpg',
    description: 'High-volume roll-on/off containers for industrial plants and major clearances.',
  },
  {
    id: '18-cbm-compactor',
    name: '18 CBM Portable Compactor',
    capacity: '18 Cu.M.',
    dimensions: 'L: 6,000 mm × W: 2,300 mm × H: 2,500 mm',
    image: '/images/equip6.jpg',
    description: 'High compaction efficiency reducing waste volume for large ongoing operations.',
  },
];

export default function Equipments() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(equipments.map((item) => item.category)));
    return ['All', ...unique];
  }, []);

  const filteredEquipments = useMemo(() => {
    if (selectedCategory === 'All') return equipments;
    return equipments.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <SEO
        title="Fleet & Equipments"
        description="Al Nouras 70+ GPS-tracked waste collection fleet (Renault, Daewoo, TATA Prima, SITRAK compactor trucks and skip loaders) plus skips, trolleys, and 18 CBM portable compactors across Dubai."
      />
      <PageBanner
        eyebrow="70+ Fleet & Containment Range"
        title="Fleet & Equipments"
        description="GPS-tracked compactor trucks and skip loaders paired with a complete range of skips, trolleys, and portable compactors across Dubai."
        breadcrumb="Equipments"
      />

      {/* Section 1: Container & Bin Product Range */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C8232C]" aria-hidden="true" />
                <p className="text-xs font-bold tracking-[0.14em] text-[#C8232C] uppercase">
                  Our Product Range
                </p>
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                Skips, Trolleys &amp; Portable Compactors
              </h2>
              <p className="mt-3 text-base text-[#17191D]/80">
                Complete containment solutions from 140 Litre wheeled bins up to 20 CBM open skips and 18 CBM portable compactors.
              </p>
            </div>
          </FadeUp>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_RANGE.map((item) => (
              <StaggerItem key={item.id}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6F9] transition-all duration-200 hover:border-[#0B1D36] hover:shadow-md">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                    <ImageWithSkeleton
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-lg font-bold text-[#0B1D36]">{item.name}</h3>
                        <span className="rounded-full bg-[#FDF2F2] px-2.5 py-0.5 text-xs font-bold text-[#C8232C]">
                          {item.capacity}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-[#0B1D36]/75">
                        {item.dimensions}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#17191D]/80">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 2: Our Fleet Vehicles */}
      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.14em] text-[#C8232C] uppercase">
                  Our Fleet
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1D36] sm:text-3xl">
                  Waste Collection &amp; Transport Vehicles
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#17191D]/75">
                  Our 70+ modern vehicles—including Renault &amp; Daewoo compactor trucks and TATA Prima, SITRAK &amp; Daewoo skip loaders—are strategically deployed across Dubai.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter vehicles by category">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide uppercase transition-colors ${isActive
                          ? 'bg-[#C8232C] text-white'
                          : 'border border-slate-300 bg-white text-[#0B1D36] hover:border-[#0B1D36]'
                        }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </FadeUp>

          <StaggerContainer
            key={selectedCategory}
            immediate={selectedCategory !== 'All'}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredEquipments.map((equipment) => (
              <StaggerItem key={equipment.id} className="h-full">
                <EquipmentCard equipment={equipment} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* 6 Fleet Standards Strip */}
          <StaggerContainer className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.fleetHighlights.map((item) => (
              <StaggerItem key={item.id}>
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1D36] text-white">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1D36]">{item.title}</h4>
                    <p className="mt-1 text-xs text-[#17191D]/75">{item.subtitle}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>



      <CTASection />
    </div>
  );
}
