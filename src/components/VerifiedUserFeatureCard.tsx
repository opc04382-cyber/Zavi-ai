import { drawing } from '../lib/drawings';

export type VerifiedUserFeatureCardProps = {
  quoteText: string;
  testimonialText: string;
  showStarRow?: boolean;
  showAltStarRow?: boolean;
};

export function VerifiedUserFeatureCard({ quoteText, testimonialText, showStarRow, showAltStarRow }: VerifiedUserFeatureCardProps) {
  return (
    <div data-l2c-css="" className="flex-shrink-0 w-[280px] md:w-[350px] p-5 md:p-6 rounded-2xl border transition-all duration-500 group mx-2 md:mx-3 flex flex-col justify-between bg-[#0A0A0A] border-cyan-500/15 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(0,212,255,0.08)]">
      <div>
        <div className="flex items-center justify-between mb-4 [display:flex] [align-items:center] [justify-content:space-between]">
          <div className="flex items-center [display:flex] [align-items:center] gap-3">
            <div className="rounded-full flex items-center font-bold text-white shadow-lg [display:flex] [align-items:center] justify-center bg-[rgba(6,182,212,0.2)] text-[10px] [font-weight:700] text-[rgb(255_255_255/var(--tw-text-opacity,1))] rounded-[9999px] size-[2rem] focus-visible:rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 text-[rgb(34_211_238/var(--tw-text-opacity,1))] size-[1rem]">
                <use href={drawing("svg/graphic-2.svg#i")} />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-white text-[0.75rem] [font-weight:700] leading-4 text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                Verified User
              </h4>
              <p className="text-[10px] text-[rgba(255,255,255,0.4)]">{quoteText}</p>
            </div>
          </div>
        </div>
        <p className="mb-6 text-[14px] font-light italic leading-relaxed text-[rgba(255,255,255,0.8)]">
          {"\""}
          {testimonialText}
          {"\""}
        </p>
      </div>
      {showStarRow && (
        <div data-l2c-css="" className="flex flex-wrap items-center justify-between gap-2 mt-auto">
          <div className="flex [display:flex] gap-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
          </div>
          <div data-l2c-css="" className="flex items-center gap-2 ml-auto">
            <div className="flex items-center rounded-full border [display:flex] [align-items:center] whitespace-nowrap bg-[rgba(255,255,255,0.03)] py-1 px-2 [border-width:1px] border-[rgba(255,255,255,0.05)] rounded-[9999px] gap-1.5 focus-visible:rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 text-[rgb(34_211_238/var(--tw-text-opacity,1))] size-[0.75rem]">
                <use href={drawing("svg/graphic-2.svg#i")} />
              </svg>
              <span className="font-bold text-[9px] [font-weight:700] uppercase tracking-wider text-[rgba(255,255,255,0.3)]">
                In-App
              </span>
            </div>
          </div>
        </div>
      )}
      {showAltStarRow && (
        <div className="flex flex-wrap items-center justify-between gap-2 mt-auto [margin-top:auto] [display:flex] [flex-wrap:wrap] [align-items:center] [justify-content:space-between] [gap:0.5rem]">
          <div className="flex [display:flex] gap-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]">
              <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
            </svg>
          </div>
          <div data-l2c-css="" className="flex items-center gap-2 ml-auto">
            <div className="flex items-center rounded-full border [display:flex] [align-items:center] whitespace-nowrap bg-[rgba(255,255,255,0.03)] py-1 px-2 [border-width:1px] border-[rgba(255,255,255,0.05)] rounded-[9999px] gap-1.5 focus-visible:rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 text-[rgb(34_211_238/var(--tw-text-opacity,1))] size-[0.75rem]">
                <use href={drawing("svg/graphic-2.svg#i")} />
              </svg>
              <span className="font-bold text-[9px] [font-weight:700] uppercase tracking-wider text-[rgba(255,255,255,0.3)]">
                In-App
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
