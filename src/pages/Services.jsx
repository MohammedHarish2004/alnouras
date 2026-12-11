import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, ImagePlus } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import CTASection from '../components/CTASection';
import { FadeUp } from '../components/Motion';
import SEO from '../components/SEO';
import services from '../data/services.json';
import siteConfig from '../data/siteConfig.json';
import { DynamicIcon } from '../utils/iconMap';

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  return (
    <div>
      <SEO
        title="Services"
        description="Explore Al Nouras waste management services in Dubai: Industrial & Commercial, Construction & Demolition, Hazardous & Pharmaceutical, Medical, and Residential Waste Management."
      />
      <PageBanner
        eyebrow="What We Do"
        title="Services"
        description="Safe, clean, and Dubai Municipality approved collection, treatment, and transportation solutions across Dubai."
        breadcrumb="Services"
      />

      {/* Intro Statement */}
      <section className="border-b border-slate-200 bg-[#F4F6F9] py-10 sm:py-12">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="rounded-xl border-l-4 border-[#315B9A] bg-white p-6 shadow-xs sm:p-8">
              <p className="text-base leading-relaxed text-[#17191D] sm:text-lg">
                {siteConfig.servicesIntro}
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <div className="space-y-10 lg:space-y-14">
            {services.map((service, index) => {
              const isReversed = index % 2 === 1;

              return (
                <FadeUp key={service.id} delay={0.05}>
                  <article
                    id={service.id}
                    className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6F9]"
                  >
                    <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                      {/* Image / Placeholder Column */}
                      <div
                        className={`flex items-center justify-center p-5 sm:p-7 lg:col-span-5 ${
                          isReversed ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        {service.pageImage ? (
                          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                            <img
                              src={service.pageImage}
                              alt={service.imageAlt}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white p-6 text-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F6F9] text-[#315B9A]">
                              <ImagePlus className="h-7 w-7" aria-hidden="true" />
                            </div>
                            <p className="mt-4 text-xs font-bold tracking-wider text-[#0B1D36] uppercase">
                              Service Image Placeholder
                            </p>
                            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500">
                              {service.pageImagePlaceholder}
                            </p>
                            <span className="mt-4 rounded-full bg-[#F4F6F9] px-3.5 py-1 text-[11px] font-medium text-slate-600">
                              Configurable in src/data/services.json
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Content Column */}
                      <div
                        className={`flex flex-col justify-between bg-white p-7 sm:p-10 lg:col-span-7 ${
                          isReversed ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1D36] text-white">
                              <DynamicIcon name={service.icon} className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-bold tracking-[0.12em] text-[#315B9A] uppercase">
                              Service 0{index + 1}
                            </span>
                          </div>

                          <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0B1D36] sm:text-3xl">
                            {service.title}
                          </h2>

                          <p className="mt-4 text-base leading-relaxed text-[#17191D]/85">
                            {service.pageDescription || service.description}
                          </p>

                          {service.highlights && service.highlights.length > 0 && (
                            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              {service.highlights.map((point) => (
                                <li
                                  key={point}
                                  className="flex items-start gap-2.5 text-sm font-medium text-[#0B1D36]"
                                >
                                  <Check
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#315B9A]"
                                    aria-hidden="true"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="mt-8 border-t border-slate-100 pt-6">
                          <Link
                            to={`/contact?service=${encodeURIComponent(service.title)}`}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D36] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#315B9A]"
                          >
                            Enquire About This Service
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready to Schedule Your Waste Collection?"
        description="Speak with our team about service frequency, pre-acceptance documentation, and container options tailored to your facility."
        buttonLabel="Request a Quote"
      />
    </div>
  );
}
