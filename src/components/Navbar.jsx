// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import logo from '/src/assets/logo.png';  // ← CHANGE THIS if filename is different
                                      // Examples:
                                      //   '/src/assets/inara-crest-logo.png'
                                      //   '/src/assets/logo.jpg'
                                      //   '/src/assets/logo.svg' (best for logos)

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white fixed w-full top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo – now using your local file */}
          <Link to="/" className="flex-shrink-0">
            <img
              src={logo}
              alt="Inara Crest Consultants Logo"
              className="h-10 w-auto object-contain"  // h-10 = 40px height; adjust if needed (e.g. h-12)
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-blue-200 transition-colors">
              Home
            </Link>

            <Link to="/about" className="hover:text-blue-200 transition-colors">
              About
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="flex items-center hover:text-blue-200 transition-colors focus:outline-none">
                Services
                <svg
                  className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top-left">
                <Link
                  to="/services/training"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                >
                  Training & Consulting
                </Link>
                <Link
                  to="/services/auditing"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                >
                  Auditing Services
                </Link>
                <Link
                  to="/services/outsourcing"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                >
                  Outsourcing & HR Support
                </Link>
                <Link
                  to="/services/survey"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                >
                  Survey & Research
                </Link>
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button className="flex items-center hover:text-blue-200 transition-colors focus:outline-none">
                Resources
                <svg
                  className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top-left">
                <Link
                  to="/resources/profile"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                >
                  Company Profile
                </Link>
                <Link
                  to="/resources/careers"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                >
                  Careers
                </Link>
              </div>
            </div>

            <Link to="/contact" className="hover:text-blue-200 transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden focus:outline-none">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}