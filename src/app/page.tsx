import { UtilBar } from "@/components/layout/UtilBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AwardStrip } from "@/components/sections/AwardStrip";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { Differentiation } from "@/components/sections/Differentiation";
import { Compare } from "@/components/sections/Compare";
import { Effects } from "@/components/sections/Effects";
import { Industry } from "@/components/sections/Industry";
import { Security } from "@/components/sections/Security";
import { Cases } from "@/components/sections/Cases";
import { Steps } from "@/components/sections/Steps";
import { Pricing } from "@/components/sections/Pricing";
import { FinalCta } from "@/components/sections/FinalCta";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <>
      <UtilBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <AwardStrip />
        <LogoStrip />
        <Problem />
        <Solution />
        <Differentiation />
        <Compare />
        <Effects />
        <Industry />
        <Security />
        <Cases />
        <Steps />
        <Pricing />
        <FinalCta />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
