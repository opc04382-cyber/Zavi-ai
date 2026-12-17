import { drawing } from "../../lib/drawings";

type HowToStepListItemProps = {
  stepLiClassName: string;
  stepNumber: string;
  stepInstruction: string;
};

function HowToStepListItem({
  stepLiClassName,
  stepNumber,
  stepInstruction,
}: HowToStepListItemProps) {
  return (
    <li className={stepLiClassName}>
      <span className="rounded-full border text-cyan-300 flex items-center mt-px [display:flex] shrink-0 [align-items:center] justify-center text-[11px] text-[rgb(103_232_249/var(--tw-text-opacity,1))] [border-width:1px] border-[rgba(34,211,238,0.3)] rounded-[9999px] size-[1.25rem] focus-visible:rounded-md">
        {stepNumber}
      </span>
      <span className="text-gray-300 text-[13.5px] font-light leading-snug text-[rgb(209_213_219/var(--tw-text-opacity,1))]">
        {stepInstruction}
      </span>
    </li>
  );
}

const howToSteps: HowToStepListItemProps[] = [
  {
    stepLiClassName: "flex [display:flex] items-start gap-3",
    stepNumber: "1",
    stepInstruction: "Download Faizan Service on your PC and sign in",
  },
  {
    stepLiClassName:
      "flex [display:flex] items-start mt-[calc(.625rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.625rem*var(--tw-space-y-reverse))] gap-3",
    stepNumber: "2",
    stepInstruction: "Open Settings → Faizan Service Remote",
  },
  {
    stepLiClassName:
      "flex [display:flex] items-start mt-[calc(.625rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.625rem*var(--tw-space-y-reverse))] gap-3",
    stepNumber: "3",
    stepInstruction: "Scan the QR code with your phone",
  },
];

export function StonicInYourPocketSection() {
  return (
    <div className="relative z-10 px-4 [position:relative] [z-index:10] py-20 [padding-inline:1rem] min-[768px]:py-28">
      <div className="flex flex-col [display:flex] max-w-6xl [flex-direction:column] mx-auto gap-12 min-[1024px]:grid min-[1024px]:grid-cols-[repeat(2,minmax(0px,1fr))] min-[1024px]:items-center min-[1024px]:gap-14 min-[1280px]:gap-20">
        <div className="contents min-[1024px]:block min-[1024px]:order-2">
          <div className="order-1 max-w-xl text-center mx-auto min-[1024px]:text-left min-[1024px]:mx-0">
            <span
              className="text-cyan-400 mb-6 block text-[10px] font-medium uppercase text-[rgb(34_211_238/var(--tw-text-opacity,1))] min-[768px]:text-xs/4"
              style={{ opacity: "1", letterSpacing: "0.45em" }}
            >
              Faizan Service Remote
            </span>
            <h2
              className="text-white tracking-tight text-[1.875rem] font-medium mb-6 leading-9 [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-[3rem] min-[768px]:leading-none"
              style={{ opacity: "1", transform: "none" }}
            >
              Faizan Service, in your pocket.
            </h2>
            <p
              className="text-gray-400 text-[1rem] leading-relaxed font-light text-[rgb(156_163_175/var(--tw-text-opacity,1))] min-[768px]:text-lg/7"
              style={{ opacity: "1", transform: "none" }}
            >
              Step out, pop in your earbuds, and keep the conversation going.
              Call Faizan Service from your phone — the same character, the same
              voice, while your PC is on.
            </p>
          </div>
          <div
            className="w-full order-3 [width:100%] max-w-xl mx-auto min-[1024px]:mt-10 min-[1024px]:mx-0"
            style={{ opacity: "1", transform: "none" }}
          >
            <div className="rounded-2xl border backdrop-blur-sm bg-[rgba(255,255,255,0.02)] [border-width:1px] border-[rgba(255,255,255,0.07)] [border-radius:1rem] focus-visible:rounded-md">
              <div className="pb-6 pt-7 px-5 min-[640px]:px-8">
                <div
                  role="group"
                  aria-label="Faizan Service runs on your PC at home; you call it from your phone and talk through your earbud, anywhere."
                  className="grid items-center [display:grid] grid-cols-[auto_1.7fr_auto_0.8fr_auto] [align-items:center] gap-y-3"
                >
                  <span
                    role="img"
                    aria-label="Your PC"
                    className="text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.45)] justify-self-center text-[rgb(103_232_249/var(--tw-text-opacity,1))]"
                  >
                    <svg
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                      className="block size-[3rem] min-[640px]:size-[3.5rem] min-[1024px]:size-[4rem]"
                    >
                      <rect
                        x="9"
                        y="11"
                        width="30"
                        height="20"
                        rx="2.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 34.5h38l1.3 2.3a.8.8 0 0 1-.7 1.2H4.4a.8.8 0 0 1-.7-1.2Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        data-l2c-css=""
                        cx="39"
                        cy="11"
                        r="2.6"
                        className="fill-emerald-400 animate-pulse"
                        stroke="#05080c"
                        strokeWidth="1.6"
                      />
                    </svg>
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative mx-2 [position:relative] h-0 [margin-inline:0.5rem] min-[640px]:mx-3"
                  >
                    <span className="absolute [border-top-width:1px] [position:absolute] top-0 inset-x-0 border-dashed border-[rgba(103,232,249,0.35)]" />
                    <span
                      aria-hidden="true"
                      className="absolute w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(34,211,238,0.55)] [position:absolute] top-0 -ml-0.75 -mt-0.75 bg-[rgb(103_232_249/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] left-[3.23077%]! min-[768px]:left-[45.7692%]! focus-visible:rounded-md"
                      style={{ opacity: "0" }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_2px_rgba(34,211,238,0.55)] [position:absolute] top-0 -ml-0.75 -mt-0.75 bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] left-[46.7692%]! min-[768px]:left-[4.26923%]! focus-visible:rounded-md"
                      style={{ opacity: "0" }}
                    />
                  </span>
                  <span
                    role="img"
                    aria-label="Your phone"
                    className="text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.45)] justify-self-center text-[rgb(103_232_249/var(--tw-text-opacity,1))]"
                  >
                    <svg
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                      className="block size-[3rem] min-[640px]:size-[3.5rem] min-[1024px]:size-[4rem]"
                    >
                      <use href={drawing("svg/your-phone.svg#i")} />
                    </svg>
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative mx-2 [position:relative] h-0 [margin-inline:0.5rem] min-[640px]:mx-3"
                  >
                    <span className="absolute [border-top-width:1px] [position:absolute] top-0 inset-x-0 border-[rgba(103,232,249,0.35)]" />
                    <span
                      aria-hidden="true"
                      className="absolute w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(34,211,238,0.55)] [position:absolute] top-0 -ml-0.75 -mt-0.75 bg-[rgb(103_232_249/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] left-[3.23077%]! min-[768px]:left-[45.7308%]! focus-visible:rounded-md"
                      style={{ opacity: "0" }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_2px_rgba(34,211,238,0.55)] [position:absolute] top-0 -ml-0.75 -mt-0.75 bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] left-[46.8077%]! min-[768px]:left-[4.26923%]! focus-visible:rounded-md"
                      style={{ opacity: "0" }}
                    />
                  </span>
                  <span
                    role="img"
                    aria-label="Your earbud"
                    className="text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.45)] justify-self-center text-[rgb(103_232_249/var(--tw-text-opacity,1))]"
                  >
                    <svg
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                      className="block size-[3rem] min-[640px]:size-[3.5rem] min-[1024px]:size-[4rem]"
                    >
                      <use href={drawing("svg/your-earbud.svg#i")} />
                    </svg>
                  </span>
                  <span className="font-mono text-gray-400 col-start-1 text-center [font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation_Mono','Courier_New',monospace] text-[10px] uppercase tracking-[0.2em] text-[rgb(156_163_175/var(--tw-text-opacity,1))] min-[640px]:text-[11px]">
                    At home
                  </span>
                  <span className="font-mono text-gray-400 col-start-3 col-end-[span_3] text-center [font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation_Mono','Courier_New',monospace] text-[10px] uppercase tracking-[0.2em] text-[rgb(156_163_175/var(--tw-text-opacity,1))] min-[640px]:text-[11px]">
                    Anywhere
                  </span>
                </div>
              </div>
              <div className="[border-top-width:1px] [padding:1.25rem] border-[rgba(255,255,255,0.06)] min-[640px]:px-8">
                <p className="text-white tracking-tight mb-3 text-[14px] font-semibold [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                  How to get it
                </p>
                <ol className="space-y-2.5">
                  {howToSteps.map((item, index) => (
                    <HowToStepListItem key={index} {...item} />
                  ))}
                </ol>
              </div>
            </div>
            <p className="text-gray-500 text-[12px] mt-4 text-center [font-size:12px] leading-relaxed text-[rgb(107_114_128/var(--tw-text-opacity,1))] min-[1024px]:text-left">
              Works while your PC is on and Faizan Service is open, signed in to
              the same account. Keep the call screen open on your phone.
            </p>
          </div>
        </div>
        <div
          className="relative flex [position:relative] order-2 [display:flex] justify-center min-[1024px]:order-1"
          style={{ opacity: "1", transform: "none" }}
        >
          <div
            aria-hidden="true"
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] pointer-events-none [position:absolute] left-[50%] top-[50%] rounded-[9999px] size-[440px] min-[768px]:size-[560px] focus-visible:rounded-md"
            style={{
              background:
                "radial-gradient(circle, rgba(34, 211, 238, 0.18) 0%, rgba(34, 211, 238, 0) 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none [position:absolute] hidden [inset:0px] min-[640px]:block"
          >
            <span
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border [position:absolute] left-[50%] top-[50%] [border-width:1px] border-[rgba(103,232,249,0.07)] rounded-[9999px] focus-visible:rounded-md"
              style={{ width: "420px", height: "420px" }}
            />
            <span
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border [position:absolute] left-[50%] top-[50%] [border-width:1px] border-[rgba(103,232,249,0.07)] rounded-[9999px] focus-visible:rounded-md"
              style={{ width: "580px", height: "580px" }}
            />
          </div>
          <figure className="relative [position:relative] w-62.5 min-[1024px]:w-67.5 min-[1280px]:w-72.5">
            <div className="border bg-[#0a0a12] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.95)] ring-1 ring-inset ring-white/[0.04] bg-[rgb(10_10_18/var(--tw-bg-opacity,1))] [box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0_0_#0000)] p-1.5 [border-width:1px] border-[rgba(255,255,255,0.12)] rounded-[2.3rem] focus-visible:rounded-md">
              <div className="relative bg-black [position:relative] aspect-[1082/2402] bg-[rgb(0_0_0/var(--tw-bg-opacity,1))] rounded-[1.95rem] overflow-hidden focus-visible:rounded-md">
                <picture className="contents">
                  <source
                    type="image/webp"
                    srcSet="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/8.webp 320w"
                    sizes="(min-width: 1280px) 290px, (min-width: 1024px) 270px, 250px"
                  />
                  <img
                    src="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/stonic-remote-call-female.png"
                    alt="A call on Faizan Service Remote — a glowing female character listening, with Mute, Pocket and End buttons"
                    className="w-full object-cover object-[center_top] size-[100%]"
                    decoding="async"
                    width="1082"
                    height="2402"
                  />
                </picture>
              </div>
            </div>
            <figcaption className="mt-5 text-center">
              <p className="text-white tracking-tight mb-0.5 text-[13px] font-semibold [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                Call your character
              </p>
              <p className="text-gray-500 text-[12px] [font-size:12px] leading-snug text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
                Male or female — each in its own voice.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
