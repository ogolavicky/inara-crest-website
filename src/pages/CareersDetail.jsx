import { Link } from 'react-router-dom';

export default function CareersDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">Careers at Inara Crest Consultants</h1>

      <p className="text-lg text-gray-700 mb-10 leading-relaxed">
        Join our growing team in Nairobi and Kisumu. We are always looking for passionate professionals in consulting, training, auditing, and research. We offer a dynamic environment focused on excellence, integrity, and client impact.
      </p>

      <div className="space-y-12">
        <div className="bg-white p-8 rounded-xl shadow border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Senior Consultant</h2>
          <p className="text-gray-700 mb-4">
            5+ years experience in management systems or business strategy. Responsible for leading client projects, conducting audits, and providing strategic consulting.
          </p>
          <p className="text-sm text-gray-600 mb-4">Location: Nairobi / Kisumu</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Training Specialist</h2>
          <p className="text-gray-700 mb-4">
            Expertise in ISO standards and professional development programs. Deliver high-quality training sessions and workshops to clients across Kenya.
          </p>
          <p className="text-sm text-gray-600 mb-4">Location: Nairobi / Kisumu</p>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl text-center">
          <h2 className="text-2xl font-bold mb-6">How to Apply</h2>
          <p className="text-lg text-gray-700 mb-8">
            Send your CV and cover letter to:
          </p>
          <a 
            href="mailto:careers@inaracrestconsultancy.co.ke" 
            className="inline-block bg-blue-600 text-white px-10 py-4 rounded-lg font-medium hover:bg-blue-700 transition text-lg"
          >
            careers@inaracrestconsultancy.co.ke
          </a>
        </div>
      </div>
    </div>
  );
}