export default function Resources() {
  return (
    <section id="resources" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Resources</h2>

        {/* Stats Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
          <div className="bg-white p-10 rounded-xl shadow-lg">
            <h3 className="text-6xl font-extrabold text-blue-600">25+</h3>
            <p className="mt-4 text-xl font-medium text-gray-700">Happy Clients</p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow-lg">
            <h3 className="text-6xl font-extrabold text-blue-600">25+</h3>
            <p className="mt-4 text-xl font-medium text-gray-700">Completed Projects</p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow-lg">
            <h3 className="text-6xl font-extrabold text-blue-600">25+</h3>
            <p className="mt-4 text-xl font-medium text-gray-700">Human Resource Experts</p>
          </div>
        </div>

        {/* Company Profile + Careers */}
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold text-blue-600 mb-6">Company Profile</h3>
            <p className="mb-4">
              Inara Crest Consultants Limited (ICC) is a registered firm of experts and consultants based in Kenya with 100% local shareholding. Established in 2024 in Nairobi, Kenya.
            </p>
            <p className="mb-4">
              <strong>Location:</strong> Darosa Plaza First Floor, Karen Road, Nairobi<br />
              <strong>P.O Box:</strong> 103876 – 00101, Nairobi Kenya<br />
              <strong>Email:</strong> info@inaracrestconsultancy.co.ke<br />
              <strong>Phone:</strong> +254 798 856 450 | +254 712 582 218
            </p>
            <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
              Download Full Profile (PDF)
            </button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold text-blue-600 mb-6">Careers</h3>
            <p className="mb-6">
              Join our growing team in Nairobi and Kisumu. We are always looking for passionate professionals in consulting, training, auditing, and research.
            </p>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold">Senior Consultant</h4>
                <p className="text-sm">5+ years experience in management systems or business strategy</p>
              </div>
              <div>
                <h4 className="font-semibold">Training Specialist</h4>
                <p className="text-sm">Expertise in ISO standards and professional development programs</p>
              </div>
            </div>
            <p className="mt-6">
              Send your CV to: <a href="mailto:careers@inaracrestconsultancy.co.ke" className="text-blue-600 hover:underline">careers@inaracrestconsultancy.co.ke</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}