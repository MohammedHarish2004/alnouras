import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, PhoneCall } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import ContactForm from '../components/ContactForm';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/Motion';
import SEO from '../components/SEO';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { getPhonePairs, getWhatsAppDetails } from '../utils/whatsapp';
import services from '../data/services.json';
import siteConfig from '../data/siteConfig.json';
import { DynamicIcon } from '../utils/iconMap';

export default function Home() {
  const { contactPlaceholders } = siteConfig;
  const phonePairs = getPhonePairs(contactPlaceholders.phone);
  const whatsapp = getWhatsAppDetails(contactPlaceholders.whatsapp);
  return (
    <div>
      <SEO
        isHome
        title="Home"
        description="Al Nouras Waste Collection and Transporting LLC is a Dubai Municipality approved and ISO certified waste transporting company offering commercial, industrial, construction, medical, pharmaceutical, hazardous, and residential waste management solutions across Dubai, UAE."
      />
      {/* Section 1: Hero Slider */}
      <HeroSlider />

      {/* Section 2: What We Are */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#315B9A] uppercase">
                About Our Company
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                What We Are
              </h2>
              <p className="mt-3 text-base font-medium text-[#17191D]/75">
                Dependable general and hazardous waste transportation built around compliance, safety, and environmental care in Dubai.
              </p>
            </div>
          </FadeUp>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Column: Image */}
            <FadeUp delay={0.08} className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6F9] p-2">
                <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[340px]">
                  <img
                    src="/images/about1.jpg"
                    alt="Al Nouras style modern waste transportation fleet parked at a Dubai logistics facility"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </FadeUp>

            {/* Right Column: Exact Company Description */}
            <FadeUp delay={0.16} className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F6F9] p-7 sm:p-10">
                <div>
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#0B1D36] px-4 py-1.5 text-xs font-semibold tracking-wide text-white uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#7DA6E0]" aria-hidden="true" />
                    Dubai Municipality Approved
                  </div>

                  <p className="text-base leading-relaxed text-[#17191D] sm:text-lg sm:leading-relaxed">
                    {siteConfig.aboutDescription}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200 pt-6">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D36] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#315B9A]"
                  >
                    Read More About Us
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/equipments"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D36] transition-colors hover:text-[#315B9A]"
                  >
                    Explore Equipment Categories
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Section 3: Company Highlights */}
      <section className="bg-[#0B1D36] py-12 text-white sm:py-14">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.highlights.map((item) => (
              <StaggerItem key={item.id}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#315B9A] text-white">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 4: Our Services */}
      <section className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#315B9A] uppercase">
                  Comprehensive Waste Logistics
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                  Services &amp; Features
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D36] transition-colors hover:text-[#315B9A]"
              >
                View All Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeUp>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.id} className="h-full">
                <ServiceCard service={service} />
              </StaggerItem>
            ))}

            {/* 6th Balanced Corporate Dispatch Card */}
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-[#0B1D36] p-7 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#315B9A] px-3.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                    Pre-Acceptance Support
                  </span>
                  <h3 className="mt-5 text-xl font-bold leading-snug text-white">
                    Tailored Collection Schedules &amp; Compliance Guidance
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Need assistance meeting Dubai Municipality pre-acceptance requirements or planning scheduled General &amp; Hazardous waste pickups?
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#9EC1F5]"
                  >
                    Request a Custom Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Section 5: Call to Action */}
      <CTASection />

      {/* Section 6: Contact Enquiry Form */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <FadeUp className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.14em] text-[#315B9A] uppercase">
                Start a Conversation
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                Request Waste Collection &amp; Transport Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#17191D]/80">
                Complete the enquiry form with your facility details and required waste stream. Our operations coordination team will follow up regarding service scheduling and pre-acceptance steps.
              </p>

              <div className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-[#F4F6F9] p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#315B9A]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1D36]">Address</h3>
                    <p className="mt-0.5 text-sm text-[#17191D]/80">
                      {contactPlaceholders.address}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#0B1D36]">Telephone</h3>
                  {phonePairs.map((pair, pairIdx) => (
                    <div key={pairIdx} className="flex items-start gap-3.5">
                      <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#315B9A]" aria-hidden="true" />
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        {pair.map((item, idx) => (
                          <span key={item.label} className="inline-flex items-center gap-2">
                            {idx > 0 && <span className="text-slate-400">/</span>}
                            <a
                              href={item.href}
                              className="text-sm font-medium text-[#0B1D36] transition-colors hover:text-[#315B9A]"
                            >
                              {item.label}
                            </a>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-3.5">
                  <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]" />
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1D36]">WhatsApp</h3>
                    <a
                      href={whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-sm font-medium text-[#0B1D36] transition-colors hover:text-[#315B9A]"
                    >
                      {whatsapp.display}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#315B9A]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1D36]">E-mail</h3>
                    <a
                      href={contactPlaceholders.emailHref}
                      className="mt-0.5 block text-sm font-medium text-[#0B1D36] transition-colors hover:text-[#315B9A]"
                    >
                      {contactPlaceholders.email}
                    </a>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
