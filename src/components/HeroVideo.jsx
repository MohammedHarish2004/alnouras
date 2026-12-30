import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroVideoFile from '../assets/hero.mp4';
import siteConfig from '../data/siteConfig.json';
import brochure from '../assets/Al_Nouras_Brochure.pdf';

const EASE_OUT = [0.25, 0.1, 0.25, 1];

export default function HeroVideo() {
  const { heroVideo } = siteConfig;

  return (
    <section
      className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#0B1D36] text-white lg:min-h-[84vh]"
      aria-label="Al Nouras Waste Collection and Transporting Hero"
    >
      {/* Background Video from src/assets/hero.mp4 */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={heroVideoFile} type="video/mp4" />
      </video>

      {/* Deep Navy Architectural Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B1D36]/70 via-[#0B1D36]/45 to-[#0B1D36]/25"
        aria-hidden="true"
      />
      

      {/* Foreground Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE_OUT }}
          className="max-w-3xl border-l border-white/60 pl-6 sm:pl-9"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-7 bg-white/80" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.18em] text-slate-200 uppercase">
              {heroVideo.eyebrow}
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {heroVideo.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {heroVideo.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={heroVideo.primaryCta.to}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C8232C] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#A31B22]"
            >
              {heroVideo.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={brochure}
              download="Al_Nouras_Brochure.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#0B1D36]"
            >
              View Brochure
            </a>
          </div>
        </motion.div>
      </div>

      {/* Subtle Video Playback Control */}
      {/* <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
        className="absolute right-5 bottom-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#0B1D36]/65 text-white backdrop-blur-xs transition-colors hover:bg-[#C8232C]"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button> */}
    </section>
  );
}
