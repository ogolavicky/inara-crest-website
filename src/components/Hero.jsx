// src/components/Hero.jsx   (or wherever your Hero component lives)

import heroImage from '../assets/hero.jpg';   // Correct import – adjust '../' if your folder structure is different

export default function Hero() {
  return (
    <section 
      className="relative bg-cover bg-center bg-no-repeat py-32 md:py-48 lg:py-64 text-center text-white overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Semi-transparent dark overlay to improve text contrast */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Main content – positioned above the overlay */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight drop-shadow-lg">
          Empowering Organizations<br className="hidden sm:inline" /> Through Excellence
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-gray-100 max-w-4xl mx-auto mb-10 drop-shadow-md">
          Inara Crest Consultants Limited — Your trusted partner in management systems training, auditing, 
          outsourcing, survey, and research services across Kenya.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5 sm:gap-6">
          <a
            href="#contact"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-10 py-5 rounded-lg text-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Get in Touch Today
          </a>

          <a
            href="#services"
            className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-bold px-10 py-5 rounded-lg text-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
}