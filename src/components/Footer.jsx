export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-lg mb-4">Inara Crest Consultants Limited</p>
        <p className="mb-2">Darosa Plaza First Floor, Karen Road, Nairobi, Kenya</p>
        <p className="mb-2">P.O Box 103876 – 00101, Nairobi Kenya</p>
        <p className="mb-4">
          Email: info@inaracrestconsultancy.co.ke | Web: www.inaracrestconsultancy.co.ke
        </p>
        <p className="text-sm">© {new Date().getFullYear()} Inara Crest Consultants. All rights reserved.</p>
      </div>
    </footer>
  );
}