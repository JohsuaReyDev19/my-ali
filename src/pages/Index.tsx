import { useRef } from "react";
import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import MemoriesSection from "@/components/MemoriesSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import TimelineSection from "@/components/TimelineSection";
import MusicSection from "@/components/MusicSection";
import SurpriseSection from "@/components/SurpriseSection";
import WhyILoveYouSection from "@/components/WhyILoveYouSection";
import FutureSection from "@/components/FutureSection";
import Footer from "@/components/Footer";

const Index = () => {
  const surpriseRef = useRef<HTMLDivElement>(null);

  const scrollToSurprise = () => {
    surpriseRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative overflow-hidden">
      <FloatingHearts />
      <HeroSection onSurpriseClick={scrollToSurprise} />
      <MemoriesSection />
      <LoveLetterSection />
      <TimelineSection />
      <MusicSection />
      <div ref={surpriseRef}>
        <SurpriseSection />
      </div>
      <WhyILoveYouSection />
      <FutureSection />
      <Footer />
    </main>
  );
};

export default Index;
