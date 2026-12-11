import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award, Expand, X } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import CTASection from '../components/CTASection';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/Motion';
import SEO from '../components/SEO';
import certificates from '../data/certificates.json';
import siteConfig from '../data/siteConfig.json';

export default function About() {
  const [activeCertificate, setActiveCertificate] = useState(null);

  return (
    <div>
      <SEO
        title="About Us"
        description="Established in 1988, Al Nouras Waste Collection & Transporting LLC is an ISO Certified and Dubai Municipality approved waste management company serving over 1,500 business units and residential complexes in Dubai."
      />
      <PageBanner
        eyebrow="Established 1988 • ISO Certified"
        title="About Al Nouras"
        description="ISO Certified and Dubai Municipality approved waste collection, recycling, and transporting solutions serving commercial, industrial, healthcare, and residential clients since 1988."
        breadcrumb="About"
      />

      {/* Company Introduction */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <FadeUp className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[#315B9A] uppercase">
                Corporate Profile
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                {siteConfig.fullLegalName}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#17191D]/90">
                <p className="font-semibold text-[#0B1D36]">
                  {siteConfig.aboutExtended.intro}
                </p>
                <p>{siteConfig.aboutExtended.body}</p>
                <p>{siteConfig.aboutExtended.technology}</p>
                <p className="rounded-xl border-l-4 border-[#315B9A] bg-[#F4F6F9] py-3.5 pr-4 pl-4 text-sm leading-relaxed text-[#17191D]">
                  {siteConfig.aboutDescription}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D36] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#315B9A]"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0B1D36] px-6 py-3 text-sm font-semibold text-[#0B1D36] transition-colors hover:bg-[#0B1D36] hover:text-white"
                >
                  Contact Our Team
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6F9] p-2 sm:col-span-2">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl">
                    <img
                      src="/images/about1.jpg"
                      alt="Modern waste logistics facility and fleet operations in Dubai"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6F9] p-2">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <img
                      src="/images/gal1.jpg"
                      alt="Commercial waste compactor truck in Dubai"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6F9] p-2">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <img
                      src="/images/gal10.jpg"
                      alt="Hydraulic skip loader truck handling commercial skip container"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Key Company Figures Band */}
      <section className="bg-[#0B1D36] py-12 text-white sm:py-14">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {siteConfig.aboutStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-6 text-center">
                  <p className="font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-semibold tracking-wider text-[#9EC1F5] uppercase">
                    {stat.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Certificates Section — 9 Image Grid */}
      <section id="certificates" className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#315B9A] uppercase">
                  Accreditation &amp; Approvals
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                  Our Certificates
                </h2>
              </div>
              <p className="text-xs font-medium text-slate-500">
                Configurable in <code className="rounded-lg bg-white px-2 py-0.5 text-[#0B1D36]">src/data/certificates.json</code>
              </p>
            </div>
          </FadeUp>

          <StaggerContainer staggerDelay={0.06} className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <StaggerItem key={cert.id}>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  className="group relative block w-full overflow-hidden border border-slate-200 bg-white p-2.5 text-left transition-all duration-200 hover:border-[#315B9A] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315B9A]"
                  aria-label={`View ${cert.title}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F6F9]">
                    {cert.image ? (
                      <>
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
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
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F6F9] text-[#315B9A]">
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
            transition={{ duration: 0.2 }}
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
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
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
                    <Award className="h-12 w-12 text-[#315B9A]" aria-hidden="true" />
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

      <CTASection />
    </div>
  );
}
