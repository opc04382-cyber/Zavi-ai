import { drawing } from "../../lib/drawings";
import { HoldOneKeyTalkSection } from "./HoldOneKeyTalkSection";
import {
  FeatureListItem,
  type FeatureListItemProps,
} from "../../components/FeatureListItem";
import { StonicInYourPocketSection } from "./StonicInYourPocketSection";
import type React from "react";

type FeatureCardProps = {
  iconHref: string;
  title: string;
  subtitle: string;
};

function FeatureCard({ iconHref, title, subtitle }: FeatureCardProps) {
  return (
    <div
      className="flex rounded-2xl border backdrop-blur-sm [display:flex] items-start bg-[rgba(255,255,255,0.02)] py-4 px-5 [border-width:1px] border-[rgba(255,255,255,0.07)] [border-radius:1rem] gap-3.5 focus-visible:rounded-md"
      style={{ opacity: "1", transform: "none" }}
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
        className="text-cyan-400 mt-0.5 shrink-0 text-[rgb(34_211_238/var(--tw-text-opacity,1))] size-[1rem]"
      >
        <use href={drawing(iconHref)} />
      </svg>
      <div>
        <p className="text-white tracking-tight mb-0.5 text-[13px] font-semibold [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
          {title}
        </p>
        <p className="text-gray-500 text-[12px] [font-size:12px] leading-snug text-[rgb(107_114_128/var(--tw-text-opacity,1))]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

type WorldProgressBarProps = {
  widthBarOne: React.CSSProperties;
  widthBarTwo: React.CSSProperties;
};

function WorldProgressBar({ widthBarOne, widthBarTwo }: WorldProgressBarProps) {
  return (
    <li className="flex flex-col gap-2 border [display:flex] [flex-direction:column] bg-[rgba(255,255,255,0.02)] pl-4 pr-6 py-3.5 [border-width:1px] border-[rgba(255,255,255,0.06)] rounded-xl [gap:0.5rem] focus-visible:rounded-md">
      <span
        className="rounded-full block h-2.5 bg-[rgba(255,255,255,0.07)] rounded-[9999px] focus-visible:rounded-md"
        style={widthBarOne}
      />
      <span
        className="rounded-full block h-2.5 bg-[rgba(255,255,255,0.07)] rounded-[9999px] focus-visible:rounded-md"
        style={widthBarTwo}
      />
    </li>
  );
}

type FeatureBulletProps = {
  bulletIconClass: string;
  bulletText: string;
};

function FeatureBullet({ bulletIconClass, bulletText }: FeatureBulletProps) {
  return (
    <li
      className="flex [display:flex] items-start mt-[calc(1rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(1rem*var(--tw-space-y-reverse))] gap-3.5"
      style={{ opacity: "1", transform: "none" }}
    >
      <span className={bulletIconClass} />
      <span className="text-gray-300 text-[14px] font-light leading-relaxed text-[rgb(209_213_219/var(--tw-text-opacity,1))] min-[768px]:text-[15px]">
        {bulletText}
      </span>
    </li>
  );
}

const worldFeatureCards: FeatureCardProps[] = [
  {
    iconHref: "svg/backdrop.svg#i",
    title: "Voice",
    subtitle: "Talk naturally. It answers like someone, not something.",
  },
  {
    iconHref: "svg/backdrop-2.svg#i",
    title: "System Core",
    subtitle: "Memory, character and skills, visibly alive.",
  },
  {
    iconHref: "svg/backdrop-3.svg#i",
    title: "Characters",
    subtitle: "An assistant, a mentor, a best friend, or your own.",
  },
];

const stonicCoreBullets: FeatureBulletProps[] = [
  {
    bulletIconClass:
      "w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0 bg-[rgb(52_211_153/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] focus-visible:rounded-md",
    bulletText:
      "Skills: the everyday things it can do for you on your PC, when you ask",
  },
  {
    bulletIconClass:
      "w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0 bg-[rgb(248_113_113/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] focus-visible:rounded-md",
    bulletText:
      "Character: who it is. An assistant, a mentor, a best friend, or one you create",
  },
  {
    bulletIconClass:
      "w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 shrink-0 bg-[rgb(156_163_175/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] focus-visible:rounded-md",
    bulletText:
      "Settings: full control over how it listens, thinks and behaves",
  },
];

const dailyWorldHighlights: FeatureListItemProps[] = [
  {
    itemClassName: "flex [display:flex] items-start gap-3.5",
    labelText: "Picked from your memories, found on the web today.",
  },
  {
    itemClassName:
      "flex [display:flex] items-start mt-[calc(1rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(1rem*var(--tw-space-y-reverse))] gap-3.5",
    labelText: "Three short labels and one clear summary. Never random news.",
  },
  {
    itemClassName:
      "flex [display:flex] items-start mt-[calc(1rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(1rem*var(--tw-space-y-reverse))] gap-3.5",
    labelText: "Tap one, and talk about it with Faizan Service.",
  },
];

const worldProgressBars: WorldProgressBarProps[] = [
  { widthBarOne: { width: "46%" }, widthBarTwo: { width: "88%" } },
  { widthBarOne: { width: "40%" }, widthBarTwo: { width: "79%" } },
  { widthBarOne: { width: "34%" }, widthBarTwo: { width: "70%" } },
];

export function StonicCharacter() {
  return (
    <section className="relative [position:relative]">
      <div
        className="absolute inset-0 bg-black pointer-events-none [position:absolute] z-0 bg-[rgb(0_0_0/var(--tw-bg-opacity,1))] [inset:0px]"
        style={{ opacity: "0.2" }}
      />
      <section
        id="about"
        className="relative [position:relative] overflow-x-clip bg-transparent"
      >
        <div className="absolute inset-0 pointer-events-none [position:absolute] bg-[radial-gradient(circle,rgba(10,10,21,0.4),rgba(0,0,0,0.2))] [inset:0px]" />
        <div className="relative z-10 px-4 flex flex-col items-center [position:relative] [z-index:10] [display:flex] [flex-direction:column] [align-items:center] pt-24 [padding-inline:1rem] min-[768px]:pt-40">
          <div className="absolute inset-0 opacity-40 pointer-events-none [position:absolute] opacity-[0.4] [inset:0px] overflow-hidden">
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.19237)_translateZ(0px)]! min-[768px]:[transform:scale(1.19676)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "59.7417%", left: "15.8916%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.06862)_translateZ(0px)]! min-[768px]:[transform:scale(1.00143)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "32.2664%", left: "44.7934%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.09583)_translateZ(0px)]! min-[768px]:[transform:scale(1.06335)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "75.8099%", left: "11.5891%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.05301)_translateZ(0px)]! min-[768px]:[transform:scale(1.02107)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "50.9097%", left: "40.8629%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.00174)_translateZ(0px)]! min-[768px]:[transform:scale(1.03697)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "5.60526%", left: "34.4668%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.05832)_translateZ(0px)]! min-[768px]:[transform:scale(1.0004)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "10.7513%", left: "67.9167%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.17958)_translateZ(0px)]! min-[768px]:[transform:scale(1.08417)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "66.3819%", left: "94.02%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.17986)_translateZ(0px)]! min-[768px]:[transform:scale(1.10095)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "30.3346%", left: "6.67322%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.02828)_translateZ(0px)]! min-[768px]:[transform:scale(1.00715)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "41.8178%", left: "73.8866%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.19169)_translateZ(0px)]! min-[768px]:[transform:scale(1.15305)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "62.0461%", left: "82.9008%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.13938)_translateZ(0px)]! min-[768px]:[transform:scale(1.1193)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "47.8462%", left: "35.7952%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.01316)_translateZ(0px)]! min-[768px]:[transform:scale(1.02299)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "34.5809%", left: "89.9914%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.06904)_translateZ(0px)]! min-[768px]:[transform:scale(1.16891)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "99.4403%", left: "65.2595%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.19777)_translateZ(0px)]! min-[768px]:[transform:scale(1.13361)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "86.8336%", left: "24.9451%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.11815)_translateZ(0px)]! min-[768px]:[transform:scale(1.1991)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "0.0036591%", left: "87.9629%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.19955)_translateZ(0px)]! min-[768px]:[transform:scale(1.15518)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "57.7387%", left: "78.6358%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.00014)_translateZ(0px)]! min-[768px]:[transform:scale(1.17874)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "71.7691%", left: "70.3752%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.00308)_translateZ(0px)]! min-[768px]:[transform:scale(1.08649)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "9.18417%", left: "88.9032%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.08736)_translateZ(0px)]! min-[768px]:[transform:scale(1.02589)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "62.3402%", left: "41.2113%", opacity: "0.2" }}
            />
            <div
              className="absolute bg-white rounded-full [position:absolute] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.125rem] [transform:scale(1.10841)_translateZ(0px)]! min-[768px]:[transform:scale(1.13194)_translateZ(0px)]! focus-visible:rounded-md"
              style={{ top: "64.3966%", left: "40.2013%", opacity: "0.2" }}
            />
          </div>
          <div className="relative [position:relative] z-20 text-center">
            <span
              className="text-cyan-400 mb-6 block text-[10px] font-medium uppercase text-[rgb(34_211_238/var(--tw-text-opacity,1))] min-[768px]:text-xs/4"
              style={{ opacity: "1", letterSpacing: "0.5em" }}
            >
              Inside Faizan Service
            </span>
            <h2
              className="text-white tracking-tight text-[2.25rem] font-medium mb-6 leading-10 [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-[4.5rem] min-[768px]:leading-none"
              style={{ opacity: "1", transform: "none" }}
            >
              Meet Faizan Service.
            </h2>
            <p
              className="text-gray-400 max-w-2xl text-[1.125rem] leading-7 font-light tracking-wide text-[rgb(156_163_175/var(--tw-text-opacity,1))] mx-auto min-[768px]:text-[1.25rem]"
              style={{ opacity: "1", transform: "none" }}
            >
              A character that lives inside your PC, with a voice, a
              personality, and a memory of you.
            </p>
          </div>
        </div>
        <div className="relative z-10 px-4 [position:relative] [z-index:10] pt-12 [padding-inline:1rem] min-[768px]:pt-16">
          <div className="relative w-full [position:relative] [width:100%] max-w-6xl mx-auto [transform:translateY(40px)_scale(0.9)_translateZ(0px)]! min-[768px]:[transform:translateY(37.9845px)_scale(0.905039)_translateZ(0px)]!">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#5fd0e0] blur-[80px] pointer-events-none [position:absolute] bg-[rgb(95_208_224/var(--tw-bg-opacity,1))] [inset:0px] rounded-4xl opacity-[0.05]! min-[768px]:opacity-[0.0585657]! focus-visible:rounded-md"
            />
            <div className="relative rounded-2xl border border-white/10 bg-[#0a0a12] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)] [position:relative] aspect-[1919/1030] bg-[rgb(10_10_18/var(--tw-bg-opacity,1))] [border-width:1px] border-[rgba(255,255,255,0.1)] [border-radius:1rem] overflow-hidden focus-visible:rounded-md">
              <picture className="contents">
                <source
                  type="image/webp"
                  srcSet="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/6.webp 1200w"
                  sizes="(min-width: 1184px) 1152px, calc(100vw - 32px)"
                />
                <img
                  src="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/stonic-interface-2026-11.png"
                  alt="Faizan Service 3.1.22 interface: the female character made of light in the center, wired to Memory, Skills, Character and Setting, the Your world panel with three daily picks on the left, the Visual Hub below and the voice chat on the right"
                  width="1919"
                  height="1030"
                  decoding="async"
                  className="absolute inset-0 w-full [position:absolute] object-cover [inset:0px] size-[100%]"
                  draggable="false"
                />
              </picture>
            </div>
          </div>
          <p className="px-4 text-gray-500 mt-6 max-w-md text-center text-[11px] font-medium tracking-wide text-[rgb(107_114_128/var(--tw-text-opacity,1))] mx-auto [padding-inline:1rem] min-[768px]:text-[12px]">
            A real screenshot from Faizan Service 3.1.22. Choose your character
            and her look inside the app.
          </p>
        </div>
        <div className="relative z-10 px-4 flex [position:relative] [z-index:10] mt-10 [display:flex] justify-center [padding-inline:1rem] min-[768px]:mt-14">
          <div className="relative grid gap-4 w-full [position:relative] z-20 mb-6 [display:grid] [width:100%] max-w-4xl grid-cols-[repeat(1,minmax(0px,1fr))] [gap:1rem] min-[640px]:grid-cols-[repeat(3,minmax(0px,1fr))]">
            {worldFeatureCards.map((item, index) => (
              <FeatureCard key={index} {...item} />
            ))}
          </div>
        </div>
        <div className="relative z-10 px-4 [position:relative] [z-index:10] py-20 [padding-inline:1rem] min-[768px]:py-32">
          <div className="grid items-center [display:grid] max-w-6xl grid-cols-[repeat(1,minmax(0px,1fr))] [align-items:center] mx-auto gap-10 min-[1024px]:grid-cols-[repeat(2,minmax(0px,1fr))] min-[1024px]:gap-16">
            <div className="min-[1024px]:order-2">
              <span
                className="text-cyan-400 mb-6 block text-[10px] font-medium uppercase text-[rgb(34_211_238/var(--tw-text-opacity,1))] min-[768px]:text-xs/4"
                style={{ opacity: "1", letterSpacing: "0.45em" }}
              >
                The Character
              </span>
              <h2
                className="text-white tracking-tight text-[1.875rem] font-medium mb-6 leading-9 [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-[3rem] min-[768px]:leading-none"
                style={{ opacity: "1", transform: "none" }}
              >
                Meet the mind you talk to.
              </h2>
              <p
                className="text-gray-400 mb-8 text-[1rem] leading-relaxed font-light text-[rgb(156_163_175/var(--tw-text-opacity,1))] min-[768px]:text-lg/7"
                style={{ opacity: "1", transform: "none" }}
              >
                This is Faizan Service's living core: the character you talk to.
                Hit Start AI, say something, and watch it think. Four circuits
                shape who it is:
              </p>
              <ul className="space-y-4">
                <li
                  className="flex [display:flex] items-start gap-3.5"
                  style={{ opacity: "1", transform: "none" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 bg-[rgb(34_211_238/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] focus-visible:rounded-md" />
                  <span className="text-gray-300 text-[14px] font-light leading-relaxed text-[rgb(209_213_219/var(--tw-text-opacity,1))] min-[768px]:text-[15px]">
                    Memory: it remembers you. Your name, your day, the things
                    you care about
                  </span>
                </li>
                {stonicCoreBullets.map((item, index) => (
                  <FeatureBullet key={index} {...item} />
                ))}
              </ul>
            </div>
            <div className="min-[1024px]:order-1">
              <div
                className="relative [position:relative]"
                style={{ opacity: "1", transform: "none" }}
              >
                <div
                  className="absolute inset-0 blur-[70px] pointer-events-none [position:absolute] [inset:0px] rounded-4xl focus-visible:rounded-md"
                  style={{
                    backgroundColor: "rgba(95, 208, 224, 0.22)",
                    opacity: "0.18",
                  }}
                />
                <div className="relative rounded-2xl border border-white/10 bg-[#0a0a12] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)] [position:relative] bg-[rgb(10_10_18/var(--tw-bg-opacity,1))] [border-width:1px] border-[rgba(255,255,255,0.1)] [border-radius:1rem] overflow-hidden focus-visible:rounded-md">
                  <picture className="contents">
                    <source
                      type="image/webp"
                      srcSet="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/7.webp 640w"
                      sizes="(min-width: 1184px) 544px, (min-width: 1024px) calc((100vw - 96px) / 2), calc(100vw - 32px)"
                    />
                    <img
                      src="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/stonic-core-2026-11.png"
                      alt="Faizan Service core: the female character made of light, speaking, with Memory, Skills, Character and Setting wired into her card"
                      className="w-full h-auto [width:100%]"
                      decoding="async"
                      width="887"
                      height="509"
                    />
                  </picture>
                </div>
              </div>
            </div>
          </div>
        </div>
        <HoldOneKeyTalkSection />
        <div className="relative z-10 px-4 [position:relative] [z-index:10] py-20 [padding-inline:1rem] min-[768px]:py-32">
          <div className="grid items-center [display:grid] max-w-6xl grid-cols-[repeat(1,minmax(0px,1fr))] [align-items:center] mx-auto gap-10 min-[1024px]:grid-cols-[repeat(2,minmax(0px,1fr))] min-[1024px]:gap-16">
            <div>
              <span
                className="text-cyan-400 mb-6 block text-[10px] font-medium uppercase text-[rgb(34_211_238/var(--tw-text-opacity,1))] min-[768px]:text-xs/4"
                style={{ opacity: "1", letterSpacing: "0.45em" }}
              >
                Your World
              </span>
              <h2
                className="tracking-tight text-white text-[1.875rem] font-medium mb-6 leading-9 [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-[3rem] min-[768px]:leading-none"
                style={{ opacity: "1", transform: "none" }}
              >
                Three things for you, every day.
              </h2>
              <p
                className="text-gray-400 mb-8 text-[1rem] leading-relaxed font-light text-[rgb(156_163_175/var(--tw-text-opacity,1))] min-[768px]:text-lg/7"
                style={{ opacity: "1", transform: "none" }}
              >
                Once a day, Faizan Service reads what it remembers about you,
                searches the web for the things you care about, and leaves you
                three short picks with a summary.
              </p>
              <ul className="space-y-4">
                {dailyWorldHighlights.map((item, index) => (
                  <FeatureListItem key={index} {...item} />
                ))}
              </ul>
              <p className="text-[12px] mt-7 [font-size:12px] leading-relaxed text-[rgba(255,255,255,0.35)]">
                Runs on your AI engine: Faizan Service Cloud, or your own API
                key with web search.
              </p>
            </div>
            <div
              className="w-full [width:100%] max-w-115 mx-auto"
              style={{ opacity: "1", transform: "none" }}
            >
              <div className="relative [position:relative]">
                <div className="absolute inset-0 blur-[70px] pointer-events-none [position:absolute] bg-[rgba(34,211,238,0.1)] [inset:0px] rounded-4xl focus-visible:rounded-md" />
                <div className="relative rounded-2xl border border-white/10 bg-[#04080b] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)] [position:relative] bg-[rgb(4_8_11/var(--tw-bg-opacity,1))] [border-width:1px] border-[rgba(255,255,255,0.1)] [border-radius:1rem] overflow-hidden focus-visible:rounded-md">
                  <header className="flex items-center gap-2 [display:flex] [align-items:center] pt-4 px-5 [gap:0.5rem]">
                    <h3 className="font-mono text-[12px] font-bold text-[#00e5ff] [font-size:12px] [font-weight:700] [font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation_Mono','Courier_New',monospace] uppercase tracking-[0.16em] text-[rgb(0_229_255/var(--tw-text-opacity,1))]">
                      Your world
                    </h3>
                    <span className="ml-auto grid place-items-center [margin-left:auto] [display:grid] [place-items:center] text-[rgba(255,255,255,0.35)] rounded-md size-[1.75rem] focus-visible:rounded-md">
                      <svg
                        data-l2c-css=""
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5 animate-spin [animation-duration:2.4s]"
                      >
                        <use href={drawing("svg/animate-spin.svg#i")} />
                      </svg>
                    </span>
                  </header>
                  <div
                    className="relative w-full [position:relative] h-57.5 [width:100%] mx-auto min-[768px]:h-65"
                    aria-hidden="true"
                  >
                    <img
                      src="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/inline-25.png"
                      className="absolute inset-0 w-full [position:absolute] [inset:0px] size-[100%]"
                      width="458"
                      height="260"
                    />
                  </div>
                  <div className="pb-3 px-5" aria-live="off">
                    <p className="h-5 text-[12.5px] leading-5 text-[rgba(255,255,255,0.45)]">
                      Thursday, December 17
                    </p>
                    <p className="flex items-center [display:flex] [align-items:center] text-[17px] font-semibold leading-7 tracking-[-0.01em] text-[rgba(255,255,255,0.95)] gap-2.5">
                      <span className="min-w-0 [min-width:0px] text-ellipsis whitespace-nowrap overflow-hidden">
                        Getting today’s picks ready
                      </span>
                      <span
                        className="flex [display:flex] gap-1"
                        aria-hidden="true"
                      >
                        <i
                          data-l2c-css=""
                          className="yw-dot h-1 w-1 rounded-full bg-[#00e5ff]/80"
                          style={{ animationDelay: "0s" }}
                        />
                        <i
                          data-l2c-css=""
                          className="yw-dot h-1 w-1 rounded-full bg-[#00e5ff]/80"
                          style={{ animationDelay: "0.18s" }}
                        />
                        <i
                          data-l2c-css=""
                          className="yw-dot h-1 w-1 rounded-full bg-[#00e5ff]/80"
                          style={{ animationDelay: "0.36s" }}
                        />
                      </span>
                    </p>
                    <p className="mt-0.5 h-4.5 text-ellipsis whitespace-nowrap text-[12.5px] leading-4.5 text-[rgba(255,255,255,0.5)] overflow-hidden">
                      This takes about a minute.
                    </p>
                  </div>
                  <div className="min-h-75 pb-5 px-5">
                    <ul
                      className="flex flex-col [display:flex] [flex-direction:column] gap-2.5"
                      aria-hidden="true"
                    >
                      {worldProgressBars.map((item, index) => (
                        <WorldProgressBar key={index} {...item} />
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <StonicInYourPocketSection />
        <div className="flex flex-col items-center relative px-4 [position:relative] [display:flex] [flex-direction:column] [align-items:center] justify-center py-16 [padding-inline:1rem] min-[768px]:py-24">
          <div className="text-center">
            <h3
              className="text-white text-[1.875rem] font-medium mb-6 leading-9 text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-[3.75rem] min-[768px]:leading-none"
              style={{ opacity: "1", transform: "none" }}
            >
              This isn't a feature list.
            </h3>
            <p
              className="text-gray-500 mb-12 text-[1.125rem] leading-7 font-light text-[rgb(107_114_128/var(--tw-text-opacity,1))] min-[768px]:text-2xl/8"
              style={{ opacity: "1" }}
            >
              It's the closest thing to having a sci-fi AI of your own inside
              your PC.
            </p>
            <a
              className="group rounded-full bg-white text-black flex items-center transition-all duration-300 hover:bg-gray-100 shadow-[0_10px_40px_-10px_rgba(255,255,255,0.35)] font-semibold text-[rgb(0_0_0/var(--tw-text-opacity,1))] bg-[rgb(255_255_255/var(--tw-bg-opacity,1))] [display:flex] [align-items:center] [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:all] ease-in-out [transition-duration:0.3s] mx-auto py-5 px-10 rounded-[9999px] gap-2.5 focus-visible:rounded-md [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! hover:bg-[rgb(243_244_246/var(--tw-bg-opacity,1))]"
              href="#download"
              style={{ opacity: "1", transform: "none" }}
            >
              Experience Faizan Service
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
                className="group-hover:translate-x-1 [transition-property:transform] ease-in-out duration-150 size-[1rem] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!"
              >
                <use href={drawing("svg/graphic.svg#i")} />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </section>
  );
}
