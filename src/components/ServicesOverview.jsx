// src/components/ServicesOverview.jsx
import { Link } from 'react-router-dom';

// All imports – now complete!
import trainingImg    from '/src/assets/training-workshop.jpg';     // Training
import auditingImg    from '/src/assets/auditing-review.jpg';       // Auditing
import outsourcingImg from '/src/assets/hr-interview.jpg';          // Outsourcing/HR
import researchImg    from '/src/assets/research-analysis.jpg';     // ← New: Survey & Research

export default function ServicesOverview() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Services</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">

          {/* Training & Consulting */}
          <div className="relative rounded-xl overflow-hidden shadow-lg h-96 group">
            <img
              src={trainingImg}
              alt="Diverse Kenyan professionals in management systems training and consulting workshop"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col items-center justify-end pb-8 text-white text-center px-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 drop-shadow-md">
                Training & Consulting
              </h3>
              <p className="text-base font-medium mb-6 max-w-xs drop-shadow line-clamp-3">
                ISO 9001, 14001, 45001, 22000, 27001, 21001 + Professional Skills Development
              </p>
              <Link
                to="/services/training"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-lg"
              >
                Read More
              </Link>
            </div>
          </div>

          {/* Auditing Services */}
          <div className="relative rounded-xl overflow-hidden shadow-lg h-96 group">
            <img
              src={auditingImg}
              alt="Professional team conducting ISO management systems audit and compliance review"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col items-center justify-end pb-8 text-white text-center px-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 drop-shadow-md">
                Auditing Services
              </h3>
              <p className="text-base font-medium mb-6 max-w-xs drop-shadow line-clamp-3">
                Management Systems, Quality, Environmental, Safety & Compliance Audits
              </p>
              <Link
                to="/services/auditing"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-lg"
              >
                Read More
              </Link>
            </div>
          </div>

          {/* Outsourcing & HR Support */}
          <div className="relative rounded-xl overflow-hidden shadow-lg h-96 group">
            <img
              src={outsourcingImg}
              alt="HR team conducting recruitment interviews and providing outsourcing support in Kenya"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col items-center justify-end pb-8 text-white text-center px-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 drop-shadow-md">
                Outsourcing & HR Support
              </h3>
              <p className="text-base font-medium mb-6 max-w-xs drop-shadow line-clamp-3">
                Full HR Cycle: Recruitment, Deployment, Payroll & Workforce Management
              </p>
              <Link
                to="/services/outsourcing"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-lg"
              >
                Read More
              </Link>
            </div>
          </div>

          {/* Survey & Research – NEW with image */}
          <div className="relative rounded-xl overflow-hidden shadow-lg h-96 group">
            <img
              src={researchImg}
              alt="Kenyan research team presenting and analyzing survey analytics dashboard, NPS, employee satisfaction data, and insights in modern office meeting"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col items-center justify-end pb-8 text-white text-center px-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 drop-shadow-md">
                Survey & Research
              </h3>
              <p className="text-base font-medium mb-6 max-w-xs drop-shadow line-clamp-3">
                Employee Satisfaction Surveys, NPS, Corruption Perception, Market & Social Research
              </p>
              <Link
                to="/services/survey"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-lg"
              >
                Read More
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}