import { drawing } from "../lib/drawings";

type FooterLinkItemProps = {
  linkHref: string;
  linkLabel: string;
};

function FooterLinkItem({ linkHref, linkLabel }: FooterLinkItemProps) {
  return (
    <li className="mt-[calc(.375rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.375rem*var(--tw-space-y-reverse))]">
      <a
        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
        href={linkHref}
      >
        {linkLabel}
      </a>
    </li>
  );
}

const productNavLinks: FooterLinkItemProps[] = [
  {
    linkHref: "https://stonicai.com/ai-character-for-pc",
    linkLabel: "AI Character for PC",
  },
  { linkHref: "https://stonicai.com/pricing", linkLabel: "Pricing" },
  { linkHref: "#pricing", linkLabel: "FAIZAN Cloud" },
  { linkHref: "https://stonicai.com/download", linkLabel: "Download" },
  { linkHref: "https://stonicai.com/releases", linkLabel: "Releases" },
  { linkHref: "https://stonicai.com/changelog", linkLabel: "Changelog" },
];

const resourceNavLinks: FooterLinkItemProps[] = [
  { linkHref: "https://stonicai.com/compare", linkLabel: "Compare" },
  {
    linkHref: "https://stonicai.com/compare/copilot-alternative",
    linkLabel: "Copilot Alternative",
  },
  {
    linkHref: "https://stonicai.com/compare/stonic-ai-vs-cortana",
    linkLabel: "Cortana Replacement",
  },
  {
    linkHref: "https://stonicai.com/ai-assistant-urdu-hindi",
    linkLabel: "Urdu / Hindi",
  },
  {
    linkHref: "https://stonicai.com/blog/stonic-ai-for-android-and-iphone",
    linkLabel: "Android and iPhone",
  },
  { linkHref: "#pricing", linkLabel: "Is FAIZAN Free?" },
];

const legalNavLinks: FooterLinkItemProps[] = [
  { linkHref: "https://stonicai.com/privacy", linkLabel: "Privacy" },
  { linkHref: "https://stonicai.com/refund", linkLabel: "Refund" },
  { linkHref: "https://stonicai.com/delivery", linkLabel: "Delivery" },
];

export function Footer() {
  return (
    <div className="relative bg-black [position:relative] bg-[rgb(0_0_0/var(--tw-bg-opacity,1))]">
      <footer
        aria-label="FAIZAN Footer"
        className="relative z-10 [position:relative] [z-index:10] bg-transparent"
      >
        <div className="[border-top-width:1px] border-[rgba(255,255,255,0.07)]">
          <div className="[width:100%] max-w-6xl mx-auto py-16 px-6 min-[768px]:py-20">
            <div className="flex flex-col [display:flex] [flex-direction:column] gap-8 min-[1024px]:flex-row min-[1024px]:items-center min-[1024px]:justify-between">
              <div>
                <h2 className="text-[1.875rem] font-semibold mb-3 leading-[1.1] tracking-[-0.022em] text-(--text-primary) [text-wrap-style:balance] min-[768px]:text-4xl/10">
                  Your desktop is waiting.
                </h2>
                <p className="max-w-md text-[0.875rem] leading-[1.65] text-(--text-secondary) font-normal min-[768px]:text-base/6">
                  Download free. Start free now, and upgrade pricing later from
                  admin settings.
                </p>
              </div>
              <div className="flex flex-col gap-4 [display:flex] shrink-0 [flex-direction:column] [gap:1rem] min-[640px]:flex-row">
                <a
                  className="btn-pill text-[rgb(5,5,8)] bg-[image:initial] [background-position-x:initial] [background-position-y:initial] [background-size:initial] [background-repeat:initial] [background-attachment:initial] [background-origin:initial] [background-clip:initial] bg-[rgb(245,245,247)] [box-shadow:rgba(255,255,255,0.3)_0px_10px_40px_-10px] hover:bg-[image:initial] hover:[background-position-x:initial] hover:[background-position-y:initial] hover:[background-size:initial] hover:[background-repeat:initial] hover:[background-attachment:initial] hover:[background-origin:initial] hover:[background-clip:initial] hover:bg-[rgb(255,255,255)] hover:[transform:translateY(-1px)] hover:[box-shadow:rgba(255,255,255,0.4)_0px_14px_50px_-10px] active:[transform:translateY(0px)_scale(0.98)]"
                  href="https://stonicai.com/download"
                >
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
                    className="size-[1rem]"
                  >
                    <use href={drawing("svg/btn-pill.svg#i")} />
                  </svg>
                  {" Download for Windows"}
                </a>
                <a
                  className="btn-pill [border:1px_solid_var(--border-medium)] text-[rgb(245,245,247)] bg-[image:initial] [background-position-x:initial] [background-position-y:initial] [background-size:initial] [background-repeat:initial] [background-attachment:initial] [background-origin:initial] [background-clip:initial] bg-[rgba(255,255,255,0.04)] [backdrop-filter:blur(12px)] hover:bg-[image:initial] hover:[background-position-x:initial] hover:[background-position-y:initial] hover:[background-size:initial] hover:[background-repeat:initial] hover:[background-attachment:initial] hover:[background-origin:initial] hover:[background-clip:initial] hover:bg-[rgba(255,255,255,0.08)] hover:[transform:translateY(-1px)] hover:border-(--border-strong) active:[transform:translateY(0px)_scale(0.98)]"
                  href="https://stonicai.com/pricing"
                >
                  {"Start Free "}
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
                    className="size-[1rem]"
                  >
                    <use href={drawing("svg/graphic.svg#i")} />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="[border-top-width:1px] border-[rgba(255,255,255,0.07)]">
          <div className="[width:100%] max-w-6xl mx-auto py-16 px-6">
            <div className="grid [display:grid] grid-cols-[repeat(1,minmax(0px,1fr))] gap-12 min-[768px]:grid-cols-[repeat(12,minmax(0px,1fr))] min-[768px]:gap-8">
              <div className="min-[768px]:col-span-4 min-[768px]:pr-10">
                <a
                  className="flex items-center group [display:flex] w-fit [align-items:center] gap-2.5"
                  href="https://stonicai.com/"
                >
                  <picture className="contents">
                    <source
                      type="image/webp"
                      srcSet="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/1.webp 320w"
                      sizes="32px"
                    />
                    <img
                      src="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/logo.png"
                      alt="FAIZAN logo"
                      className="group-hover:scale-110 object-contain [transition-property:transform] ease-in-out duration-150 size-[2rem] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!"
                      decoding="async"
                      width="644"
                      height="644"
                    />
                  </picture>
                  <span className="text-white font-bold tracking-tight text-[0.875rem] leading-5 [font-weight:700] uppercase [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                    FAIZAN
                  </span>
                </a>
                <p className="text-gray-400 mt-5 max-w-sm text-[14px] leading-relaxed text-[rgb(156_163_175/var(--tw-text-opacity,1))]">
                  An AI character that lives inside your Windows PC. It listens,
                  talks back, remembers you, and turns your desktop into a
                  futuristic interactive experience.
                </p>
                <div className="space-y-3 mt-7">
                  <div className="flex [display:flex] items-start gap-2.5">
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
                      className="text-gray-500 mt-0.5 shrink-0 text-[rgb(107_114_128/var(--tw-text-opacity,1))] size-[1rem]"
                    >
                      <use href={drawing("svg/graphic-7.svg#i")} />
                    </svg>
                    <span className="text-gray-400 text-[13px] leading-relaxed text-[rgb(156_163_175/var(--tw-text-opacity,1))]">
                      Punjab, Multan Road, Vehari, Pakistan
                    </span>
                  </div>
                  <div className="flex items-center [display:flex] [align-items:center] mt-[calc(.75rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.75rem*var(--tw-space-y-reverse))] gap-2.5">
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
                      className="text-gray-500 shrink-0 text-[rgb(107_114_128/var(--tw-text-opacity,1))] size-[1rem]"
                    >
                      <use href={drawing("svg/graphic-8.svg#i")} />
                    </svg>
                    <a
                      href="mailto:support@faizan.ai"
                      className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] text-[13px] [transition-duration:0.3s] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                    >
                      support@faizan.ai
                    </a>
                  </div>
                </div>
                <div className="flex items-center mt-7 [display:flex] [align-items:center] gap-3">
                  <a
                    href="https://whatsapp.com/channel/0029Vb7xmNY9WtBy6r5igW0y"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="rounded-full border border-white/10 flex items-center text-gray-400 hover:text-[#25D366] transition-all text-[rgb(156_163_175/var(--tw-text-opacity,1))] [display:flex] [align-items:center] justify-center bg-[rgba(255,255,255,0.04)] [transition-property:all] ease-in-out duration-150 [border-width:1px] border-[rgba(255,255,255,0.1)] rounded-[9999px] size-[2.25rem] focus-visible:rounded-md [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(37_211_102/var(--tw-text-opacity,1))] hover:border-[rgba(255,255,255,0.2)]"
                  >
                    <svg
                      className="fill-current size-[1rem]"
                      viewBox="0 0 24 24"
                    >
                      <use href={drawing("svg/whatsapp.svg#i")} />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/inventorusman?igsh=MW1iOGwyNTBnZmc2bw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="rounded-full border border-white/10 flex items-center text-gray-400 hover:text-[#E1306C] transition-all text-[rgb(156_163_175/var(--tw-text-opacity,1))] [display:flex] [align-items:center] justify-center bg-[rgba(255,255,255,0.04)] [transition-property:all] ease-in-out duration-150 [border-width:1px] border-[rgba(255,255,255,0.1)] rounded-[9999px] size-[2.25rem] focus-visible:rounded-md [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(225_48_108/var(--tw-text-opacity,1))] hover:border-[rgba(255,255,255,0.2)]"
                  >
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
                      className="size-[1rem]"
                    >
                      <use href={drawing("svg/instagram.svg#i")} />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com/@inventorusman?si=P4s8H2lpRQnghJv4"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="rounded-full border border-white/10 flex items-center text-gray-400 hover:text-[#FF0000] transition-all text-[rgb(156_163_175/var(--tw-text-opacity,1))] [display:flex] [align-items:center] justify-center bg-[rgba(255,255,255,0.04)] [transition-property:all] ease-in-out duration-150 [border-width:1px] border-[rgba(255,255,255,0.1)] rounded-[9999px] size-[2.25rem] focus-visible:rounded-md [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_0_0/var(--tw-text-opacity,1))] hover:border-[rgba(255,255,255,0.2)]"
                  >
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
                      className="size-[1rem]"
                    >
                      <use href={drawing("svg/youtube.svg#i")} />
                    </svg>
                  </a>
                  <a
                    href={
                      "https://www.tiktok.com/@inventorusman?_r=1&_t=ZS-94tT8dK1PSG"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="rounded-full border border-white/10 flex items-center text-gray-400 hover:text-white transition-all text-[rgb(156_163_175/var(--tw-text-opacity,1))] [display:flex] [align-items:center] justify-center bg-[rgba(255,255,255,0.04)] [transition-property:all] ease-in-out duration-150 [border-width:1px] border-[rgba(255,255,255,0.1)] rounded-[9999px] size-[2.25rem] focus-visible:rounded-md [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))] hover:border-[rgba(255,255,255,0.2)]"
                  >
                    <svg
                      className="fill-current size-[1rem]"
                      viewBox="0 0 24 24"
                    >
                      <use href={drawing("svg/tiktok.svg#i")} />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="grid [display:grid] grid-cols-[repeat(2,minmax(0px,1fr))] gap-8 min-[640px]:grid-cols-[repeat(3,minmax(0px,1fr))] min-[1024px]:grid-cols-[repeat(5,minmax(0px,1fr))] min-[768px]:col-span-8">
                <div>
                  <h4 className="font-bold text-gray-500 text-[11px] [font-weight:700] mb-5 uppercase tracking-[0.15em] text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
                    Product
                  </h4>
                  <ul className="space-y-1.5">
                    <li>
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/"
                      >
                        Overview
                      </a>
                    </li>
                    {productNavLinks.map((item, index) => (
                      <FooterLinkItem key={index} {...item} />
                    ))}
                    <li className="mt-[calc(.375rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.375rem*var(--tw-space-y-reverse))]">
                      <button className="text-gray-400 hover:text-white transition-colors duration-300 text-[14px] text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-left [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                        Reviews
                      </button>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-500 text-[11px] [font-weight:700] mb-5 uppercase tracking-[0.15em] text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
                    Features
                  </h4>
                  <ul className="space-y-1.5">
                    <li>
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/features/voice-control"
                      >
                        Voice Control
                      </a>
                    </li>
                    <li className="mt-[calc(.375rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.375rem*var(--tw-space-y-reverse))]">
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/features/desktop-automation"
                      >
                        Everyday Help
                      </a>
                    </li>
                    <li className="mt-[calc(.375rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.375rem*var(--tw-space-y-reverse))]">
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/features/offline-private"
                      >
                        {"Privacy & Control"}
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-500 text-[11px] [font-weight:700] mb-5 uppercase tracking-[0.15em] text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
                    Resources
                  </h4>
                  <ul className="space-y-1.5">
                    <li>
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/use-cases"
                      >
                        Use Cases
                      </a>
                    </li>
                    {resourceNavLinks.map((item, index) => (
                      <FooterLinkItem key={index} {...item} />
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-500 text-[11px] [font-weight:700] mb-5 uppercase tracking-[0.15em] text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
                    Company
                  </h4>
                  <ul className="space-y-1.5">
                    <li>
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/about"
                      >
                        About
                      </a>
                    </li>
                    <li className="mt-[calc(.375rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.375rem*var(--tw-space-y-reverse))]">
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/blog"
                      >
                        Blog
                      </a>
                    </li>
                    <li className="mt-[calc(.375rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.375rem*var(--tw-space-y-reverse))]">
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/guide"
                      >
                        Guide
                      </a>
                    </li>
                    <li className="mt-[calc(.375rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.375rem*var(--tw-space-y-reverse))]">
                      <button className="text-gray-400 hover:text-white transition-colors duration-300 text-[14px] text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-left [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                        FAQ
                      </button>
                    </li>
                    <li className="mt-[calc(.375rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(.375rem*var(--tw-space-y-reverse))]">
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/contact"
                      >
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-500 text-[11px] [font-weight:700] mb-5 uppercase tracking-[0.15em] text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
                    Legal
                  </h4>
                  <ul className="space-y-1.5">
                    <li>
                      <a
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] inline-block text-[14px] [transition-duration:0.3s] py-1 [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
                        href="https://stonicai.com/terms"
                      >
                        Terms
                      </a>
                    </li>
                    {legalNavLinks.map((item, index) => (
                      <FooterLinkItem key={index} {...item} />
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="[border-top-width:1px] border-[rgba(255,255,255,0.07)]">
          <div className="flex flex-col justify-between items-center gap-4 [width:100%] max-w-6xl [display:flex] [flex-direction:column] [align-items:center] [justify-content:space-between] mx-auto py-7 px-6 [gap:1rem] min-[768px]:flex-row">
            <p className="text-gray-500 text-[13px] text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
              {"© "}
              {"2026"}
              {" FAIZAN. All rights reserved."}
            </p>
            <div className="flex items-center [display:flex] [align-items:center] text-[13px] gap-2.5">
              <span className="text-gray-500 text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
                {"Crafted for Windows 10 & 11"}
              </span>
              <span
                data-l2c-css=""
                className="w-1.5 h-1.5 rounded-full bg-emerald-500/70 animate-pulse"
              />
              <span className="text-gray-400 font-medium text-[rgb(156_163_175/var(--tw-text-opacity,1))]">
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
