import PageBanner from '../components/PageBanner';
import GalleryGrid from '../components/GalleryGrid';
import CTASection from '../components/CTASection';
import { FadeUp } from '../components/Motion';
import SEO from '../components/SEO';
import galleryItems from '../data/gallery.json';

export default function Gallery() {
  return (
    <div>
      <SEO
        title="Gallery"
        description="View photographs of Al Nouras waste collection vehicles, skip loaders, hook loaders, specialized medical transport units, and steel containers operating across Dubai."
      />
      <PageBanner
        eyebrow="Operations in Focus"
        title="Operations & Fleet Gallery"
        description="A visual look at waste collection vehicles, skip and hook loader operations, specialized transport units, and industrial containment across Dubai."
        breadcrumb="Gallery"
      />

      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="border-b border-slate-200 pb-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1D36] sm:text-3xl">
                Waste Logistics Showcase
              </h2>
              <p className="mt-2 text-sm text-[#17191D]/75">
                Select any photograph to open the full-screen lightbox viewer.
              </p>
            </div>
          </FadeUp>

          <div className="mt-10">
            <GalleryGrid items={galleryItems} />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
