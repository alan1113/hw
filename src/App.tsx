import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OriginsSection } from './components/OriginsSection';
import { GameSetupSection } from './components/GameSetupSection';
import { RoleCodex } from './components/RoleCodex';
import { GameFlowSimulator } from './components/GameFlowSimulator';
import { StrategyAndGlossary } from './components/StrategyAndGlossary';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1917]">
      <Navbar />
      <main>
        <HeroSection />
        <OriginsSection />
        <GameSetupSection />
        <RoleCodex />
        <GameFlowSimulator />
        <StrategyAndGlossary />
      </main>
      <Footer />
    </div>
  );
}

export default App;
