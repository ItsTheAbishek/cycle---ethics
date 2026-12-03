import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyMattersSection } from './components/WhyMattersSection';
import { InfrastructureExplorer } from './components/InfrastructureExplorer';
import { EngineeringEthicsSection } from './components/EngineeringEthicsSection';
import { InclusivitySection } from './components/InclusivitySection';
import { SafetyChecker } from './components/SafetyChecker';
import { MobilityCalculator } from './components/MobilityCalculator';
import { RoadSimulator } from './components/RoadSimulator';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CommunitySection } from './components/CommunitySection';
import { ResourcesSection } from './components/ResourcesSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6EF] text-[#172321] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#C5F36A] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#123C32]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <WhyMattersSection />
        <InfrastructureExplorer />
        <EngineeringEthicsSection />
        <InclusivitySection />
        <SafetyChecker />
        <MobilityCalculator />
        <RoadSimulator />
        <CaseStudiesSection />
        <CommunitySection />
        <ResourcesSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
