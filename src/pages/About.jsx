import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  ChevronRight,
  Clock,
  Expand,
  Leaf,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import dubaiBg from '../assets/dubai.jpg';
import CTASection from '../components/CTASection';
import ImageWithSkeleton from '../components/ImageWithSkeleton';
import { CountUpValue, FadeUp, StaggerContainer, StaggerItem } from '../components/Motion';
import SEO from '../components/SEO';
import certificates from '../data/certificates.json';
import siteConfig from '../data/siteConfig.json';
import WhyChooseSection from '../components/WhyChooseSection';

const VALUES = [
  { icon: ShieldCheck, title: 'Safety First', subtitle: 'Strict safety standards across all operations.' },
  { icon: Clock, title: 'Reliability', subtitle: 'On-time collection and 24/7 operational support.' },
  { icon: Leaf, title: 'Sustainability', subtitle: 'Minimizing environmental impact for a greener Dubai.' },
  { icon: Users, title: 'Customer Focus', subtitle: 'Price Match Guarantee & tailored long-term solutions.' },
];

export default function About() {
  const [activeCertificate, setActiveCertificate] = useState(null);

  return (
    <div>
      <SEO
        title="About Us"
        description="Established in 1988 with over 30 years of experience, Al Nouras Waste Collection & Transporting L.L.C is ISO Certified and Dubai Municipality approved with 70+ vehicles and 200+ staff serving 1,500+ business and residential sites."
      />

      {/* Section 1: Photographic Editorial Hero Banner (Matching Home Hero Style) */}
      <section className="relative flex min-h-[48vh] items-center overflow-hidden bg-[#0B1D36] text-white sm:min-h-[54vh]">
        <img
          src={dubaiBg}
          alt="Dubai skyline and Creek waterfront"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1D36]/92 via-[#0B1D36]/72 to-[#0B1D36]/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/60 via-transparent to-[#0B1D36]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
          <FadeUp immediate y={24} duration={0.95}>
            <div className="max-w-3xl border-l border-white/60 pl-6 sm:pl-9">
              <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span className="text-white">About Us</span>
              </nav>

              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-white/80" aria-hidden="true" />
                <p className="text-xs font-bold tracking-[0.18em] text-slate-200 uppercase">
                  Established 1988 &bull; 30+ Years &bull; ISO Certified
                </p>
              </div>

              <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                About Al Nouras
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Supporting a cleaner, greener Dubai for generations with 70+ modern vehicles, 200+ dedicated staff, and Dubai Municipality approved operations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C8232C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A31B22]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#certificates"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#0B1D36]"
                >
                  Our Certificates
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Section 2: Centered Overview with Oversized Watermark + Divided Count-Up Stat Strip */}
      <section className="relative overflow-hidden bg-white pt-20 pb-14 sm:pt-24 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="relative mx-auto max-w-4xl text-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[0.14em] whitespace-nowrap text-slate-100 uppercase select-none sm:text-7xl lg:text-8xl"
              >
                AL NOURAS
              </span>

              <div className="relative z-10">
                <p className="text-xs font-bold tracking-[0.18em] text-[#0B1D36] uppercase">
                  Corporate Profile
                </p>
                <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl lg:text-5xl">
                  {siteConfig.fullLegalName}
                </h2>

                <p className="mx-auto mt-6 max-w-3xl text-base font-semibold leading-relaxed text-[#0B1D36] sm:text-lg">
                  {siteConfig.aboutExtended.intro}
                </p>

                <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#17191D]/80">
                  {siteConfig.aboutExtended.body}
                </p>

                <div className="mx-auto mt-7 max-w-3xl rounded-2xl border border-slate-200 bg-[#F4F6F9] px-6 py-5 text-sm leading-relaxed text-[#17191D]/85">
                  {siteConfig.aboutDescription}
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Divided Horizontal Count-Up Stat Strip (Matching Home) */}
          <StaggerContainer className="mt-14 grid grid-cols-2 divide-y divide-slate-200 border-t border-b border-slate-200 sm:mt-16 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {siteConfig.aboutSecondaryStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="px-4 py-8 text-center sm:px-6">
                  <p className="font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight text-[#C8232C] sm:text-4xl lg:text-5xl">
                    <CountUpValue value={stat.value} />
                  </p>
                  <p className="mt-2 text-xs font-semibold tracking-wide text-[#0B1D36] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 3: Split Editorial Fleet, Core Values & Imagery */}
      <section className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <FadeUp className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#0B1D36]" aria-hidden="true" />
                <p className="text-xs font-bold tracking-[0.16em] text-[#0B1D36] uppercase">
                  Our Commitment
                </p>
              </div>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                {siteConfig.aboutExtended.quote}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#17191D]/80">
                {siteConfig.aboutExtended.technology}
              </p>

              {/* 4 Core Value Cards */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {VALUES.map((val) => {
                  const Icon = val.icon;
                  return (
                    <div
                      key={val.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1D36] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#0B1D36]">{val.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#17191D]/75">
                          {val.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C8232C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A31B22]"
                >
                  Contact Our Team
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0B1D36]">
                  <BadgeCheck className="h-4 w-4 text-[#C8232C]" aria-hidden="true" />
                  Price Match Guarantee
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xs sm:col-span-2">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl">
                    <ImageWithSkeleton
                      src="/images/about-logistics-facility.jpg"
                      alt="Modern waste logistics facility and fleet operations in Dubai"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xs">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <ImageWithSkeleton
                      src="/images/why-drivers.jpg"
                      alt="Al Nouras uniformed waste collection drivers in Dubai"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xs">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <ImageWithSkeleton
                      src="/images/why-sustainability.jpg"
                      alt="Al Nouras eco-friendly recycling and waste recovery operations"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Section 4: Our Certificates Section — 9 Rectangular Image Grid */}
      <section id="certificates" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 items-end gap-6 border-b border-slate-200 pb-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-7 bg-[#0B1D36]" aria-hidden="true" />
                  <p className="text-xs font-bold tracking-[0.16em] text-[#0B1D36] uppercase">
                    Accreditation &amp; Approvals
                  </p>
                </div>
                <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl lg:text-5xl">
                  Our Certificates
                </h2>
              </div>

              <div className="lg:col-span-6 lg:text-right">
                <p className="text-sm font-medium text-[#17191D]/75">
                  ISO Certified &bull; Dubai Municipality Approved Waste Transporting L.L.C
                </p>
              </div>
            </div>
          </FadeUp>

          <StaggerContainer staggerDelay={0.12} className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <StaggerItem key={cert.id}>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  className="group relative block w-full overflow-hidden border border-slate-200 bg-[#F4F6F9] p-2.5 text-left transition-all duration-200 hover:border-[#0B1D36] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1D36]"
                  aria-label={`View ${cert.title}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    {cert.image ? (
                      <>
                        <ImageWithSkeleton
                          src={cert.image}
                          alt={cert.title}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-[#0B1D36]/0 transition-colors duration-200 group-hover:bg-[#0B1D36]/25">
                          <span className="flex h-10 w-10 scale-90 items-center justify-center rounded-full bg-white text-[#0B1D36] opacity-0 shadow transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                            <Expand className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-slate-300 bg-white p-6 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F6F9] text-[#C8232C]">
                          <Award className="h-7 w-7" aria-hidden="true" />
                        </div>
                        <p className="mt-4 text-sm font-bold text-[#0B1D36]">
                          {cert.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                          {cert.placeholder}
                        </p>
                      </div>
                    )}
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Certificate Image Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D36]/90 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={activeCertificate.title}
            onClick={() => setActiveCertificate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between bg-[#0B1D36] px-5 py-3.5 text-white">
                <h3 className="text-sm font-bold">{activeCertificate.title}</h3>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#0B1D36]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-center bg-[#F4F6F9] p-6">
                {activeCertificate.image ? (
                  <img
                    src={activeCertificate.image}
                    alt={activeCertificate.title}
                    className="max-h-[75vh] w-auto object-contain"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full max-w-lg flex-col items-center justify-center border-2 border-dashed border-slate-300 bg-white p-8 text-center">
                    <Award className="h-12 w-12 text-[#C8232C]" aria-hidden="true" />
                    <p className="mt-4 text-base font-bold text-[#0B1D36]">
                      {activeCertificate.title}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      {activeCertificate.placeholder}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <WhyChooseSection />
      </div>

      {/* Section 5: Photographic CTA Banner (Matching Home) */}
      <CTASection />
    </div>
  );
}
