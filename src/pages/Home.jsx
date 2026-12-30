import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, PhoneCall } from 'lucide-react';
import HeroVideo from '../components/HeroVideo';
import ServiceCard from '../components/ServiceCard';
import ServiceProcess from '../components/ServiceProcess';
import EquipmentShowcase from '../components/EquipmentShowcase';
import WhyChooseSection from '../components/WhyChooseSection';
import CTASection from '../components/CTASection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactForm from '../components/ContactForm';
import { CountUpValue, FadeUp, StaggerContainer, StaggerItem } from '../components/Motion';
import SEO from '../components/SEO';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { getPhonePairs, getWhatsAppDetails } from '../utils/whatsapp';
import services from '../data/services.json';
import siteConfig from '../data/siteConfig.json';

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

      {/* Section 1: Full-Bleed Video Hero */}
      <HeroVideo />

      {/* Section 2: Centered Brief About Us with Oversized Watermark + Count-Up Stat Strip */}
      <section className="relative overflow-hidden bg-white pt-20 pb-14 sm:pt-24 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="relative mx-auto max-w-4xl text-center">
              {/* Oversized Faint Background Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[0.14em] whitespace-nowrap text-slate-100 uppercase select-none sm:text-7xl lg:text-8xl"
              >
                AL NOURAS
              </span>

              <div className="relative z-10">
                <p className="text-xs font-bold tracking-[0.18em] text-[#0B1D36] uppercase">
                  Brief About Us
                </p>
                <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl lg:text-5xl">
                  What We Are
                </h2>

                <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#17191D]/80 sm:text-lg sm:leading-relaxed">
                  {siteConfig.aboutDescription}
                </p>

                <div className="mt-8">
                  <Link
                    to="/about"
                    className="inline-block border-b-2 border-[#C8232C] pb-1 text-xs font-bold tracking-[0.14em] text-[#C8232C] uppercase transition-colors hover:border-[#0B1D36] hover:text-[#0B1D36]"
                  >
                    Know More About Us
                  </Link>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Divided Horizontal Count-Up Stat Strip */}
          <StaggerContainer className="mt-14 grid grid-cols-2 divide-y divide-slate-200 border-t border-b border-slate-200 sm:mt-16 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {siteConfig.aboutStats.map((stat) => (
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

      {/* Section 3: Split Editorial Header + Core Services Grid */}
      <section className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-7 bg-[#0B1D36]" aria-hidden="true" />
                  <p className="text-xs font-bold tracking-[0.16em] text-[#0B1D36] uppercase">
                    Our Core Services
                  </p>
                </div>
                <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl lg:text-5xl">
                  Services &amp; Features
                </h2>
              </div>

              <div className="lg:col-span-6">
                <p className="text-base leading-relaxed text-[#17191D]/80">
                  From scheduled commercial and industrial pickups to compliant medical, pharmaceutical, and hazardous waste disposal, every service is handled with safety, precision, and environmental care.
                </p>
                <div className="mt-4">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#C8232C] transition-colors hover:text-[#0B1D36]"
                  >
                    View All Services
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </FadeUp>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.id} className="h-full">
                <ServiceCard service={service} />
              </StaggerItem>
            ))}

            {/* 6th Balanced Dark Navy Card with Red CTA Button */}
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-[#0B1D36] p-7 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#C8232C] px-3.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                    Pre-Acceptance Support
                  </span>
                  <h3 className="mt-5 text-xl font-bold leading-snug text-white">
                    Tailored Collection Schedules &amp; Compliance Guidance
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Need assistance meeting Dubai Municipality pre-acceptance requirements or planning scheduled General &amp; Hazardous waste pickups?
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C8232C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A31B22]"
                  >
                    Request a Custom Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>

          <div className="mt-14">
            <ServiceProcess />
          </div>
        </div>
      </section>

      {/* Section 4: Split Overlap Featured Equipments Showcase */}
      <EquipmentShowcase />

      {/* Section 5: Why Choose Us — 6 Photo-Backed Cards */}
      <WhyChooseSection />

      {/* Section 6: Full-Bleed Photographic CTA Banner */}
      <CTASection />

      {/* Section 7: Testimonials Carousel */}
      <TestimonialsSection />

      {/* Section 8: Contact Enquiry Form */}
      <section className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <FadeUp className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#0B1D36]" aria-hidden="true" />
                <p className="text-xs font-bold tracking-[0.14em] text-[#0B1D36] uppercase">
                  Start a Conversation
                </p>
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                Request Waste Collection &amp; Transport Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#17191D]/80">
                Complete the enquiry form with your facility details and required waste stream. Our operations coordination team will follow up regarding service scheduling and pre-acceptance steps.
              </p>

              <div className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C8232C]" aria-hidden="true" />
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
                      <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#C8232C]" aria-hidden="true" />
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        {pair.map((item, idx) => (
                          <span key={item.label} className="inline-flex items-center gap-2">
                            {idx > 0 && <span className="text-slate-400">/</span>}
                            <a
                              href={item.href}
                              className="text-sm font-medium text-[#0B1D36] transition-colors hover:text-[#C8232C]"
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
                      className="mt-0.5 block text-sm font-medium text-[#0B1D36] transition-colors hover:text-[#C8232C]"
                    >
                      {whatsapp.display}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C8232C]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1D36]">E-mail</h3>
                    <a
                      href={contactPlaceholders.emailHref}
                      className="mt-0.5 block text-sm font-medium text-[#0B1D36] transition-colors hover:text-[#C8232C]"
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
