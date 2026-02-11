import { Link } from 'react-router-dom';

export default function SurveyDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">Survey & Research Services</h1>
      
      <p className="text-lg text-gray-700 mb-8 leading-relaxed">
        Thorough, data-driven surveys and research to support informed decision-making and organizational improvement.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-gray-700">
        <li>Customer & Employee Satisfaction Surveys</li>
        <li>Net Promoter Score (NPS)</li>
        <li>Corruption Perception Surveys</li>
        <li>Gender & Disability Mainstreaming Surveys</li>
        <li>Work Environment & Engagement Surveys</li>
      </ul>
    </div>
  );
}