import { Toaster } from 'sonner';
import {
  Navigation,
  Hero,
  TrustBar,
  About,
  PracticeAreas,
  AttorneyProfiles,
  CaseResults,
  Consultation,
  Footer,
} from './sections';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Toast container */}
      <Toaster
        position="top-center"
        richColors
        toastOptions={{
          style: {
            background: '#0C1A2E',
            color: '#F8F5EF',
            border: '1px solid #C9A84C',
          },
        }}
      />
      <Navigation />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <PracticeAreas />
        <AttorneyProfiles />
        <CaseResults />
        <Consultation />
      </main>
      <Footer />
    </div>
  );
}

export default App;
