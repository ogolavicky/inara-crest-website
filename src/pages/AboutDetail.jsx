import { Link } from 'react-router-dom';

export default function AboutDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">About Inara Crest Consultants</h1>

      <div className="prose max-w-none text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Who We Are</h2>
        <p className="mb-6">
          Inara Crest Consultants Ltd is a registered firm of experts and consultants based in Kenya with 100% local shareholding. Established in 2024 in Nairobi Kenya, we are currently present in Nairobi as the head office with Liaison Office in Kisumu, our team covers the entire country and our services are not limited to just Kenya.
        </p>
        <p className="mb-6">
          Our team of expert consultants are driven by their passion and desire to assist clients to establish and maintain internal mechanisms that enhance reduction of business risks, and subsequently increasing their performance through effective business management.
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Core Values</h2>
        <ul className="list-disc pl-6 space-y-3 mb-8">
          <li>Client-centric</li>
          <li>Professionalism</li>
          <li>Integrity</li>
          <li>Humility</li>
          <li>Compassion</li>
        </ul>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Mission</h2>
        <p className="mb-8">
          Guide organizations towards performance improvements and value creation by implementing best management system practices.
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Vision</h2>
        <p className="mb-8">
          Lead the way through performance improvements.
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Why Choose Us</h2>
        <ul className="list-disc pl-6 space-y-3">
          <li>We are professionals so we don’t compromise on quality service delivery</li>
          <li>We are client-centric so we assess the needs of the client and deliver to their satisfaction</li>
          <li>We have integrity so are honest and respect client’s confidentiality</li>
          <li>We are humble so we actively seek the ideas and unique contributions of our clients</li>
          <li>We are compassionate so we feel and show love in our professional life.</li>
        </ul>
      </div>
    </div>
  );
}