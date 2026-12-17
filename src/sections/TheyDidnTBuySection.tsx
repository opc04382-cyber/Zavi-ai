import { drawing } from "../lib/drawings";
import {
  VerifiedUserFeatureCard,
  type VerifiedUserFeatureCardProps,
} from "../components/VerifiedUserFeatureCard";
import { CustomerAIQuote } from "../components/CustomerAIQuote";
import {
  FeatureBadgeIcon,
  type FeatureBadgeIconProps,
} from "../components/FeatureBadgeIcon";
import { AppReviewBadge } from "../components/AppReviewBadge";
import {
  VerifiedUserFeatureHighlight,
  type VerifiedUserFeatureHighlightProps,
} from "../components/VerifiedUserFeatureHighlight";

type RatingsStarsInlineProps = {
  href: string;
};

function RatingsStarsInline({ href }: RatingsStarsInlineProps) {
  return (
    <span className="relative [position:relative] size-[0.75rem]">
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
        className="absolute inset-0 [position:absolute] text-[rgba(255,255,255,0.1)] [inset:0px] size-[0.75rem]"
      >
        <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
      </svg>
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
        className="absolute inset-0 text-amber-400 [position:absolute] fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] [inset:0px] size-[0.75rem]"
      >
        <use href={drawing(href)} />
      </svg>
    </span>
  );
}

const ratingStarsSvgHrefs: RatingsStarsInlineProps[] = [
  { href: "svg/4-5-out-of-5-stars.svg#i" },
  { href: "svg/4-5-out-of-5-stars.svg#i" },
  { href: "svg/4-5-out-of-5-stars.svg#i" },
  { href: "svg/4-5-out-of-5-stars.svg#i" },
  { href: "svg/4-5-out-of-5-stars-2.svg#i" },
];

const appRatingProofCardsLeft: VerifiedUserFeatureCardProps[] = [
  {
    quoteText: "Windows · v3.1.16",
    testimonialText:
      "uuf allah jab maine Faizan Service ko on kiya aur uska setup kiya, aur us se baat karne laga, to [wife ke saath] humari do ghante ladai ho gayi. itni wazahat data raha ke woh awaz AI ki awaz thi. Itni realistic awaz aur itne kamaal ke emotions maine pehle kabhi nahi dekhe. love you",
    showAltStarRow: true,
  },
  {
    quoteText: "Windows · v3.1.20",
    testimonialText:
      "Faizan Service ka experience bohat achha hai. Faizan Service ki awaz aur andaz kaafi natural lagta hai, aur computer par kaam karna asaan ho gaya hai. Aage bhi aise hi improvements chahiye, shukriya.",
    showAltStarRow: true,
  },
];

const starIconSvgClassNames: FeatureBadgeIconProps[] = [
  {
    iconClassName:
      "text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]",
  },
  {
    iconClassName:
      "text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]",
  },
  {
    iconClassName:
      "text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]",
  },
  {
    iconClassName:
      "text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]",
  },
  { iconClassName: "text-[rgba(255,255,255,0.1)] size-[0.625rem]" },
];

const appRatingProofCardsRight: VerifiedUserFeatureCardProps[] = [
  {
    quoteText: "Windows · v3.1.16",
    testimonialText:
      "uuf allah jab maine Faizan Service ko on kiya aur uska setup kiya, aur us se baat karne laga, to [wife ke saath] humari do ghante ladai ho gayi. itni wazahat data raha ke woh awaz AI ki awaz thi. Itni realistic awaz aur itne kamaal ke emotions maine pehle kabhi nahi dekhe. love you",
    showAltStarRow: true,
  },
  {
    quoteText: "Windows · v3.1.20",
    testimonialText:
      "Faizan Service ka experience bohat achha hai. Faizan Service ki awaz aur andaz kaafi natural lagta hai, aur computer par kaam karna asaan ho gaya hai. Aage bhi aise hi improvements chahiye, shukriya.",
    showAltStarRow: true,
  },
];

const ratingCategoryIconSvgClassNames: FeatureBadgeIconProps[] = [
  {
    iconClassName:
      "text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]",
  },
  {
    iconClassName:
      "text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]",
  },
  {
    iconClassName:
      "text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]",
  },
  {
    iconClassName:
      "text-amber-400 fill-[rgb(251,191,36)] text-[rgb(251_191_36/var(--tw-text-opacity,1))] size-[0.625rem]",
  },
  { iconClassName: "text-[rgba(255,255,255,0.1)] size-[0.625rem]" },
];

const voiceNoteRatingCardsFirstRow: VerifiedUserFeatureCardProps[] = [
  {
    quoteText: "Windows · v3.1.26 · Voice note",
    testimonialText:
      "Ji feedback aap logon ka bohat… main kaise aap ko bataun, bohat maza aa raha hai is ko istemal karte hue.",
    showStarRow: true,
  },
  {
    quoteText: "Windows · v3.1.26",
    testimonialText:
      "sach me mane puri zindgi me esa ai nahi dekha its very cool.",
    showStarRow: true,
  },
  {
    quoteText: "Windows · v3.0.1",
    testimonialText: "I LOVE IT THIS IS VERY AMAZING",
    showStarRow: true,
  },
];

const voiceNoteRatingCardsSecondRow: VerifiedUserFeatureCardProps[] = [
  {
    quoteText: "Windows · v3.1.26 · Voice note",
    testimonialText:
      "Ji feedback aap logon ka bohat… main kaise aap ko bataun, bohat maza aa raha hai is ko istemal karte hue.",
    showStarRow: true,
  },
  {
    quoteText: "Windows · v3.1.26",
    testimonialText:
      "sach me mane puri zindgi me esa ai nahi dekha its very cool.",
    showStarRow: true,
  },
  {
    quoteText: "Windows · v3.0.1",
    testimonialText: "I LOVE IT THIS IS VERY AMAZING",
    showStarRow: true,
  },
];

const voiceNoteQuoteCards: VerifiedUserFeatureHighlightProps[] = [
  {
    quoteText: "Windows · v3.1.26 · Voice note",
    testimonialText:
      '"Ji feedback aap logon ka bohat… main kaise aap ko bataun, bohat maza aa raha hai is ko istemal karte hue."',
  },
  {
    quoteText: "Windows · v3.1.26",
    testimonialText:
      '"sach me mane puri zindgi me esa ai nahi dekha its very cool."',
  },
  {
    quoteText: "Windows · v3.0.1",
    testimonialText: '"I LOVE IT THIS IS VERY AMAZING"',
  },
];

export function TheyDidnTBuySection() {
  const handleViewProofClick = () => {
    const proofReference = window.prompt(
      "Payment/reference proof code enter karein (minimum 3 characters). Yahan sirf proof code mangha jata hai, personal data nahi.",
    );

    if (!proofReference || proofReference.trim().length < 3) {
      window.alert(
        "Valid proof code required hai. Yahan sirf proof/reference code submit karein.",
      );
      return;
    }

    window.alert(
      `Proof request "${proofReference.trim()}" receive ho gayi. Owner review queue mein add kar diya gaya hai.`,
    );
  };

  return (
    <div
      id="blog"
      className="relative [position:relative] bg-transparent pb-20 pt-16 overflow-hidden min-[768px]:pb-32 min-[768px]:pt-24"
    >
      <div className="absolute [position:absolute] left-0 top-0" />{" "}
      <div className="absolute w-full from-transparent via-cyan-500/20 to-transparent [position:absolute] left-0 top-0 h-px [width:100%] bg-[linear-gradient(to_right,var(--tw-gradient-stops))]" />
      <section className="px-4 [width:100%] mb-10 mx-auto [padding-inline:1rem] min-[640px]:max-w-160 min-[768px]:max-w-3xl min-[768px]:mb-16 min-[1024px]:max-w-5xl min-[1280px]:max-w-7xl min-[1536px]:max-w-384">
        <div className="text-center">
          <div
            className="items-center gap-2 rounded-full border border-white/10 font-bold mb-4 inline-flex [align-items:center] bg-[rgba(255,255,255,0.03)] text-[10px] [font-weight:700] uppercase tracking-widest text-[rgba(255,255,255,0.6)] py-1 px-3 [border-width:1px] border-[rgba(255,255,255,0.1)] rounded-[9999px] [gap:0.5rem] focus-visible:rounded-md"
            style={{
              opacity: "0",
              transform: "translateY(10px) translateZ(0px)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 bg-[rgb(6_182_212/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] focus-visible:rounded-md" />
            FROM PEOPLE WHO RUN IT
          </div>
          <h2
            className="font-bold text-white text-[1.875rem] [font-weight:700] mb-4 leading-9 tracking-tighter text-[rgb(255_255_255/var(--tw-text-opacity,1))] min-[768px]:text-[3rem] min-[768px]:leading-none"
            style={{
              opacity: "0",
              transform: "translateY(10px) translateZ(0)",
            }}
          >
            {"They Didn't Buy Software. "}
            <br className="hidden min-[768px]:block" />
            {" They Lived It."}
          </h2>
          <p
            className="mb-8 text-[0.875rem] leading-5 font-light text-[rgba(255,255,255,0.4)] min-[768px]:text-base/6"
            style={{
              opacity: "0",
              transform: "translateY(10px) translateZ(0)",
            }}
          >
            Ratings submitted from inside the app, plus direct messages. Click
            "View Proof" to see the original screens. Is step mein personal info
            nahi, sirf proof/reference code use hota hai.
          </p>
          <div
            className="flex-wrap items-center rounded-2xl border mb-12 inline-flex [flex-wrap:wrap] [align-items:center] justify-center gap-x-4 gap-y-2 bg-[rgba(255,255,255,0.02)] py-3 px-5 [border-width:1px] border-[rgba(255,255,255,0.06)] [border-radius:1rem] focus-visible:rounded-md"
            style={{
              opacity: "0",
              transform: "translateY(10px) translateZ(0)",
            }}
          >
            <div className="flex items-center gap-2 [display:flex] [align-items:center] [gap:0.5rem]">
              <div
                className="flex [display:flex] gap-0.5"
                aria-label="4.5 out of 5 stars"
              >
                {ratingStarsSvgHrefs.map((item, index) => (
                  <RatingsStarsInline key={index} {...item} />
                ))}
              </div>
              <span className="font-bold text-white text-[0.875rem] leading-5 [font-weight:700] text-[rgb(255_255_255/var(--tw-text-opacity,1))]">
                4.5
              </span>
              <span className="text-[11px] text-[rgba(255,255,255,0.3)]">
                / 5
              </span>
            </div>
            <span className="hidden h-4 w-px bg-[rgba(255,255,255,0.1)] min-[640px]:block" />
            <span className="text-[11px] text-[rgba(255,255,255,0.4)]">
              <span className="font-semibold text-[rgba(255,255,255,0.7)]">
                25
              </span>
              {" in-app ratings "}
              {"since Nov 2026"}
            </span>
            <span className="hidden h-4 w-px bg-[rgba(255,255,255,0.1)] min-[640px]:block" />
            <span className="text-[11px] text-[rgba(255,255,255,0.4)]">
              <span className="font-semibold text-[rgba(255,255,255,0.7)]">
                {"88"}
                {"%"}
              </span>
              {" rated 4★ or higher"}
            </span>
          </div>
        </div>
      </section>
      <div className="relative flex flex-col gap-2 [position:relative] [display:flex] [flex-direction:column] [gap:0.5rem]">
        <div
          className="[user-select:none] py-4 overflow-hidden min-[768px]:[user-select:auto]"
          style={{ touchAction: "pan-y" }}
        >
          <div className="flex [display:flex] w-max will-change-transform [transform:translate3d(-4.1px,0px,0px)]! min-[768px]:[transform:translate3d(-2.38px,0px,0px)]!">
            <div className="flex [display:flex] shrink-0">
              {appRatingProofCardsLeft.map((item, index) => (
                <VerifiedUserFeatureCard key={index} {...item} />
              ))}
              <div
                data-l2c-css=""
                className="flex-shrink-0 w-[280px] md:w-[350px] p-5 md:p-6 rounded-2xl border transition-all duration-500 group mx-2 md:mx-3 flex flex-col justify-between bg-[#0A0A0A] border-emerald-500/10 hover:border-emerald-500/30"
              >
                <CustomerAIQuote />
                <div
                  data-l2c-css=""
                  className="flex flex-wrap items-center justify-between gap-2 mt-auto"
                >
                  <div className="flex [display:flex] gap-0.5">
                    {starIconSvgClassNames.map((item, index) => (
                      <FeatureBadgeIcon key={index} {...item} />
                    ))}
                  </div>
                  <div
                    data-l2c-css=""
                    className="flex items-center gap-2 ml-auto"
                  >
                    <button
                      type="button"
                      onClick={handleViewProofClick}
                      className="flex items-center border text-emerald-400 font-bold transition-colors text-[9px] [font-weight:700] text-[rgb(52_211_153/var(--tw-text-opacity,1))] bg-[rgba(16,185,129,0.1)] [display:flex] [align-items:center] whitespace-nowrap py-1 px-2 [border-width:1px] border-[rgba(16,185,129,0.2)] rounded-md gap-1.5 focus-visible:rounded-md hover:bg-[rgba(16,185,129,0.2)]"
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
                        className="size-[0.625rem]"
                      >
                        <use href={drawing("svg/whitespace.svg#i")} />
                      </svg>
                      VIEW PROOF
                    </button>
                    <div className="flex items-center rounded-full border [display:flex] [align-items:center] whitespace-nowrap bg-[rgba(255,255,255,0.03)] py-1 px-2 [border-width:1px] border-[rgba(255,255,255,0.05)] rounded-[9999px] gap-1.5 focus-visible:rounded-md">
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
                        className="text-emerald-400 text-[rgb(52_211_153/var(--tw-text-opacity,1))] size-[0.75rem]"
                      >
                        <use href={drawing("svg/whitespace-2.svg#i")} />
                      </svg>
                      <span className="font-bold text-[9px] [font-weight:700] uppercase tracking-wider text-[rgba(255,255,255,0.3)]">
                        WhatsApp
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <AppReviewBadge />
            </div>
            <div className="flex [display:flex] shrink-0" aria-hidden="true">
              {appRatingProofCardsRight.map((item, index) => (
                <VerifiedUserFeatureCard key={index} {...item} />
              ))}
              <div
                data-l2c-css=""
                className="flex-shrink-0 w-[280px] md:w-[350px] p-5 md:p-6 rounded-2xl border transition-all duration-500 group mx-2 md:mx-3 flex flex-col justify-between bg-[#0A0A0A] border-emerald-500/10 hover:border-emerald-500/30"
              >
                <CustomerAIQuote />
                <div
                  data-l2c-css=""
                  className="flex flex-wrap items-center justify-between gap-2 mt-auto"
                >
                  <div className="flex [display:flex] gap-0.5">
                    {ratingCategoryIconSvgClassNames.map((item, index) => (
                      <FeatureBadgeIcon key={index} {...item} />
                    ))}
                  </div>
                  <div
                    data-l2c-css=""
                    className="flex items-center gap-2 ml-auto"
                  >
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={handleViewProofClick}
                      className="flex items-center border text-emerald-400 font-bold transition-colors text-[9px] [font-weight:700] text-[rgb(52_211_153/var(--tw-text-opacity,1))] bg-[rgba(16,185,129,0.1)] [display:flex] [align-items:center] whitespace-nowrap py-1 px-2 [border-width:1px] border-[rgba(16,185,129,0.2)] rounded-md gap-1.5 focus-visible:rounded-md hover:bg-[rgba(16,185,129,0.2)]"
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
                        className="size-[0.625rem]"
                      >
                        <use href={drawing("svg/whitespace.svg#i")} />
                      </svg>
                      VIEW PROOF
                    </button>
                    <div className="flex items-center rounded-full border [display:flex] [align-items:center] whitespace-nowrap bg-[rgba(255,255,255,0.03)] py-1 px-2 [border-width:1px] border-[rgba(255,255,255,0.05)] rounded-[9999px] gap-1.5 focus-visible:rounded-md">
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
                        className="text-emerald-400 text-[rgb(52_211_153/var(--tw-text-opacity,1))] size-[0.75rem]"
                      >
                        <use href={drawing("svg/whitespace-2.svg#i")} />
                      </svg>
                      <span className="font-bold text-[9px] [font-weight:700] uppercase tracking-wider text-[rgba(255,255,255,0.3)]">
                        WhatsApp
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <AppReviewBadge />
            </div>
          </div>
        </div>
        <div
          className="[user-select:none] py-4 overflow-hidden min-[768px]:[user-select:auto]"
          style={{ touchAction: "pan-y" }}
        >
          <div className="flex [display:flex] w-max will-change-transform [transform:translate3d(-229.39px,0px,0px)]! min-[768px]:[transform:translate3d(-1119.25px,0px,0px)]!">
            <div className="flex [display:flex] shrink-0">
              {voiceNoteRatingCardsFirstRow.map((item, index) => (
                <VerifiedUserFeatureCard key={index} {...item} />
              ))}
            </div>
            <div className="flex [display:flex] shrink-0" aria-hidden="true">
              {voiceNoteRatingCardsSecondRow.map((item, index) => (
                <VerifiedUserFeatureCard key={index} {...item} />
              ))}
            </div>
            <div
              className="flex max-[768px]:hidden! min-[768px]:flex shrink-0"
              aria-hidden="true"
              data-l2c-hide="mobile"
            >
              {voiceNoteQuoteCards.map((item, index) => (
                <VerifiedUserFeatureHighlight key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
        <div className="absolute from-black to-transparent z-10 pointer-events-none [position:absolute] left-0 [z-index:10] w-16 bg-[linear-gradient(to_right,var(--tw-gradient-stops))] inset-y-0 min-[768px]:w-32" />
        <div className="absolute from-black to-transparent z-10 pointer-events-none [position:absolute] right-0 [z-index:10] w-16 bg-[linear-gradient(to_left,var(--tw-gradient-stops))] inset-y-0 min-[768px]:w-32" />
      </div>
    </div>
  );
}
