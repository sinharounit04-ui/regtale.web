import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EcosystemStrip } from './components/EcosystemStrip';
import { AboutSection } from './components/AboutSection';
import { RealityGapSection } from './components/RealityGapSection';
import { PlatformEngineSection } from './components/PlatformEngineSection';
import { MentorsSection } from './components/MentorsSection';
import { WhyRegTaleSection } from './components/WhyRegTaleSection';
import { ValueEngineSection } from './components/ValueEngineSection';
import { FormatsSection } from './components/FormatsSection';
import { JourneySection } from './components/JourneySection';
import { PrinciplesSection } from './components/PrinciplesSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#0D1025]">
        <Navbar />
        <main>
          <HeroSection />
          <EcosystemStrip />
          <AboutSection />
          <RealityGapSection />
          <PlatformEngineSection />
          <MentorsSection />
          <WhyRegTaleSection />
          <ValueEngineSection />
          <div id="launch-os" />
          <FormatsSection />
          <JourneySection />
          <PrinciplesSection />
          <InquirySection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
