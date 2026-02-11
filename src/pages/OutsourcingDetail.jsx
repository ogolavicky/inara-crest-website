import { Link } from 'react-router-dom';

export default function OutsourcingDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">Outsourcing & HR Support</h1>
      
      <p className="text-lg text-gray-700 mb-8 leading-relaxed">
        Professional support across the full HR lifecycle – tailored to your organization's needs.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-gray-700">
        <li>Sourcing and scrutiny of candidates</li>
        <li>Deployment and onboarding</li>
        <li>Personnel management and performance support</li>
        <li>Customized solutions for seamless HR operations</li>
      </ul>
    </div>
  );
}