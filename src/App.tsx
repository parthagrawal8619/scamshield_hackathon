import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useRoute } from '@/lib/router';
import LandingPage from '@/pages/LandingPage';
import CheckerPage from '@/pages/CheckerPage';
import SimulatorPage from '@/pages/SimulatorPage';
import LearnPage from '@/pages/LearnPage';
import ReportPage from '@/pages/ReportPage';
import DashboardPage from '@/pages/DashboardPage';

function App() {
  const route = useRoute();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {route === 'home' && <LandingPage />}
        {route === 'check' && <CheckerPage />}
        {route === 'simulator' && <SimulatorPage />}
        {route === 'learn' && <LearnPage />}
        {route === 'report' && <ReportPage />}
        {route === 'dashboard' && <DashboardPage />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
