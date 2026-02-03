

import { motion } from "framer-motion";
import heroImage from "../../assets/images/banner.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-to-b from-gray-50 via-white to-green-50 pt-24">
  <div className="absolute -top-32 -left-32 w-96 h-96 bg-green-800 rounded-full blur-3xl opacity-40"></div>
  <div className="absolute top-40 -right-32 w-96 h-96 bg-blue-800 rounded-full blur-3xl opacity-30"></div>
      <div className="max-w-7xl mx-auto px-6 w-full text-center">
        
        
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-gray-900"
        >
          Fix Issues in Your Area.
          <br />
          <span className="text-green-600">See Real Change.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-6 max-w-3xl mx-auto text-lg text-gray-600"
        >
          FixMyArea lets citizens report public issues with photo and location
          proof, auto-tags the right authority, and tracks resolution transparently.
        </motion.p>

        {/* Image Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-14 rounded-3xl overflow-hidden shadow-2xl"
        >
          <img
            src={heroImage}
            alt="Before and After Civic Repair"
            className="w-full h-auto object-cover"
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 flex justify-center gap-4 flex-wrap"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#download"
            className="px-8 py-3 rounded-xl bg-green-600 text-white font-semibold shadow-lg hover:bg-green-700"
          >
            Download App
          </motion.a>

         
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
