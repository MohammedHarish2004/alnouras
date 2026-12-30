import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ContactForm from '../components/ContactForm';
import CTASection from '../components/CTASection';
import { FadeUp } from '../components/Motion';
import SEO from '../components/SEO';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { getPhonePairs, getWhatsAppDetails } from '../utils/whatsapp';
import siteConfig from '../data/siteConfig.json';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('service') || '';
  const { contactPlaceholders } = siteConfig;
  const phonePairs = getPhonePairs(contactPlaceholders.phone);
  const whatsapp = getWhatsAppDetails(contactPlaceholders.whatsapp);

  const infoItems = [
    {
      key: 'address',
      icon: MapPin,
      label: 'Address',
      value: contactPlaceholders.address,
    },
    ...phonePairs.map((pair, idx) => ({
      key: `phone-${idx}`,
      icon: Phone,
      label: idx === 0 ? 'Phone' : 'Telephone',
      pair,
    })),
    {
      key: 'whatsapp',
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      value: whatsapp.display,
      href: whatsapp.href,
      external: true,
    },
    {
      key: 'email',
      icon: Mail,
      label: 'E-mail',
      value: contactPlaceholders.email,
      href: contactPlaceholders.emailHref,
    },
    {
      key: 'hours',
      icon: Clock,
      label: 'Operating Hours',
      value: contactPlaceholders.hours,
    },
  ];

  return (
    <div>
      <SEO
        title="Contact Us"
        description="Contact Al Nouras Waste Collection & Transporting LLC in Dubai, UAE by phone (+9714 333171/3338339/3336622/3331606), email (info@alnouras.com), or online quotation request form."
      />
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Reach out to discuss waste collection schedules, pre-acceptance requirements, or a customized quotation for your Dubai facility."
        breadcrumb="Contact"
      />

      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Contact Info */}
            <FadeUp className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-xs font-bold tracking-[0.14em] text-[#315B9A] uppercase">
                  Corporate Office
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0B1D36]">
                  {siteConfig.fullLegalName}
                </h2>
                <p className="mt-2 text-sm text-[#17191D]/75">
                  Serving businesses, industrial zones, healthcare facilities, and residential communities across Dubai, United Arab Emirates.
                </p>

                <div className="mt-6 space-y-5 border-t border-slate-100 pt-6">
                  {infoItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.key} className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F9] text-[#0B1D36]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="w-full">
                          <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                            {item.label}
                          </p>
                          {item.pair ? (
                            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                              {item.pair.map((phoneItem, idx) => (
                                <span key={phoneItem.label} className="inline-flex items-center gap-2">
                                  {idx > 0 && <span className="text-slate-400">/</span>}
                                  <a
                                    href={phoneItem.href}
                                    className="text-sm font-medium text-[#0B1D36] transition-colors hover:text-[#315B9A]"
                                  >
                                    {phoneItem.label}
                                  </a>
                                </span>
                              ))}
                            </div>
                          ) : item.href ? (
                            <a
                              href={item.href}
                              {...(item.external
                                ? { target: '_blank', rel: 'noopener noreferrer' }
                                : {})}
                              className="mt-0.5 block text-sm font-medium text-[#0B1D36] break-all transition-colors hover:text-[#315B9A]"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="mt-0.5 text-sm font-medium text-[#0B1D36]">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </FadeUp>

            {/* Right Column: Contact Form */}
            <FadeUp delay={0.12} className="lg:col-span-7">
              <div className="mb-6">
                <p className="text-xs font-bold tracking-[0.14em] text-[#315B9A] uppercase">
                  Send an Enquiry
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0B1D36] sm:text-3xl">
                  Request a Waste Management Quotation
                </h2>
                <p className="mt-2 text-sm text-[#17191D]/75">
                  Provide your contact information and service requirements below.
                </p>
              </div>

              <ContactForm key={defaultService} defaultService={defaultService} />
            </FadeUp>
          </div>

          {/* Full-Width Map Row Below */}
          <FadeUp delay={0.16} className="mt-12">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#0B1D36] px-6 py-3.5 text-white">
                <span className="text-xs font-bold tracking-wider uppercase">
                  Al Nouras Waste Collection &amp; Transporting — Dubai, UAE
                </span>
              </div>
              <div className="relative h-[360px] w-full bg-slate-100 sm:h-[420px] lg:h-[460px]">
                <iframe
                  title="Al Nouras Waste Collection and Transporting Main Office Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.988756268795!2d55.3421836!3d25.169857499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f67424e120fc1%3A0xede293d3ffd315c!2sAl%20Nouras%20Waste%20Collection%20and%20Transporting%20(Main%20Office)!5e0!3m2!1sen!2sae!4v1796975139311!5m2!1sen!2sae"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
