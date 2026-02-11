export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Who We Are</h2>
        
        <div className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed mb-16">
          <p className="mb-6">
            Inara Crest Consultants Ltd is a registered firm of experts and consultants based in Kenya with 100% local shareholding. Inara Crest Consultants was established in 2024 in Nairobi Kenya, we are currently present in Nairobi as the head office with Liaison Office in Kisumu, our team covers the entire country and our services are not limited to just Kenya.
          </p>
          <p className="mb-6">
            Our team of expert consultants are driven by their passion and desire to assist clients to establish and maintain internal mechanisms that enhance reduction of business risks, and subsequently increasing their performance through effective business management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-blue-600 mb-6">Core Values</h3>
            <ul className="space-y-3 text-gray-700">
              <li>• Client-centric</li>
              <li>• Professionalism</li>
              <li>• Integrity</li>
              <li>• Humility</li>
              <li>• Compassion</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-blue-600 mb-6">Mission & Vision</h3>
            <p className="mb-4"><strong>Mission:</strong> Guide organizations towards performance improvements and value creation by implementing best management system practices.</p>
            <p><strong>Vision:</strong> Lead the way through performance improvements.</p>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-blue-600 mb-6 text-center">Why Choose Us</h3>
          <ul className="max-w-3xl mx-auto space-y-4 text-lg text-gray-700">
            <li>✓ We are professionals so we don’t compromise on quality service delivery</li>
            <li>✓ We are client-centric so we assess the needs of the client and deliver to their satisfaction</li>
            <li>✓ We have integrity so are honest and respect client’s confidentiality</li>
            <li>✓ We are humble so we actively seek the ideas and unique contributions of our clients</li>
            <li>✓ We are compassionate so we feel and show love in our professional life.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}