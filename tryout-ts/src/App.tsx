import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PassingGradeCalculator } from './components/PassingGradeCalculator';
import { RulesSection } from './components/RulesSection';
import { CtaSection, FaqSection, PlansSection, ResultsSection, StepsSection } from './components/Sections';
import { StrategySection } from './components/StrategySection';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RulesSection />
        <PassingGradeCalculator />
        <StrategySection />
        <ResultsSection />
        <PlansSection />
        <StepsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
