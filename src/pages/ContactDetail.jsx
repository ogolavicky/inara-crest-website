import { Link } from 'react-router-dom';

export default function ContactDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back to Home</Link>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">Contact Us</h1>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
          <form className="space-y-6">
            <input type="text" placeholder="Your Name" className="w-full p-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="email" placeholder="Your Email" className="w-full p-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="tel" placeholder="Your Phone" className="w-full p-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <textarea placeholder="Your Message" rows={6} className="w-full p-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
            <button type="submit" className="bg-blue-600 text-white px-10 py-4 rounded font-medium w-full hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Details</h2>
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