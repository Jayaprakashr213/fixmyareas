import { FaEnvelope, FaPhoneAlt, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section
  id="contact"
  className="scroll-mt-28 py-16 md:py-28 bg-gradient-to-b from-white to-orange-100"
>

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Get in <span className="text-green-600">Touch</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We're here to listen, support, and help resolve civic issues.
            Reach out to us anytime.
          </p>
        </div>

        {/* Contact Cards */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-20 place-items-center">

          {/* Email */}
          {/* <a
            href="mailto:support@fixmyarea.in"
            className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition hover:-translate-y-1"
          >
            <FaEnvelope className="text-4xl text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">Email Us</h3>
            <p className="text-sm text-gray-600 mt-2">
              support@fixmyarea.in
            </p>
          </a> */}

          {/* Phone */}
          <a
            href="tel:+919XXXXXXXXX"
            className="w-64 bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition hover:-translate-y-1"
          >
            <FaPhoneAlt className="text-4xl text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">Call Us</h3>
            <p className="text-sm text-gray-600 mt-2">
              +91 9XXXXXXXXX
            </p>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/fixmyarea"
            target="_blank"
            rel="noopener noreferrer"
            className="w-64 bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition hover:-translate-y-1"

          >
            <FaInstagram className="text-4xl text-pink-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">Instagram</h3>
            <p className="text-sm text-gray-600 mt-2">
              @fixmyarea
            </p>
          </a>

          {/* Location */}
          {/* <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition hover:-translate-y-1">
            <FaMapMarkerAlt className="text-4xl text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">Location</h3>
            <p className="text-sm text-gray-600 mt-2">
              Serving Local Communities
            </p>
          </div> */}

        </div>

        {/* Optional Contact Form */}
        {/* <div className="bg-white rounded-3xl shadow-lg p-10 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Send us a Message
          </h2>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>

            <button
              type="button"
              className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
            >
              Send Message (Coming Soon)
            </button>
          </form>
        </div> */}

      </div>
    </section>
  );
};

export default Contact;
