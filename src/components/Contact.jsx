// src/components/Contact.jsx (or wherever it's located)
import contactImg from '/src/assets/contacts.jpg';  // Adjust extension if .jpeg / .png — e.g. contacts.jpeg

export default function Contact() {
  return (
    <section 
      id="contact" 
      className="relative py-24 md:py-32 bg-cover bg-center bg-no-repeat text-white overflow-hidden"
      style={{
        backgroundImage: `url(${contactImg})`,
      }}
    >
      {/* Dark overlay for text/form readability */}
      <div className="absolute inset-0 bg-black/65"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 drop-shadow-lg">
          Get in Touch
        </h2>

        <form className="space-y-6 max-w-2xl mx-auto bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 shadow-2xl">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Your Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              className="w-full p-4 border border-gray-300 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Your Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              className="w-full p-4 border border-gray-300 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              required
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-2">
              Your Phone (optional)
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+254 7XX XXX XXX"
              className="w-full p-4 border border-gray-300 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              rows={6}
              placeholder="How can Inara Crest Consultants assist you today? (e.g., ISO training, auditing, HR support, research needs)"
              className="w-full p-4 border border-gray-300 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-y"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300"
          >
            Send Message
          </button>
        </form>

        <div className="text-center mt-12 text-gray-200 space-y-3">
          <p className="text-lg">
            Email: <a href="mailto:info@inaracrestconsultancy.co.ke" className="underline hover:text-blue-300 transition">info@inaracrestconsultancy.co.ke</a>
          </p>
          <p className="text-lg">
            Phone: 
            <a href="tel:+254798856450" className="hover:text-blue-300 transition"> +254 798 856 450</a> | 
            <a href="tel:+254712582218" className="hover:text-blue-300 transition"> +254 712 582 218</a>
          </p>
          <p className="text-sm opacity-90">
            Based in Nairobi, Kenya • We typically respond within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}