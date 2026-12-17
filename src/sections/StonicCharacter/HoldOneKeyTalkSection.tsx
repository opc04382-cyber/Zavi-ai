import { drawing } from "../../lib/drawings";
import {
  FeatureListItem,
  type FeatureListItemProps,
} from "../../components/FeatureListItem";
import type React from "react";

type HoldKeycapCellProps = {
  keyStyle: React.CSSProperties;
  keyLabel: string;
};

function HoldKeycapCell({ keyStyle, keyLabel }: HoldKeycapCellProps) {
  return (
    <span
      className="ta-key relative grid min-w-0 place-items-center rounded-[4px] border leading-none h-[19px] text-[7.5px] sm:h-[25px] sm:text-[9px] bg-[#121519] [position:relative] [display:grid] h-4.75 [min-width:0px] [place-items:center] bg-[rgb(18_21_25/var(--tw-bg-opacity,1))] [font-size:7.5px] [line-height:1] text-[rgba(255,255,255,0.3)] [border-width:1px] border-[rgba(255,255,255,0.06)] rounded-sm min-[640px]:h-6.25 min-[640px]:text-[9px] focus-visible:rounded-md"
      style={keyStyle}
    >
      {keyLabel}
    </span>
  );
}

function KeycapBackplate() {
  return (
    <span className="flex [display:flex] flex-[1_1_0%] gap-[8%]">
      <span className="block w-[45%] bg-[rgba(255,255,255,0.05)] rounded-[3px] focus-visible:rounded-md" />
      <span className="flex flex-col [display:flex] flex-[1_1_0%] [flex-direction:column] justify-center gap-[18%]">
        <span className="rounded-full block h-[16%] bg-[rgba(255,255,255,0.06)] rounded-[9999px] focus-visible:rounded-md" />
        <span className="rounded-full block h-[16%] w-[60%] bg-[rgba(255,255,255,0.04)] rounded-[9999px] focus-visible:rounded-md" />
      </span>
    </span>
  );
}

type HoldKeycapLabelProps = {
  keyLabel: string;
};

function HoldKeycapLabel({ keyLabel }: HoldKeycapLabelProps) {
  return (
    <span
      className="ta-key relative grid min-w-0 place-items-center rounded-[4px] border leading-none bg-[#121519] [position:relative] [display:grid] [height:14px] [min-width:0px] [place-items:center] bg-[rgb(18_21_25/var(--tw-bg-opacity,1))] text-[6.5px] [line-height:1] text-[rgba(255,255,255,0.3)] [border-width:1px] border-[rgba(255,255,255,0.06)] rounded-sm min-[640px]:h-4.25 min-[640px]:text-[7.5px] focus-visible:rounded-md"
      style={{ flex: "1 1 0" }}
    >
      {keyLabel}
    </span>
  );
}

const pushToTalkFeatureBullets: FeatureListItemProps[] = [
  {
    itemClassName: "flex [display:flex] items-start gap-3.5",
    labelText:
      "One key that works in every app. Prefer another? Pick Ctrl + Space, Ctrl + ` or Insert.",
  },
  {
    itemClassName:
      "flex [display:flex] items-start mt-[calc(1rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(1rem*var(--tw-space-y-reverse))] gap-3.5",
    labelText:
      "A small bar at the top of your screen keeps Faizan Service close, and steps aside during your calls.",
  },
  {
    itemClassName:
      "flex [display:flex] items-start mt-[calc(1rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(1rem*var(--tw-space-y-reverse))] gap-3.5",
    labelText:
      "Like hands-free better? Switch back to a normal conversation anytime.",
  },
];

const topKeycapLabels: HoldKeycapLabelProps[] = [
  { keyLabel: "Esc" },
  { keyLabel: "F1" },
  { keyLabel: "F2" },
  { keyLabel: "F3" },
  { keyLabel: "F4" },
  { keyLabel: "F5" },
  { keyLabel: "F6" },
  { keyLabel: "F7" },
  { keyLabel: "F8" },
  { keyLabel: "F9" },
  { keyLabel: "F10" },
  { keyLabel: "F11" },
  { keyLabel: "F12" },
];

const numericRowKeycaps: HoldKeycapCellProps[] = [
  { keyStyle: { flex: "1 1 0" }, keyLabel: "1" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "2" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "3" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "4" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "5" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "6" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "7" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "8" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "9" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "0" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "-" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "=" },
  { keyStyle: { flex: "2 1 0" }, keyLabel: "⌫" },
];

const qwertyTopRowKeycaps: HoldKeycapCellProps[] = [
  { keyStyle: { flex: "1.5 1 0" }, keyLabel: "Tab" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "Q" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "W" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "E" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "R" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "T" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "Y" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "U" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "I" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "O" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "P" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "[" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "]" },
  { keyStyle: { flex: "1.5 1 0" }, keyLabel: "\\" },
];

const qwertyHomeRowKeycaps: HoldKeycapCellProps[] = [
  { keyStyle: { flex: "1.75 1 0" }, keyLabel: "Caps" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "A" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "S" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "D" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "F" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "G" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "H" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "J" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "K" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "L" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: ";" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "'" },
  { keyStyle: { flex: "2.25 1 0" }, keyLabel: "Enter" },
];

const qwertyBottomRowKeycaps: HoldKeycapCellProps[] = [
  { keyStyle: { flex: "2.25 1 0" }, keyLabel: "Shift" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "Z" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "X" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "C" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "V" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "B" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "N" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "M" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "," },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "." },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "/" },
  { keyStyle: { flex: "2.75 1 0" }, keyLabel: "Shift" },
];

const modifierRowKeycaps: HoldKeycapCellProps[] = [
  { keyStyle: { flex: "1.25 1 0" }, keyLabel: "Ctrl" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "Fn" },
  { keyStyle: { flex: "1.25 1 0" }, keyLabel: "Win" },
  { keyStyle: { flex: "1.25 1 0" }, keyLabel: "Alt" },
];

const altAndArrowKeycaps: HoldKeycapCellProps[] = [
  { keyStyle: { flex: "1.25 1 0" }, keyLabel: "Alt" },
  { keyStyle: { flex: "1.25 1 0" }, keyLabel: "Ctrl" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "◀" },
  { keyStyle: { flex: "1 1 0" }, keyLabel: "▶" },
];

export function HoldOneKeyTalkSection() {
  return (
    <div className="relative z-10 px-4 [position:relative] [z-index:10] py-20 [padding-inline:1rem] min-[768px]:py-32">
      <div className="grid items-center [display:grid] max-w-6xl grid-cols-[repeat(1,minmax(0px,1fr))] [align-items:center] mx-auto gap-10 min-[1024px]:grid-cols-[repeat(2,minmax(0px,1fr))] min-[1024px]:gap-16">
        <div className="min-[1024px]:order-2">
          <span
            className="text-cyan-400 mb-6 block text-[10px] font-medium uppercase text-[rgb(34_211_238/var(--tw-text-opacity,1))] min-[768px]:text-xs/4"
            style={{ opacity: "1", letterSpacing: "0.45em" }}
          >
            Push-to-talk
          </span>
          <h2
            className="tracking-tight text-white text-[1.875rem] font-medium mb-6 leading-9 [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-[3rem] min-[768px]:leading-none"
            style={{ opacity: "1", transform: "none" }}
          >
            Hold one key. Talk from any app.
          </h2>
          <p
            className="text-gray-400 mb-8 text-[1rem] leading-relaxed font-light text-[rgb(156_163_175/var(--tw-text-opacity,1))] min-[768px]:text-lg/7"
            style={{ opacity: "1", transform: "none" }}
          >
            Hold the key below Esc, say what's on your mind, and let go. Faizan
            Service answers right away, while you stay in whatever you're doing.
          </p>
          <ul className="space-y-4">
            {pushToTalkFeatureBullets.map((item, index) => (
              <FeatureListItem key={index} {...item} />
            ))}
          </ul>
        </div>
        <div
          className="w-full [width:100%] max-w-140 mx-auto min-[1024px]:order-1"
          style={{ opacity: "1", transform: "none" }}
        >
          <div className="relative [position:relative]">
            <div className="absolute blur-[70px] pointer-events-none [position:absolute] bg-[rgba(34,211,238,0.1)] inset-y-[10%] inset-x-[8%] rounded-[3rem] focus-visible:rounded-md" />
            <div className="relative border bg-[#0a0c0f] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.95)] [position:relative] bg-[rgb(10_12_15/var(--tw-bg-opacity,1))] pt-[2.2%] pb-[3%] [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] mx-[5%] px-[2.2%] [border-width:1px] border-[rgba(255,255,255,0.09)] rounded-t-[14px] focus-visible:rounded-t-[6px]">
              <span className="absolute -translate-x-1/2 rounded-full [position:absolute] left-[50%] top-[0.9%] bg-[rgba(255,255,255,0.15)] rounded-[9999px] size-[3px] focus-visible:rounded-md" />
              <div className="relative [position:relative] aspect-[16/10] bg-[linear-gradient(160deg,rgb(13,26,36),rgb(6,9,13)_60%)] rounded-[5px] overflow-hidden focus-visible:rounded-md">
                <div className="absolute flex flex-col bg-[#0f1216] [position:absolute] bottom-[9%] top-0 [display:flex] [flex-direction:column] bg-[rgb(15_18_22/var(--tw-bg-opacity,1))] inset-x-0">
                  <div className="flex bg-[#0a0c0f] [display:flex] h-[11%] min-h-4 items-end bg-[rgb(10_12_15/var(--tw-bg-opacity,1))] px-2 gap-1">
                    <span className="bg-[#0f1216] h-[78%] w-[24%] bg-[rgb(15_18_22/var(--tw-bg-opacity,1))] rounded-t-[5px] focus-visible:rounded-t-[6px]" />
                    <span className="mb-0.5 h-[60%] w-[18%] bg-[rgba(255,255,255,0.04)] rounded-t-[5px] focus-visible:rounded-t-[6px]" />
                    <span className="mb-0.5 h-[60%] w-[14%] bg-[rgba(255,255,255,0.03)] rounded-t-[5px] focus-visible:rounded-t-[6px]" />
                  </div>
                  <div className="flex items-center gap-2 [display:flex] h-[10%] min-h-3.5 [align-items:center] px-2 [gap:0.5rem]">
                    <span className="rounded-full bg-[rgba(255,255,255,0.2)] rounded-[9999px] size-[3px] focus-visible:rounded-md" />
                    <span className="rounded-full bg-[rgba(255,255,255,0.2)] rounded-[9999px] size-[3px] focus-visible:rounded-md" />
                    <span className="rounded-full h-[55%] flex-[1_1_0%] bg-[rgba(255,255,255,0.05)] rounded-[9999px] focus-visible:rounded-md" />
                  </div>
                  <div className="grid [display:grid] flex-[1_1_0%] grid-cols-[1.7fr_1fr] pt-[2%] pb-[4%] px-[4%] gap-[4%]">
                    <div className="flex flex-col [display:flex] [flex-direction:column] gap-[6%]">
                      <span className="rounded-[4px] block flex-[1_1_0%] bg-[linear-gradient(135deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] rounded-sm focus-visible:rounded-md" />
                      <span className="rounded-full block h-[7%] w-[70%] bg-[rgba(255,255,255,0.08)] rounded-[9999px] focus-visible:rounded-md" />
                      <span className="rounded-full block h-[5%] w-[45%] bg-[rgba(255,255,255,0.04)] rounded-[9999px] focus-visible:rounded-md" />
                    </div>
                    <div className="flex flex-col [display:flex] [flex-direction:column] gap-[7%]">
                      {Array.from({ length: 4 }, (_, index) => (
                        <KeycapBackplate key={index} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute flex items-center [border-top-width:1px] [position:absolute] bottom-0 [display:flex] h-[9%] [align-items:center] justify-center bg-[rgba(11,14,18,0.95)] inset-x-0 border-[rgba(255,255,255,0.05)] gap-[1.6%]">
                  <span className="h-[46%] w-[3.2%] bg-[rgba(58,160,255,0.7)] rounded-xs focus-visible:rounded-md" />
                  <span className="h-[46%] w-[3.2%] bg-[rgba(255,255,255,0.12)] rounded-[3px] focus-visible:rounded-md" />
                  <span className="h-[46%] w-[3.2%] bg-[rgba(255,255,255,0.25)] rounded-[3px] focus-visible:rounded-md" />
                  <span className="h-[46%] w-[3.2%] bg-[rgba(255,255,255,0.12)] rounded-[3px] focus-visible:rounded-md" />
                  <span className="h-[46%] w-[3.2%] bg-[rgba(255,255,255,0.12)] rounded-[3px] focus-visible:rounded-md" />
                  <span className="h-[46%] w-[3.2%] bg-[rgba(255,255,255,0.12)] rounded-[3px] focus-visible:rounded-md" />
                  <span className="absolute rounded-full [position:absolute] right-[3%] h-[24%] w-[7%] bg-[rgba(255,255,255,0.12)] rounded-[9999px] focus-visible:rounded-md" />
                </div>
                <div className="absolute -translate-x-1/2 border bg-black transition-all border-white/10 [border-top-width:0px] [border-bottom-width:1px] [position:absolute] left-[50%] top-0 z-20 h-1.25 w-14.5 bg-[rgb(0_0_0/var(--tw-bg-opacity,1))] [transition-property:all] ease-[cubic-bezier(0.32,0.72,0,1)] duration-[0.42s] [border-inline-width:1px] border-[rgba(255,255,255,0.1)] rounded-b-[6px] overflow-hidden focus-visible:rounded-b-[6px] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!">
                  <div className="flex items-center gap-2 [display:flex] h-7.5 [align-items:center] opacity-[0] [transition-property:opacity] ease-in-out duration-200 px-0.75 [gap:0.5rem] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]!">
                    <span
                      aria-hidden="true"
                      className="rounded-full bg-[#03141b] shadow-[0_0_0_1.5px_rgba(0,229,255,0.5)] shrink-0 bg-[rgb(3_20_27/var(--tw-bg-opacity,1))] bg-no-repeat [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [filter:brightness(1.45)_saturate(1.1)] rounded-[9999px] size-[1.5rem] focus-visible:rounded-md"
                      style={{
                        backgroundImage:
                          'url("https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/her-waves-ylpSr2Zz.webp")',
                        backgroundSize: "40px auto",
                        backgroundPosition: "-8px 100%",
                      }}
                    />
                    <span className="min-w-0 [min-width:0px] flex-[1_1_0%] text-ellipsis whitespace-nowrap text-[10.5px] font-medium leading-4 text-[rgba(255,255,255,0.85)] overflow-hidden min-[640px]:text-[11px]" />
                    <span className="grid place-items-center rounded-full [display:grid] shrink-0 [place-items:center] text-[rgba(255,255,255,0.55)] rounded-[9999px] size-[1.5rem] focus-visible:rounded-md">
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
                        className="size-[0.75rem]"
                      >
                        <use href={drawing("svg/grid.svg#i")} />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative border shadow-[0_24px_50px_-20px_rgba(0,0,0,0.95)] [position:relative] rounded-br-2xl rounded-bl-2xl bg-[linear-gradient(rgb(23,26,30),rgb(15,17,20))] pb-[4%] pt-[3.5%] [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] px-[5%] [border-width:1px] border-[rgba(255,255,255,0.09)] rounded-t-[3px] focus-visible:rounded-md">
              <span className="absolute [position:absolute] top-0 h-1.25 bg-[rgba(0,0,0,0.5)] inset-x-[38%] rounded-b-[6px] focus-visible:rounded-b-[6px]" />
              <div
                className="flex flex-col [display:flex] [user-select:none] [flex-direction:column] gap-0.75 min-[640px]:gap-1"
                aria-hidden="true"
              >
                <div className="flex [display:flex] gap-0.75 min-[640px]:gap-1">
                  {topKeycapLabels.map((item, index) => (
                    <HoldKeycapLabel key={index} {...item} />
                  ))}
                </div>
                <div className="flex [display:flex] gap-0.75 min-[640px]:gap-1">
                  <span
                    data-l2c-css=""
                    className="ta-key relative grid min-w-0 place-items-center rounded-[4px] border leading-none h-[19px] text-[7.5px] sm:h-[25px] sm:text-[9px] z-10 cursor-pointer touch-none font-mono !text-[11px] sm:!text-[14px] border-cyan-300/45 bg-[#121a20] text-white/90 ta-key-hint"
                    style={{ flex: "1 1 0" }}
                  >
                    `
                  </span>
                  {numericRowKeycaps.map((item, index) => (
                    <HoldKeycapCell key={index} {...item} />
                  ))}
                </div>
                <div className="flex [display:flex] gap-0.75 min-[640px]:gap-1">
                  {qwertyTopRowKeycaps.map((item, index) => (
                    <HoldKeycapCell key={index} {...item} />
                  ))}
                </div>
                <div className="flex [display:flex] gap-0.75 min-[640px]:gap-1">
                  {qwertyHomeRowKeycaps.map((item, index) => (
                    <HoldKeycapCell key={index} {...item} />
                  ))}
                </div>
                <div className="flex [display:flex] gap-0.75 min-[640px]:gap-1">
                  {qwertyBottomRowKeycaps.map((item, index) => (
                    <HoldKeycapCell key={index} {...item} />
                  ))}
                </div>
                <div className="flex [display:flex] gap-0.75 min-[640px]:gap-1">
                  {modifierRowKeycaps.map((item, index) => (
                    <HoldKeycapCell key={index} {...item} />
                  ))}
                  <span
                    className="ta-key relative grid min-w-0 place-items-center rounded-[4px] border leading-none h-[19px] text-[7.5px] sm:h-[25px] sm:text-[9px] bg-[#121519] [position:relative] [display:grid] h-4.75 [min-width:0px] [place-items:center] bg-[rgb(18_21_25/var(--tw-bg-opacity,1))] [font-size:7.5px] [line-height:1] text-[rgba(255,255,255,0.3)] [border-width:1px] border-[rgba(255,255,255,0.06)] rounded-sm min-[640px]:h-6.25 min-[640px]:text-[9px] focus-visible:rounded-md"
                    style={{ flex: "5.75 1 0" }}
                  />
                  {altAndArrowKeycaps.map((item, index) => (
                    <HoldKeycapCell key={index} {...item} />
                  ))}
                </div>
              </div>
              <span className="border mt-[3.5%] block h-5.5 w-[34%] bg-[rgba(255,255,255,0.02)] mx-auto [border-width:1px] border-[rgba(255,255,255,0.05)] rounded-md min-[640px]:h-7.5 focus-visible:rounded-md" />
            </div>
            <p className="text-[12px] mt-5 text-center [font-size:12px] text-[rgba(255,255,255,0.4)]">
              <span className="pointer-fine:hidden">
                {"Try it: press and hold the "}
                <kbd className="font-mono [font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation_Mono','Courier_New',monospace] text-[rgba(255,255,255,0.7)]">
                  `
                </kbd>
                {" key."}
              </span>
            </p>
            <span
              className="[position:absolute] [clip:rect(0px,0px,0px,0px)] whitespace-nowrap -m-px [border-width:0px] overflow-hidden size-[1px]"
              aria-live="polite"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
