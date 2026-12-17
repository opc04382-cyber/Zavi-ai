import { useState } from "react";
import { drawing } from "../lib/drawings";

type TopNavLinkProps = {
  navHref: string;
  navLabel: string;
};

function TopNavLink({ navHref, navLabel }: TopNavLinkProps) {
  return (
    <a
      className="text-gray-400 hover:text-white tracking-tight transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] whitespace-nowrap text-[13px] font-semibold [letter-spacing:-0.025em] [transition-duration:0.3s] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
      href={navHref}
    >
      {navLabel}
    </a>
  );
}

const topNavLinks: TopNavLinkProps[] = [
  { navHref: "#about", navLabel: "About" },
  { navHref: "#pricing", navLabel: "Pricing" },
  { navHref: "#download", navLabel: "Download" },
  { navHref: "#blog", navLabel: "Blog" },
  { navHref: "#guide", navLabel: "Guide" },
  { navHref: "#contact", navLabel: "Contact" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-full flex md:p-6 pointer-events-none fixed left-0 top-0 z-100 [display:flex] [width:100%] justify-center p-4 min-[768px]:p-6">
      <nav
        data-l2c-css=""
        className={
          "\n        pointer-events-auto\n        flex items-center justify-between gap-4\n        w-full max-w-[1080px]\n        px-4 py-2 md:px-6 md:py-3\n        rounded-full border border-white/10\n        bg-black/60 backdrop-blur-xl\n        transition-all duration-500\n        shadow-none\n      "
        }
      >
        <div className="flex items-center [display:flex] shrink-0 [align-items:center]">
          <a
            className="flex items-center gap-2 group [display:flex] [align-items:center] [gap:0.5rem]"
            aria-label="Faizan Service — Home"
            href="#home"
          >
            <picture className="contents">
              <source
                type="image/webp"
                srcSet="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/1.webp 320w"
                sizes="32px"
              />
              <img
                src="/src/assets/faizan-service-logo.svg"
                alt="Faizan Service logo"
                className="duration-300 group-hover:scale-110 object-contain [transition-property:transform] ease-in-out [transition-duration:0.3s] size-[1.75rem] min-[768px]:size-[2rem] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!"
                loading="eager"
                decoding="sync"
                width="644"
                height="644"
                {...{ fetchpriority: "high" }}
              />
            </picture>
            <span className="text-white font-bold tracking-tight hidden text-[0.875rem] leading-5 [font-weight:700] uppercase [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[640px]:block">
              Faizan Service
            </span>
          </a>
        </div>
        <div className="items-center hidden [align-items:center] gap-6 min-[1024px]:flex min-[1280px]:gap-7">
          <a
            className="text-gray-400 hover:text-white tracking-tight transition-colors duration-300 text-[13px] font-semibold [letter-spacing:-0.025em] text-[rgb(156_163_175/var(--tw-text-opacity,1))] whitespace-nowrap [transition-duration:0.3s] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
            href="#home"
          >
            Home
          </a>
          {topNavLinks.map((item, index) => (
            <TopNavLink key={index} {...item} />
          ))}
        </div>
        <div className="flex items-center gap-2 [display:flex] shrink-0 [align-items:center] [gap:0.5rem] min-[768px]:gap-3">
          <a
            className="text-gray-400 hover:text-white text-[12px] tracking-tight transition-colors duration-300 text-[rgb(156_163_175/var(--tw-text-opacity,1))] block whitespace-nowrap [font-size:12px] font-semibold [letter-spacing:-0.025em] [transition-duration:0.3s] px-1 min-[640px]:text-[13px] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:text-[rgb(255_255_255/var(--tw-text-opacity,1))]"
            href="#super-admin"
          >
            Sign in
          </a>
          <a
            data-l2c-css=""
            className="group relative flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-white text-black font-bold text-[12px] md:text-[13px] tracking-tight transition-all duration-300 hover:bg-gray-100 hover:shadow-[0_8px_30px_-8px_rgba(255,255,255,0.45)] active:scale-95"
            href="#pricing"
          >
            <span>Start Free</span>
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
              className="w-3.5 h-3.5 duration-300 group-hover:translate-x-0.5 [transition-property:transform] ease-in-out [transition-duration:0.3s] size-[0.875rem] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!"
            >
              <use href={drawing("svg/graphic.svg#i")} />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((previous) => !previous)}
            className="text-white rounded-full transition-colors text-[rgb(255_255_255/var(--tw-text-opacity,1))] p-2 rounded-[9999px] min-[1024px]:hidden focus-visible:rounded-md hover:bg-[rgba(255,255,255,0.05)]"
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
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
              className="size-[1.25rem]"
            >
              <use href={drawing("svg/open-menu.svg#i")} />
            </svg>
          </button>
        </div>
        <div
          className={`${isMobileMenuOpen ? "flex" : "hidden"} min-[1024px]:hidden absolute left-4 right-4 top-[calc(100%+0.75rem)] flex-col rounded-2xl border border-white/10 bg-black/90 p-4 backdrop-blur-xl`}
        >
          <a
            className="px-2 py-2 text-sm text-gray-300 hover:text-white"
            href="#home"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </a>
          {topNavLinks.map((item, index) => (
            <a
              key={index}
              className="px-2 py-2 text-sm text-gray-300 hover:text-white"
              href={item.navHref}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.navLabel}
            </a>
          ))}
          <a
            className="mt-2 rounded-full bg-white px-4 py-2 text-center text-sm font-semibold text-black"
            href="#download"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Download
          </a>
        </div>
      </nav>
    </div>
  );
}
