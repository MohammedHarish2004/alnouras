import siteConfig from '../data/siteConfig.json';
import { FadeUp, StaggerContainer, StaggerItem } from './Motion';

export default function ServiceProcess({ dark = false }) {
  return (
    <div className={dark ? 'text-white' : 'text-[#0B1D36]'}>
      <FadeUp>
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C8232C]" aria-hidden="true" />
              <p className="text-xs font-bold tracking-[0.16em] text-[#C8232C] uppercase">
                How It Works
              </p>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1D36] sm:text-3xl">
              Our Service Process
            </h3>
          </div>
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Simple &bull; Scheduled &bull; Compliant
          </p>
        </div>
      </FadeUp>

      <StaggerContainer
        staggerDelay={0.14}
        className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        {siteConfig.serviceProcess.map((item) => (
          <StaggerItem key={item.step}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#0B1D36]">
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1D36] text-xs font-extrabold text-white">
                  {item.step}
                </span>
                <h4 className="mt-4 text-base font-bold text-[#0B1D36]">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#17191D]/80">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 h-1 w-8 rounded-full bg-[#C8232C]" aria-hidden="true" />
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
