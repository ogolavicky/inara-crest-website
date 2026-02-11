import { Link } from 'react-router-dom';

export default function AuditingDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">Auditing Services</h1>
      
      <p className="text-lg text-gray-700 mb-8 leading-relaxed">
        Comprehensive audits to verify compliance, identify gaps, and drive continual improvement across management systems.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-gray-700">
        <li>All types of management systems audits</li>
        <li>Quality management system audits</li>
        <li>Environmental management systems audits (EMAS & EIA)</li>
        <li>Food/product safety audits</li>
        <li>Occupational health & safety audits</li>
        <li>Fire safety compliance audits</li>
      </ul>
    </div>
  );
}