import { useState } from "react";
import { drawing } from "../lib/drawings";
import {
  FaqAccordionRow,
  type FaqAccordionRowProps,
} from "../components/FaqAccordionRow";
import { pricingConfig } from "../config/pricing";

type FaqAccordionPanelItemProps = {
  questionId: string;
  answerId: string;
  questionLabel: string;
  answerRegionId: string;
  questionLabelId: string;
  answerText: string;
};

function FaqAccordionPanelItem({
  questionId,
  answerId,
  questionLabel,
  answerRegionId,
  questionLabelId,
  answerText,
}: FaqAccordionPanelItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        id={questionId}
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={() => setIsOpen((previous) => !previous)}
        className="group w-full flex items-center justify-between md:px-6 [display:flex] [width:100%] [align-items:center] [justify-content:space-between] text-left py-4 px-5 gap-5 min-[768px]:py-5 min-[768px]:px-6"
      >
        <span className="text-white tracking-tight text-[15px] font-semibold [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-base/6">
          {questionLabel}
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
        id={answerRegionId}
        role="region"
        aria-labelledby={questionLabelId}
        className={`grid transition-[grid-template-rows,opacity] duration-300 [display:grid] ease-out [transition-duration:0.3s] [@media(prefers-reduced-motion:reduce)]:duration-[0.01ms]! ${isOpen ? "grid-rows-[1fr] opacity-[1]" : "grid-rows-[0fr] opacity-[0]"}`}
      >
        <div className="overflow-hidden">
          <div className="md:px-6 pb-5 px-5 min-[768px]:pb-6 min-[768px]:px-6">
            <p className="text-[15px] leading-relaxed text-[rgba(255,255,255,0.7)]">
              {answerText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const aboutStonicFaqItems: FaqAccordionRowProps[] = [
  {
    faqToggleId: "faq-q-about-not-work",
    faqPanelControlsId: "faq-a-about-not-work",
    faqQuestion: "Is Faizan Service a work or business automation tool?",
    faqPanelId: "faq-a-about-not-work",
    faqPanelLabelId: "faq-q-about-not-work",
    faqAnswer:
      "No. Faizan Service is an experience: a character you talk to, not a tool you work with. It is not designed for unattended business automation.",
  },
  {
    faqToggleId: "faq-q-about-requirements",
    faqPanelControlsId: "faq-a-about-requirements",
    faqQuestion: "What do I need to run it?",
    faqPanelId: "faq-a-about-requirements",
    faqPanelLabelId: "faq-q-about-requirements",
    faqAnswer:
      "A Windows 10 or Windows 11 PC, an internet connection, and a microphone to talk with it. A standard modern PC runs it smoothly.",
  },
];

const lifetimeCloudFaqItems: FaqAccordionRowProps[] = [
  {
    faqToggleId: "faq-q-plans-cloud",
    faqPanelControlsId: "faq-a-plans-cloud",
    faqQuestion: "What is Faizan Service Cloud?",
    faqPanelId: "faq-a-plans-cloud",
    faqPanelLabelId: "faq-q-plans-cloud",
    faqAnswer:
      "Faizan Service Cloud runs the AI on our servers so you do not need your own key. In this temporary release, all plans are FREE and available with no checkout.",
  },
  {
    faqToggleId: "faq-q-plans-api-key",
    faqPanelControlsId: "faq-a-plans-api-key",
    faqQuestion: "Do I need my own AI API key?",
    faqPanelId: "faq-a-plans-api-key",
    faqPanelLabelId: "faq-q-plans-api-key",
    faqAnswer:
      "No, not required for this free release. Optional key support can still be enabled later.",
  },
];

export function Faq() {
  return (
    <section className="relative [position:relative]">
      <div
        className="absolute inset-0 bg-black pointer-events-none [position:absolute] z-0 bg-[rgb(0_0_0/var(--tw-bg-opacity,1))] [inset:0px]"
        style={{ opacity: "0.1" }}
      />
      <section
        id="faq"
        aria-label="Frequently Asked Questions"
        className="relative [border-top-width:1px] [position:relative] pb-12 pt-24 border-[rgba(255,255,255,0.04)]"
      >
        <div className="px-4 [width:100%] max-w-3xl mx-auto [padding-inline:1rem] min-[640px]:px-6">
          <div
            className="mb-10 text-center min-[768px]:mb-12"
            style={{ opacity: "1", transform: "none" }}
          >
            <div className="[border:1px_solid_var(--border-subtle)] mb-5 inline-flex [align-items:center] [background:var(--surface-1)] text-[0.625rem] [font-weight:700] tracking-[0.15em] uppercase text-(--text-muted) mx-auto py-1 px-3 rounded-[9999px] gap-1.5">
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
                <use href={drawing("svg/tag.svg#i")} />
              </svg>
              {" FAQ"}
            </div>
            <h2 className="font-bold text-white tracking-tight text-[1.875rem] [font-weight:700] mb-3 leading-9 [letter-spacing:-0.025em] text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-4xl/10">
              Common Questions
            </h2>
            <p className="max-w-md text-[15px] text-[rgba(255,255,255,0.6)] mx-auto">
              Everything to know before you start free.
            </p>
          </div>
          <div
            className="space-y-8 md:space-y-10"
            style={{ opacity: "1", transform: "none" }}
          >
            <div>
              <h3 className="text-[13px] font-semibold mb-3 uppercase tracking-[0.14em] text-[rgba(255,255,255,0.6)] px-1">
                About Faizan Service
              </h3>
              <div className="rounded-2xl border divide-y bg-[rgba(255,255,255,0.03)] [border-width:1px] border-[rgba(255,255,255,0.09)] [border-radius:1rem] overflow-hidden focus-visible:rounded-md">
                <FaqAccordionPanelItem
                  questionId="faq-q-about-what"
                  answerId="faq-a-about-what"
                  questionLabel="What is Faizan Service?"
                  answerRegionId="faq-a-about-what"
                  questionLabelId="faq-q-about-what"
                  answerText="Faizan Service is an AI character that lives on your Windows PC. It talks with you in a natural voice, remembers you, and can help with everyday actions."
                />
                {aboutStonicFaqItems.map((item, index) => (
                  <FaqAccordionRow key={index} {...item} />
                ))}
              </div>
            </div>
            <div className="mt-[calc(2rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(2rem*var(--tw-space-y-reverse))] min-[768px]:mt-[calc(2.5rem*calc(1-var(--tw-space-y-reverse)))] min-[768px]:mb-[calc(2.5rem*var(--tw-space-y-reverse))]">
              <h3 className="text-[13px] font-semibold mb-3 uppercase tracking-[0.14em] text-[rgba(255,255,255,0.6)] px-1">
                Free Access
              </h3>
              <div className="rounded-2xl border divide-y bg-[rgba(255,255,255,0.03)] [border-width:1px] border-[rgba(255,255,255,0.09)] [border-radius:1rem] overflow-hidden focus-visible:rounded-md">
                <FaqAccordionPanelItem
                  questionId="faq-q-plans-lifetime"
                  answerId="faq-a-plans-lifetime"
                  questionLabel="Is Faizan Service free?"
                  answerRegionId="faq-a-plans-lifetime"
                  questionLabelId="faq-q-plans-lifetime"
                  answerText={`Yes. All current plans are ${pricingConfig.allPlansLabel} at ${pricingConfig.currencySymbol}${pricingConfig.lifetimePrice}. No payment is required in this temporary release.`}
                />
                {lifetimeCloudFaqItems.map((item, index) => (
                  <FaqAccordionRow key={index} {...item} />
                ))}
              </div>
            </div>
            <div className="mt-[calc(2rem*calc(1-var(--tw-space-y-reverse)))] mb-[calc(2rem*var(--tw-space-y-reverse))] min-[768px]:mt-[calc(2.5rem*calc(1-var(--tw-space-y-reverse)))] min-[768px]:mb-[calc(2.5rem*var(--tw-space-y-reverse))]">
              <h3 className="text-[13px] font-semibold mb-3 uppercase tracking-[0.14em] text-[rgba(255,255,255,0.6)] px-1">
                Access and support
              </h3>
              <div className="rounded-2xl border divide-y bg-[rgba(255,255,255,0.03)] [border-width:1px] border-[rgba(255,255,255,0.09)] [border-radius:1rem] overflow-hidden focus-visible:rounded-md">
                <FaqAccordionPanelItem
                  questionId="faq-q-payments-payment"
                  answerId="faq-a-payments-payment"
                  questionLabel="Do I need payment details?"
                  answerRegionId="faq-a-payments-payment"
                  questionLabelId="faq-q-payments-payment"
                  answerText="No. Payment details are not required right now because all plans are FREE."
                />
                <FaqAccordionPanelItem
                  questionId="faq-q-payments-refund"
                  answerId="faq-a-payments-refund"
                  questionLabel="What is your refund policy?"
                  answerRegionId="faq-a-payments-refund"
                  questionLabelId="faq-q-payments-refund"
                  answerText="There is no checkout in this temporary free release, so no payment or refund flow is required. If access fails, contact support and we will restore access."
                />
                <FaqAccordionPanelItem
                  questionId="faq-q-payments-support"
                  answerId="faq-a-payments-support"
                  questionLabel="What support do I get?"
                  answerRegionId="faq-a-payments-support"
                  questionLabelId="faq-q-payments-support"
                  answerText="Every plan includes WhatsApp support and updates. You can also email support@faizanservice.com."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
