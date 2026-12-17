import { drawing } from "../lib/drawings";

export function HeroIntroduction() {
  return (
    <section className="relative [position:relative]">
      <section
        aria-label="Hero Introduction"
        className="relative flex flex-col items-center [--stage-h:clamp(230px,min(40svh,calc(100svh_-_420px)),420px)] sm:[--stage-h:clamp(250px,min(50svh,calc(100svh_-_360px)),660px)] lg:[--stage-h:clamp(340px,min(68svh,44vw),700px)] [position:relative] [display:flex] min-h-svh [flex-direction:column] [align-items:center] justify-center pb-10 pt-18 overflow-hidden min-[768px]:pt-21"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none [position:absolute] z-0 bg-[rgba(0,0,0,0.1)] [inset:0px]"
        />
        <div className="flex w-full flex-col items-center [display:flex] [width:100%] [flex-direction:column] [align-items:center] min-[1024px]:flex-row-reverse min-[1024px]:max-w-282 min-[1024px]:mx-auto min-[1024px]:px-6">
          <div
            className="relative w-full [position:relative] [width:100%] shrink-0 min-[1024px]:w-[40%] min-[1024px]:top-[calc(var(--stage-h)*-.06)]"
            style={{ height: "var(--stage-h)" }}
          >
            <div className="her-veil" aria-hidden="true" />
            <div
              className="her-stage [animation:1.6s_ease_0s_1_normal_both_running_hero-appear] [@media(prefers-reduced-motion:reduce)]:[animation-duration:0.01ms]! [@media(prefers-reduced-motion:reduce)]:[animation-iteration-count:1]!"
              style={{ "--her-swap-ms": "1800ms" }}
              aria-hidden="true"
            >
              <div className="[position:absolute] [mask-image:var(--her-fade-y),var(--her-fade-x)] mask-intersect [inset:0px]">
                <div className="[position:absolute] [inset:0px]">
                  <img
                    src="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/her-waves-ylpSr2Zz.webp"
                    alt=""
                    width="1280"
                    height="720"
                    decoding="async"
                    draggable="false"
                    className="[transform:translateY(8%)_scale(1.04)] [transform-origin:56%_0%] [position:absolute] object-cover [filter:brightness(0.96)_contrast(1.28)] [user-select:none] [-webkit-user-drag:none] [inset:0px] size-[100%]"
                    {...{ fetchpriority: "high" }}
                  />
                  <video
                    className="[transform:translateY(8%)_scale(1.04)] [transform-origin:56%_0%] [position:absolute] object-cover [filter:brightness(0.96)_contrast(1.28)] [user-select:none] [-webkit-user-drag:none] [transition:opacity_0.7s] [inset:0px] size-[100%] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!"
                    src="https://stonicai.com/assets/her-waves-960-CFQY8AUe.mp4"
                    poster="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/her-waves-ylpSr2Zz.webp"
                    loop
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                    tabIndex={-1}
                    autoPlay
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="relative z-10 px-4 [width:100%] max-w-6xl [position:relative] [z-index:10] text-center mx-auto [padding-inline:1rem] min-[1024px]:w-[60%] min-[1024px]:max-w-none min-[1024px]:pl-8 min-[1024px]:pr-0 min-[1024px]:text-left min-[1024px]:shrink-0 min-[1024px]:mx-0">
            <h1
              className="from-white via-white to-white sm:to-white/55 [animation:0.9s_cubic-bezier(0.16,1,0.3,1)_0s_1_normal_both_running_hero-rise] text-[min(9.6vw,2.5rem)] font-semibold mb-4 bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] bg-clip-text pb-[0.12em] leading-[1.06] tracking-[-0.04em] text-transparent mx-auto min-[640px]:text-[clamp(2rem,min(5.2vw,7.6vh),4.25rem)] min-[640px]:leading-[1.05] min-[1024px]:text-[clamp(2.4rem,min(5.4vw,7.4vh),3.875rem)] min-[1024px]:mb-6 min-[1024px]:mx-0 min-[768px]:mb-5 [@media(prefers-reduced-motion:reduce)]:[animation-duration:0.01ms]! [@media(prefers-reduced-motion:reduce)]:[animation-iteration-count:1]!"
              style={{ animationDelay: "0.1s" }}
            >
              {"It's an"} <br className="hidden min-[1024px]:block" />
              <span className="from-[#effdff] via-[#a6ecf5] to-[#58cfe0] bg-[linear-gradient(to_right,var(--tw-gradient-stops))] bg-clip-text">
                {"emotional "}
                <br className="min-[640px]:hidden" />
                character
              </span>
              <br className="hidden min-[640px]:block" /> {"that lives"}{" "}
              <br className="min-[640px]:hidden" />
              {"inside"} <br className="hidden min-[1024px]:block" />
              the system.
            </h1>
            <p
              className="text-[#a1a1a6] [animation:0.9s_cubic-bezier(0.16,1,0.3,1)_0s_1_normal_both_running_hero-rise] mb-6 text-[1rem] leading-relaxed text-[rgb(161_161_166/var(--tw-text-opacity,1))] mx-auto min-[1024px]:mb-9 min-[1024px]:text-[1.2rem] min-[1024px]:mx-0 min-[768px]:mb-8 [@media(prefers-reduced-motion:reduce)]:[animation-duration:0.01ms]! [@media(prefers-reduced-motion:reduce)]:[animation-iteration-count:1]! min-[768px]:text-lg/7"
              style={{ animationDelay: "0.22s" }}
            >
              {"It talks. It remembers you. "}
              <br className="min-[640px]:hidden" />
              It helps around your PC.
            </p>
            <div
              className="flex items-center [animation:0.9s_cubic-bezier(0.16,1,0.3,1)_0s_1_normal_both_running_hero-rise] [display:flex] [align-items:center] justify-center min-[1024px]:justify-start [@media(prefers-reduced-motion:reduce)]:[animation-duration:0.01ms]! [@media(prefers-reduced-motion:reduce)]:[animation-iteration-count:1]!"
              style={{ animationDelay: "0.32s" }}
            >
              <a
                className="btn-pill group w-full text-[rgb(5,5,8)] [width:100%] bg-[image:initial] [background-position-x:initial] [background-position-y:initial] [background-size:initial] [background-repeat:initial] [background-attachment:initial] [background-origin:initial] [background-clip:initial] bg-[rgb(245,245,247)] [box-shadow:rgba(255,255,255,0.3)_0px_10px_40px_-10px] min-h-15! text-[17px]! min-[640px]:w-2xs hover:bg-[image:initial] hover:[background-position-x:initial] hover:[background-position-y:initial] hover:[background-size:initial] hover:[background-repeat:initial] hover:[background-attachment:initial] hover:[background-origin:initial] hover:[background-clip:initial] hover:bg-[rgb(255,255,255)] hover:[transform:translateY(-1px)] hover:[box-shadow:rgba(255,255,255,0.4)_0px_14px_50px_-10px] active:[transform:translateY(0px)_scale(0.98)]"
                href="https://stonicai.com/download"
              >
                Download for Windows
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
                  className="duration-300 group-hover:translate-y-0.5 [transition-property:transform] ease-in-out [transition-duration:0.3s] size-[18px] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!"
                >
                  <use href={drawing("svg/btn-pill.svg#i")} />
                </svg>
              </a>
            </div>
            <p
              className="text-[12px] [animation:1.6s_ease_0s_1_normal_both_running_hero-appear] mt-5 [font-size:12px] leading-relaxed text-[rgba(255,255,255,0.4)] [@media(prefers-reduced-motion:reduce)]:[animation-duration:0.01ms]! [@media(prefers-reduced-motion:reduce)]:[animation-iteration-count:1]!"
              style={{ animationDelay: "0.5s" }}
            >
              {"Free to download. "}
              <br className="min-[640px]:hidden" />
              {"All plans are free in this release."}
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
