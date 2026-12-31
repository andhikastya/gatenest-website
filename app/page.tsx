import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Intro } from "@/components/layout/Intro";
import { RevealObserver } from "@/components/interactive/RevealObserver";
import { IconSprite } from "@/components/ui/Icon";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Events } from "@/components/sections/Events";
import { EventTypes } from "@/components/sections/EventTypes";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { MoreFeatures } from "@/components/sections/MoreFeatures";
import { Proof } from "@/components/sections/Proof";
import { SHOW } from "@/lib/sections";

export default function Home() {
  return (
    <>
      <Intro />
      <IconSprite />
      <Header />
      <main id="top">
        <Hero />
        <HowItWorks />
        <EventTypes />
        <Features />
        <MoreFeatures />
        {SHOW.events && <Events />}
        {SHOW.proof && <Proof />}
        <ClosingCta />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
