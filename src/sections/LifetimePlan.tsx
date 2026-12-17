import { drawing } from "../lib/drawings";
import { pricingConfig } from "../config/pricing";

type LifetimeOwnershipFeatureProps = {
  itemClassName: string;
  label: string;
};

function LifetimeOwnershipFeature({
  itemClassName,
  label,
}: LifetimeOwnershipFeatureProps) {
  return (
    <li className={itemClassName}>
      <span className="lt-tick rounded-full flex items-center mt-px [display:flex] shrink-0 [align-items:center] justify-center rounded-[9999px] size-[1.25rem] focus-visible:rounded-md">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white stroke-[3.5px] text-[rgb(255_255_255/var(--tw-text-opacity,1))] size-[0.75rem]"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <span className="text-gray-100 text-[15px] font-medium leading-snug text-[rgb(243_244_246/var(--tw-text-opacity,1))] [text-wrap-style:pretty] min-[640px]:text-[15.5px]">
        {label}
      </span>
    </li>
  );
}

type OwnershipDetailRowProps = {
  rowClassName: string;
  term: string;
  value: string;
};

function OwnershipDetailRow({
  rowClassName,
  term,
  value,
}: OwnershipDetailRowProps) {
  return (
    <div className={rowClassName}>
      <dt className="font-bold text-gray-500 text-[11px] [font-weight:700] uppercase tracking-[0.16em] text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
        {term}
      </dt>
      <dd className="text-white mt-2 whitespace-nowrap text-[17px] font-semibold text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
        {value}
      </dd>
    </div>
  );
}

const ownershipDetails: OwnershipDetailRowProps[] = [
  { rowClassName: "pr-5 pt-5", term: "Edition", value: "FAIZAN Gen 3" },
  {
    rowClassName:
      "[border-right-width:calc(1px_*_var(--tw-divide-x-reverse))] [border-left-width:calc(1px_*_calc(1_-_var(--tw-divide-x-reverse)))] pt-5 px-5 border-[rgba(255,255,255,0.1)]",
    term: "Payment",
    value: "FREE",
  },
  {
    rowClassName:
      "[border-right-width:calc(1px_*_var(--tw-divide-x-reverse))] [border-left-width:calc(1px_*_calc(1_-_var(--tw-divide-x-reverse)))] pt-5 px-5 border-[rgba(255,255,255,0.1)]",
    term: "Renewals",
    value: "None",
  },
];

const whatYouOwnFeatures: LifetimeOwnershipFeatureProps[] = [
  {
    itemClassName: "flex [display:flex] items-start gap-3",
    label: "All future Gen 3 updates included",
  },
  {
    itemClassName:
      "flex [display:flex] items-start mt-[calc(.5rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.5rem*var(--tw-space-y-reverse))] gap-3 min-[640px]:mt-[calc(.75rem*calc(1-var(--tw-space-y-reverse)))] min-[640px]:mb-[calc(.75rem*var(--tw-space-y-reverse))] min-[1024px]:mt-[calc(clamp(.5rem,1.25vh,.875rem)*calc(1-var(--tw-space-y-reverse)))] min-[1024px]:mb-[calc(clamp(.5rem,1.25vh,.875rem)*var(--tw-space-y-reverse))]",
    label: "New features, delivered automatically",
  },
  {
    itemClassName:
      "flex [display:flex] items-start mt-[calc(.5rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.5rem*var(--tw-space-y-reverse))] gap-3 min-[640px]:mt-[calc(.75rem*calc(1-var(--tw-space-y-reverse)))] min-[640px]:mb-[calc(.75rem*var(--tw-space-y-reverse))] min-[1024px]:mt-[calc(clamp(.5rem,1.25vh,.875rem)*calc(1-var(--tw-space-y-reverse)))] min-[1024px]:mb-[calc(clamp(.5rem,1.25vh,.875rem)*var(--tw-space-y-reverse))]",
    label: "Use it on up to 3 PCs",
  },
];

const aiFuelPlanFeatures: LifetimeOwnershipFeatureProps[] = [
  {
    itemClassName: "flex [display:flex] items-start gap-3",
    label: "FAIZAN Cloud included at no cost",
  },
  {
    itemClassName:
      "flex [display:flex] items-start mt-[calc(.5rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.5rem*var(--tw-space-y-reverse))] gap-3 min-[640px]:mt-[calc(.75rem*calc(1-var(--tw-space-y-reverse)))] min-[640px]:mb-[calc(.75rem*var(--tw-space-y-reverse))] min-[1024px]:mt-[calc(clamp(.5rem,1.25vh,.875rem)*calc(1-var(--tw-space-y-reverse)))] min-[1024px]:mb-[calc(clamp(.5rem,1.25vh,.875rem)*var(--tw-space-y-reverse))]",
    label: "Optional API key support remains configurable",
  },
];

export function LifetimePlan() {
  return (
    <section className="relative [position:relative] overflow-hidden">
      <div
        className="absolute inset-0 bg-black pointer-events-none [position:absolute] z-0 bg-[rgb(0_0_0/var(--tw-bg-opacity,1))] [inset:0px]"
        style={{ opacity: "0.5" }}
      />
      <div
        className="absolute inset-0 pointer-events-none [position:absolute] z-0 [inset:0px]"
        style={{ opacity: "0" }}
      />
      <section
        id="pricing"
        className="relative [position:relative] bg-transparent py-32 overflow-hidden"
      >
        <div className="w-full px-4 relative z-10 [position:relative] [z-index:10] [width:100%] max-w-295 mx-auto [padding-inline:1rem] min-[640px]:px-6">
          <div className="grid items-center [display:grid] grid-cols-[repeat(1,minmax(0px,1fr))] [align-items:center] gap-8 min-[1024px]:grid-cols-[560px_minmax(0px,1fr)] min-[1024px]:gap-20 min-[640px]:gap-12">
            <div className="min-[1024px]:order-2">
              <div className="text-center min-[1024px]:text-left">
                <h2
                  className="text-white text-[2.25rem] font-black leading-10 tracking-tighter text-[rgb(255_255_255/var(--tw-text-opacity,1))] [text-wrap-style:balance] min-[640px]:text-[3rem] min-[640px]:leading-none min-[768px]:text-[3.75rem] min-[1024px]:text-[4.5rem] min-[1024px]:leading-[1.02]"
                  style={{ opacity: "1", transform: "none" }}
                >
                  <span className="min-[1024px]:block">
                    Own it for lifetime.
                  </span>
                </h2>
                <p className="text-gray-100 mt-4 max-w-md text-[17px] font-semibold leading-snug text-[rgb(243_244_246/var(--tw-text-opacity,1))] [text-wrap-style:balance] mx-auto min-[640px]:mt-6 min-[1024px]:mx-0 min-[768px]:text-[1.25rem] min-[640px]:text-lg/7">
                  One payment, and the software is yours.
                </p>
                <p className="text-gray-400 mt-2 max-w-md text-[15px] font-medium leading-relaxed text-[rgb(156_163_175/var(--tw-text-opacity,1))] [text-wrap-style:balance] mx-auto min-[1024px]:max-w-lg min-[1024px]:mx-0 min-[640px]:text-base/6">
                  Run the AI on your own API keys, or use FAIZAN Cloud for free.
                </p>
                <dl
                  className="divide-x [border-top-width:1px] mt-10 hidden max-w-lg grid-cols-[repeat(3,minmax(0px,1fr))] text-left mx-auto border-[rgba(255,255,255,0.1)] min-[1024px]:mx-0 min-[640px]:grid"
                  style={{ opacity: "1", transform: "none" }}
                >
                  {ownershipDetails.map((item, index) => (
                    <OwnershipDetailRow key={index} {...item} />
                  ))}
                </dl>
              </div>
            </div>
            <div className="min-[1024px]:order-1">
              <div
                className="relative w-full [position:relative] [width:100%] max-w-140 mx-auto"
                style={{ opacity: "1", transform: "none" }}
              >
                <div data-l2c-css="" className="lt-glass">
                  <div className="relative flex flex-col p-5 [position:relative] z-1 [display:flex] h-full [flex-direction:column] [padding:1.25rem] min-[640px]:p-8 min-[1024px]:p-[clamp(1.75rem,3.6vh,2.5rem)]">
                    <div className="flex flex-wrap items-center justify-between [display:flex] [flex-wrap:wrap] [align-items:center] [justify-content:space-between] gap-x-3 gap-y-2">
                      <h3 className="text-[12px] font-bold text-blue-300 [font-size:12px] [font-weight:700] uppercase tracking-wider text-[rgb(147_197_253/var(--tw-text-opacity,1))] min-[640px]:text-[13px] min-[640px]:tracking-[0.16em] min-[380px]:tracking-widest">
                        {"Free"}
                        {" plan"}
                        <span className="text-gray-500 text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
                          {" · Gen "}
                          {"3"}
                        </span>
                      </h3>
                      <div className="rounded-full text-blue-100 font-bold text-[10px] [font-weight:700] uppercase tracking-wider text-[rgb(219_234_254/var(--tw-text-opacity,1))] bg-[image:initial] [background-position-x:initial] [background-position-y:initial] [background-size:initial] [background-repeat:initial] [background-attachment:initial] [background-origin:initial] [background-clip:initial] bg-[rgba(255,255,255,0.06)] [border-image-source:none] [border-image-slice:100%] [border-image-width:1] [border-image-outset:0] [border-image-repeat:stretch] [box-shadow:rgba(255,255,255,0.18)_0px_1px_inset] py-1 px-2.5 [border-width:1px] border-solid border-[rgba(255,255,255,0.14)] rounded-[9999px] min-[380px]:text-[11px] min-[380px]:px-3 focus-visible:rounded-md">
                        Best Value
                      </div>
                    </div>
                    <div className="flex mt-4 [display:flex] items-end gap-3 min-[640px]:mt-6 min-[1024px]:mt-[clamp(1rem,2.4vh,1.75rem)]">
                      <span className="font-bold text-white whitespace-nowrap text-[3.75rem] leading-[0.85] [font-weight:700] tracking-tighter text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[640px]:text-[5.5rem] min-[1024px]:text-[clamp(4.25rem,8.5vh,5.5rem)]">
                        {pricingConfig.currencySymbol}
                        {pricingConfig.lifetimePrice}
                      </span>
                      <span className="text-gray-400 text-[1rem] leading-6 font-medium text-[rgb(156_163_175/var(--tw-text-opacity,1))] min-[640px]:text-lg/7">
                        {pricingConfig.billingLabel}
                      </span>
                    </div>
                    <p className="items-center gap-2 text-gray-200 mt-4 inline-flex [align-items:center] text-[15px] font-semibold text-[rgb(229_231_235/var(--tw-text-opacity,1))] [gap:0.5rem] min-[640px]:mt-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-blue-400 shrink-0 text-[rgb(96_165_250/var(--tw-text-opacity,1))] size-[1rem]"
                      >
                        <use href={drawing("svg/graphic-3.svg#i")} />
                      </svg>
                      100% free. No payment required.
                    </p>
                    <div className="mt-5 min-[640px]:mt-7 min-[1024px]:mt-[clamp(1.25rem,2.8vh,2rem)]">
                      <button
                        aria-disabled="false"
                        className="lt-btn group relative flex items-center justify-between w-full rounded-2xl pr-1.5 pl-7 [position:relative] [display:flex] [width:100%] [align-items:center] [justify-content:space-between] py-1.5 [border-radius:1rem] overflow-hidden focus-visible:rounded-md"
                      >
                        <span className="text-white font-bold pr-2 text-[16px] [font-weight:700] uppercase leading-tight tracking-wide text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                          {pricingConfig.primaryCta}
                        </span>
                        <div className="flex items-center group-hover:translate-x-0.5 bg-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.18)] [display:flex] [align-items:center] justify-center bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:transform] ease-in-out duration-150 rounded-xl size-[3rem] focus-visible:rounded-md [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-blue-600 text-[rgb(37_99_235/var(--tw-text-opacity,1))] size-[1.25rem]"
                          >
                            <use href={drawing("svg/graphic.svg#i")} />
                          </svg>
                        </div>
                      </button>
                    </div>
                    <div
                      aria-hidden="true"
                      className="from-white/[0.02] via-white/[0.16] to-white/[0.02] mt-5 h-px bg-[linear-gradient(to_right,var(--tw-gradient-stops))] min-[640px]:mt-8 min-[1024px]:mt-[clamp(1.25rem,3vh,2rem)]"
                    />
                    <div className="pt-4 min-[640px]:pt-7 min-[1024px]:pt-[clamp(1rem,2.6vh,1.75rem)]">
                      <div>
                        <p className="text-[12px] font-bold text-gray-400 [font-size:12px] [font-weight:700] uppercase tracking-[0.14em] text-[rgb(156_163_175/var(--tw-text-opacity,1))]">
                          What you own
                        </p>
                        <ul className="space-y-2 sm:space-y-3 lg:space-y-[clamp(0.5rem,1.25vh,0.875rem)] mt-3 min-[640px]:mt-4">
                          {whatYouOwnFeatures.map((item, index) => (
                            <LifetimeOwnershipFeature key={index} {...item} />
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 min-[640px]:mt-6 min-[1024px]:mt-[clamp(1rem,2.2vh,1.5rem)]">
                        <p className="text-[12px] font-bold text-gray-400 [font-size:12px] [font-weight:700] uppercase tracking-[0.14em] text-[rgb(156_163_175/var(--tw-text-opacity,1))]">
                          AI fuel
                        </p>
                        <ul className="space-y-2 sm:space-y-3 lg:space-y-[clamp(0.5rem,1.25vh,0.875rem)] mt-3 min-[640px]:mt-4">
                          {aiFuelPlanFeatures.map((item, index) => (
                            <LifetimeOwnershipFeature key={index} {...item} />
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="rounded-2xl mt-5 bg-[linear-gradient(rgba(255,255,255,0.055),rgba(255,255,255,0.02))] [background-position-x:initial] [background-position-y:initial] [background-size:initial] [background-repeat:initial] [background-attachment:initial] [background-origin:initial] [background-clip:initial] bg-[initial] [border-image-source:none] [border-image-slice:100%] [border-image-width:1] [border-image-outset:0] [border-image-repeat:stretch] [box-shadow:rgba(255,255,255,0.08)_0px_1px_inset] p-4 [border-width:1px] border-solid border-[rgba(255,255,255,0.08)] [border-radius:1rem] min-[640px]:mt-7 min-[640px]:p-5 min-[1024px]:mt-[clamp(1.25rem,2.8vh,1.75rem)] focus-visible:rounded-md">
                      <p className="text-[12px] font-bold text-gray-400 [font-size:12px] [font-weight:700] uppercase tracking-[0.14em] text-[rgb(156_163_175/var(--tw-text-opacity,1))]">
                        {"Support & community"}
                      </p>
                      <ul className="space-y-2 sm:space-y-3 lg:space-y-[clamp(0.5rem,1.25vh,0.875rem)] mt-3 min-[640px]:mt-4">
                        <li className="flex [display:flex] items-start gap-3">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-blue-400 mt-px shrink-0 text-[rgb(96_165_250/var(--tw-text-opacity,1))] size-[1.25rem]"
                          >
                            <use href={drawing("svg/graphic-4.svg#i")} />
                          </svg>
                          <span className="text-gray-100 text-[15px] font-medium leading-snug text-[rgb(243_244_246/var(--tw-text-opacity,1))] [text-wrap-style:pretty]">
                            VIP WhatsApp community
                            <span className="hidden min-[640px]:inline">
                              {" for updates & announcements"}
                            </span>
                          </span>
                        </li>
                        <li className="flex [display:flex] items-start mt-[calc(.5rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.5rem*var(--tw-space-y-reverse))] gap-3 min-[640px]:mt-[calc(.75rem*calc(1-var(--tw-space-y-reverse)))] min-[640px]:mb-[calc(.75rem*var(--tw-space-y-reverse))] min-[1024px]:mt-[calc(clamp(.5rem,1.25vh,.875rem)*calc(1-var(--tw-space-y-reverse)))] min-[1024px]:mb-[calc(clamp(.5rem,1.25vh,.875rem)*var(--tw-space-y-reverse))]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-blue-400 mt-px shrink-0 text-[rgb(96_165_250/var(--tw-text-opacity,1))] size-[1.25rem]"
                          >
                            <use href={drawing("svg/whitespace-2.svg#i")} />
                          </svg>
                          <span className="text-gray-100 text-[15px] font-medium leading-snug text-[rgb(243_244_246/var(--tw-text-opacity,1))] [text-wrap-style:pretty]">
                            Direct WhatsApp support
                            <span className="hidden min-[640px]:inline">
                              {" from our team"}
                            </span>
                          </span>
                        </li>
                        <li className="flex [display:flex] items-start mt-[calc(.5rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.5rem*var(--tw-space-y-reverse))] gap-3 min-[640px]:mt-[calc(.75rem*calc(1-var(--tw-space-y-reverse)))] min-[640px]:mb-[calc(.75rem*var(--tw-space-y-reverse))] min-[1024px]:mt-[calc(clamp(.5rem,1.25vh,.875rem)*calc(1-var(--tw-space-y-reverse)))] min-[1024px]:mb-[calc(clamp(.5rem,1.25vh,.875rem)*var(--tw-space-y-reverse))]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-blue-400 mt-px shrink-0 text-[rgb(96_165_250/var(--tw-text-opacity,1))] size-[1.25rem]"
                          >
                            <use href={drawing("svg/graphic-5.svg#i")} />
                          </svg>
                          <span className="text-gray-100 text-[15px] font-medium leading-snug text-[rgb(243_244_246/var(--tw-text-opacity,1))] [text-wrap-style:pretty]">
                            <span className="hidden min-[640px]:inline">
                              {"Step-by-step "}
                            </span>
                            API setup video inside the app
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="from-white/[0.2] to-white/[0.06] mt-8 bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] p-px rounded-3xl min-[640px]:mt-16 min-[1024px]:mt-20 focus-visible:rounded-md"
            style={{ opacity: "1", transform: "none" }}
          >
            <div className="flex flex-col from-[#1a1a1d] to-[#131315] [display:flex] [flex-direction:column] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] p-6 rounded-[calc(-1px+1.5rem)] gap-6 min-[768px]:flex-row min-[768px]:items-center min-[768px]:gap-10 min-[640px]:p-8 focus-visible:rounded-md">
              <div className="flex min-w-0 [display:flex] [min-width:0px] flex-[1_1_0%] items-start gap-5">
                <div className="rounded-2xl border border-white/10 items-center hidden shrink-0 [align-items:center] justify-center bg-[rgba(255,255,255,0.05)] [border-width:1px] border-[rgba(255,255,255,0.1)] [border-radius:1rem] size-[3.5rem] min-[640px]:flex focus-visible:rounded-md">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-gray-200 text-[rgb(229_231_235/var(--tw-text-opacity,1))] size-[1.5rem]"
                  >
                    <use href={drawing("svg/graphic-6.svg#i")} />
                  </svg>
                </div>
                <div className="min-w-0 [min-width:0px]">
                  <div className="flex flex-wrap items-center [display:flex] [flex-wrap:wrap] [align-items:center] gap-x-3 gap-y-2">
                    <h3 className="font-bold text-white tracking-tight text-[1.25rem] [font-weight:700] leading-7 [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[640px]:text-2xl/8">
                      FAIZAN Cloud
                    </h3>
                    <span className="rounded-full border text-[12px] text-gray-300 [font-size:12px] font-semibold text-[rgb(209_213_219/var(--tw-text-opacity,1))] py-0.5 px-2.5 [border-width:1px] border-[rgba(255,255,255,0.15)] rounded-[9999px] focus-visible:rounded-md">
                      Optional add-on
                    </span>
                  </div>
                  <p className="text-gray-400 mt-2 text-[15px] font-medium leading-relaxed text-[rgb(156_163_175/var(--tw-text-opacity,1))] [text-wrap-style:pretty]">
                    {
                      "Prefer not to set up API keys? We run the AI for you with a free plan."
                    }{" "}
                    {"Current public pricing is fully FREE."}
                  </p>
                </div>
              </div>
              <a
                className="group items-center justify-between gap-4 w-full border transition-colors inline-flex [width:100%] shrink-0 [align-items:center] [justify-content:space-between] bg-[rgba(255,255,255,0.06)] pr-1 pl-5 py-1 [border-width:1px] border-[rgba(255,255,255,0.15)] rounded-xl [gap:1rem] min-[768px]:w-auto focus-visible:rounded-md hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.25)]"
                href="https://stonicai.com/cloud"
              >
                <span className="text-white font-bold tracking-tight text-[14px] [font-weight:700] uppercase [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                  {pricingConfig.secondaryCta}
                </span>
                <span className="flex items-center group-hover:translate-x-0.5 [display:flex] [align-items:center] justify-center bg-[rgba(255,255,255,0.1)] [transition-property:transform] ease-in-out duration-150 rounded-lg size-[2.5rem] focus-visible:rounded-md [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white text-[rgb(255_255_255/var(--tw-text-opacity,1))] size-[18px]"
                  >
                    <use href={drawing("svg/graphic.svg#i")} />
                  </svg>
                </span>
              </a>
            </div>
          </div>
          <p className="text-gray-400 mt-10 max-w-4xl text-center text-[13px] leading-relaxed text-[rgb(156_163_175/var(--tw-text-opacity,1))] [text-wrap-style:balance] mx-auto">
            {"All plans are Generation 3."}{" "}
            {
              "Current price configuration is set to FREE and can be updated later through admin-managed pricing settings. "
            }
            <a
              className="text-gray-400 hover:text-white text-[rgb(156_163_175/var(--tw-text-opacity,1))] underline underline-offset-2 hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
              href="https://stonicai.com/terms#licence"
            >
              Full terms
            </a>
          </p>
        </div>
      </section>
    </section>
  );
}
