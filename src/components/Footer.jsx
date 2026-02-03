import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              {/* FixMyArea */}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              A citizen-first civic platform to report public issues,
              track resolutions, and build transparent communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Manifesto</li>
              <li className="hover:text-white cursor-pointer">How It Works</li>
              <li className="hover:text-white cursor-pointer">Issues Resolved</li>
            </ul>
          </div>

          {/* Resources */}
          {/* <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">FAQs</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms of Use</li>
              <li className="hover:text-white cursor-pointer">Support</li>
            </ul>
          </div> */}

          {/* Contact */}
          {/* Contact */}
<div>
  <h4 className="text-lg font-semibold text-white mb-4">
    Contact
  </h4>

  <div className="text-sm text-gray-400 space-y-3">
    <p>📍 Serving local communities</p>
    <p>📧 support@fixmyarea.in</p>
    <p>☎️ +91 9XXXXXXXXX</p>

    {/* Instagram */}
    <a
      href="https://www.instagram.com/fixmyarea" // 🔁 replace with real handle
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-gray-400 hover:text-pink-500 transition"
    >
      <FaInstagram className="text-xl" />
      <span>@fixmyarea</span>
    </a>
  </div>
</div>

        </div>

        {/* Divider */}
        {/* <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} FixMyArea. All rights reserved.
          </p>
          <p className="mt-3 md:mt-0">
            Built for transparency • Accountability • Trust
          </p>
        </div> */}

      </div>
    </footer>
  );
};

export default Footer;
