import { I18nProvider } from './i18n';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { PilotSection } from './components/PilotSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ClimateSection } from './components/ClimateSection';
import { SecuritySection } from './components/SecuritySection';
import { MonitoringSection } from './components/MonitoringSection';
import { ScalabilitySection } from './components/ScalabilitySection';
import { VisionSection } from './components/VisionSection';
import { CtaFooterSection } from './components/CtaFooterSection';

export function App() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-white text-slate-900">
        <Header />
        <main>
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <PilotSection />
          <ArchitectureSection />
          <ClimateSection />
          <SecuritySection />
          <MonitoringSection />
          <ScalabilitySection />
          <VisionSection />
          <CtaFooterSection />
        </main>
      </div>
    </I18nProvider>
  );
}

export default App;
