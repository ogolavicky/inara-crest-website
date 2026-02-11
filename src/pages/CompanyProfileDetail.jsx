import { Link } from 'react-router-dom';

export default function CompanyProfileDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">Company Profile</h1>

      <div className="prose max-w-none text-gray-700 leading-relaxed">
        <p className="mb-6">
          Inara Crest Consultants Limited (ICC) is a registered firm of experts and consultants based in Kenya with 100% local shareholding. Established in 2024 in Nairobi Kenya, we are currently present in Nairobi as the head office with Liaison Office in Kisumu, our team covers the entire country and our services are not limited to just Kenya.
        </p>

        <p className="mb-6">
          Our team of expert consultants are driven by their passion and desire to assist clients to establish and maintain internal mechanisms that enhance reduction of business risks, and subsequently increasing their performance through effective business management.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">Our Operations</h2>
        <p className="mb-6">
          Our operations locally especially with regards to the establishment, development, implementation and maintenance of management systems include:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Training</li>
          <li>Second Party Auditing</li>
          <li>Outsourcing</li>
          <li>Survey and research</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">Contact Information</h2>
        <div className="bg-gray-50 p-8 rounded-xl">
          <p className="mb-4"><strong>Address:</strong> Darosa Plaza First Floor, Karen Road, Nairobi, Kenya</p>
          <p className="mb-4"><strong>P.O Box:</strong> 103876 – 00101, Nairobi Kenya</p>
          <p className="mb-4"><strong>Email:</strong> info@inaracrestconsultancy.co.ke</p>
          <p className="mb-4"><strong>Phone:</strong> +254 798 856 450 | +254 712 582 218</p>
          <p className="mb-4"><strong>Website:</strong> www.inaracrestconsultancy.co.ke</p>
        </div>
      </div>
    </div>
  );
}