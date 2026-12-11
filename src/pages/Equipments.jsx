import { useMemo, useState } from 'react';
import PageBanner from '../components/PageBanner';
import EquipmentCard from '../components/EquipmentCard';
import CTASection from '../components/CTASection';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/Motion';
import SEO from '../components/SEO';
import equipments from '../data/equipments.json';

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
        title="Equipments"
        description="Waste handling equipment from Al Nouras in Dubai: Plastic Bins (60–240L), Galvanized Trolleys (1.1–2.5 Cu.M), Compactor Skips, Open Skips, Roll-on/off Open Containers, and Static/Portable Compactors."
      />
      <PageBanner
        eyebrow="Waste Handling Equipment"
        title="Equipments"
        description="We can provide variety of waste handling equipment such as Plastic Bins, Galvanized Trolleys, Roll on/off Containers, Skips & Static/Portable Compactors."
        breadcrumb="Equipments"
      />

      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          {/* Header & Filter Bar */}
          <FadeUp>
            <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1D36] sm:text-3xl">
                  Waste Handling Equipment Range
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#17191D]/75">
                  We can provide variety of waste handling equipment such as Plastic Bins, Galvanized Trolleys, Roll on/off Containers, Skips &amp; Static/Portable Compactors.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter equipment by category">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide uppercase transition-colors ${
                        isActive
                          ? 'bg-[#0B1D36] text-white'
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

          {/* Equipment Grid */}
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
        </div>
      </section>

      <CTASection
        heading="Need Guidance Selecting the Right Container or Compactor?"
        description="Share your site access constraints and waste volumes with our team to confirm suitable collection equipment."
        buttonLabel="Contact Our Team"
      />
    </div>
  );
}
