import { useEffect, useState } from "react";
import { Spacer } from "./sections/Spacer";
import { Navbar } from "./sections/Navbar";
import { HeroIntroduction } from "./sections/HeroIntroduction";
import { StonicCharacter } from "./sections/StonicCharacter";
import { TheyDidnTBuySection } from "./sections/TheyDidnTBuySection";
import { LifetimePlan } from "./sections/LifetimePlan";
import { FounderStory } from "./sections/FounderStory";
import { Faq } from "./sections/Faq";
import { Footer } from "./sections/Footer";
import { SuperAdminPanel } from "./components/admin/SuperAdminPanel";

function isSuperAdminHash() {
  return window.location.hash === "#super-admin";
}

export default function App() {
  const [showSuperAdmin, setShowSuperAdmin] = useState(isSuperAdminHash);

  useEffect(() => {
    const onHashChange = () => {
      setShowSuperAdmin(isSuperAdminHash());
    };

    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  if (showSuperAdmin) {
    return (
      <SuperAdminPanel
        onExit={() => {
          window.location.hash = "#home";
        }}
      />
    );
  }

  return (
    <>
      {" "}
      <div>
        <div className="noise-bg" />
        <div className="text-white selection:bg-accent-500 selection:text-black min-h-screen bg-transparent text-[rgb(255_255_255/var(--tw-text-opacity,1))] selection:bg-[rgb(56_189_248/var(--tw-bg-opacity,1))] selection:text-[rgb(0_0_0/var(--tw-text-opacity,1))]">
          <Spacer />
          <Navbar />
          <main>
            <HeroIntroduction />
            <StonicCharacter />
            <TheyDidnTBuySection />
            <LifetimePlan />
            <FounderStory />
            <Faq />
          </main>
          <Footer />
        </div>
      </div>{" "}
    </>
  );
}
