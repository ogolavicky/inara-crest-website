import { Link } from 'react-router-dom';

export default function AuditingDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">FSC Services</h1>
      
      <p className="text-lg text-gray-700 mb-8 leading-relaxed">
        Our FSC services provide practical, in-depth learning to help organizations and professionals understand and apply the FSC framework. We support stakeholders across the entire value chain, from forest managers and manufacturers to traders, retailers, and sustainability professionals.

Through structured training and tailored consultancy, we help you navigate FSC requirements with confidence, strengthen compliance, and enhance sustainability performance.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-gray-700">
        <li>The FSC System & Governance Structure</li>
        <li>FSC Principles & Criteria</li>
        <li>Chain of Custody (CoC)</li>
        <li>FSC Controlled Wood Requirements</li>
        <li>FSC Trademark Rules & Labeling</li>
        <li>Certification Processes & Compliance Best Practices</li>
      </ul>
    </div>
  );
}