// src/App.jsx
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Home page components
import Hero from './components/Hero';
import About from './components/About';
import ServicesOverview from './components/ServicesOverview';
import Resources from './components/Resources';
import Contact from './components/Contact';

// Service detail pages
import TrainingDetail from './pages/TrainingDetail';
import AuditingDetail from './pages/AuditingDetail';
import OutsourcingDetail from './pages/OutsourcingDetail';
import SurveyDetail from './pages/SurveyDetail';

// Resource detail pages
import CompanyProfileDetail from './pages/CompanyProfileDetail';
import CareersDetail from './pages/CareersDetail';

// New detail pages for About & Contact
import AboutDetail from './pages/AboutDetail';
import ContactDetail from './pages/ContactDetail';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />

      <main className="pt-20 md:pt-24">
        <Routes>
          {/* Home page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <ServicesOverview />
                <Resources />
                <Contact />
              </>
            }
          />

          {/* Service detail pages */}
          <Route path="/services/training" element={<TrainingDetail />} />
          <Route path="/services/auditing" element={<AuditingDetail />} />
          <Route path="/services/outsourcing" element={<OutsourcingDetail />} />
          <Route path="/services/survey" element={<SurveyDetail />} />

          {/* Resource detail pages */}
          <Route path="/resources/profile" element={<CompanyProfileDetail />} />
          <Route path="/resources/careers" element={<CareersDetail />} />

          {/* About & Contact full pages */}
          <Route path="/about" element={<AboutDetail />} />
          <Route path="/contact" element={<ContactDetail />} />

          {/* 404 fallback */}
          <Route
            path="*"
            element={
              <div className="text-center py-32">
                <h2 className="text-4xl font-bold mb-6">404 - Page Not Found</h2>
                <p className="text-xl mb-8">Sorry, we couldn't find that page.</p>
                <Link to="/" className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700">
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;