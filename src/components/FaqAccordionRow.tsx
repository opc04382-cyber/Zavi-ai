import { useState } from "react";

export type FaqAccordionRowProps = {
  faqToggleId: string;
  faqPanelControlsId: string;
  faqQuestion: string;
  faqPanelId: string;
  faqPanelLabelId: string;
  faqAnswer: string;
};

export function FaqAccordionRow({
  faqToggleId,
  faqPanelControlsId,
  faqQuestion,
  faqPanelId,
  faqPanelLabelId,
  faqAnswer,
}: FaqAccordionRowProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="[border-top-width:calc(1px_*_calc(1_-_var(--tw-divide-y-reverse)))] [border-bottom-width:calc(1px_*_var(--tw-divide-y-reverse))] border-[rgba(255,255,255,0.07)]">
      <button
        type="button"
        id={faqToggleId}
        aria-expanded={isOpen}
        aria-controls={faqPanelControlsId}
        onClick={() => setIsOpen((previous) => !previous)}
        className="group w-full flex items-center justify-between md:px-6 [display:flex] [width:100%] [align-items:center] [justify-content:space-between] text-left py-4 px-5 gap-5 min-[768px]:py-5 min-[768px]:px-6"
      >
        <span className="text-white tracking-tight text-[15px] font-semibold [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-base/6">
          {faqQuestion}
        </span>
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
          className={`transition-all duration-300 group-hover:text-white shrink-0 text-[rgba(255,255,255,0.55)] [transition-property:all] ease-in-out [transition-duration:0.3s] size-[18px] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! ${isOpen ? "rotate-180 text-white" : ""}`}
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        id={faqPanelId}
        role="region"
        aria-labelledby={faqPanelLabelId}
        className={`grid transition-[grid-template-rows,opacity] duration-300 [display:grid] ease-out [transition-duration:0.3s] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! ${isOpen ? "grid-rows-[1fr] opacity-[1]" : "grid-rows-[0fr] opacity-[0]"}`}
      >
        <div className="overflow-hidden">
          <div className="md:px-6 pb-5 px-5 min-[768px]:pb-6 min-[768px]:px-6">
            <p className="text-[15px] leading-relaxed text-[rgba(255,255,255,0.7)]">
              {faqAnswer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
