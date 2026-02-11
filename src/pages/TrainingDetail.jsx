import { Link } from 'react-router-dom';

export default function TrainingDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">Training & Consulting Services</h1>
      
      <p className="text-lg text-gray-700 mb-8 leading-relaxed">
        We deliver quality training in ISO standards and professional skills to build strong management systems and workplace capabilities.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-6">ISO Training</h2>
          <ul className="list-disc pl-6 space-y-3 text-gray-700">
            <li>ISO 9001:2015 – Quality Management Systems (QMS)</li>
            <li>ISO 14001:2015 – Environmental Management Systems (EMS)</li>
            <li>ISO 45001 – Occupational Health and Safety Management Systems</li>
            <li>ISO 22000 – Food/Product Safety Management Systems</li>
            <li>ISO 27001 – Information Security Management Systems</li>
            <li>ISO 21001:2018 – Educational Organizations Management System</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Professional Training</h2>
          <ul className="list-disc pl-6 space-y-3 text-gray-700">
            <li>Sales & marketing</li>
            <li>Soft skills for workplaces</li>
            <li>Customer services</li>
            <li>Lean systems</li>
            <li>Kaizen principles</li>
          </ul>
        </div>
      </div>
    </div>
  );
}