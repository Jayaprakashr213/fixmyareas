import { motion } from "framer-motion";
import {
  FaBalanceScale,
  FaBolt,
  FaUsers,
  FaEye,
} from "react-icons/fa";

const manifestoPoints = [
  {
    title: "Transparency",
    description:
      "Every reported issue is visible to the public with clear status updates and resolution proof.",
    icon: <FaEye />,
  },
  {
    title: "Accountability",
    description:
      "Issues are automatically routed to the responsible authority to ensure ownership and action.",
    icon: <FaBalanceScale />,
  },
  {
    title: "Fast Resolution",
    description:
      "Technology-driven workflows help reduce delays and speed up issue resolution.",
    icon: <FaBolt />,
  },
  {
    title: "Citizen First",
    description:
      "Empowering citizens to raise their voice and actively participate in improving their area.",
    icon: <FaUsers />,
  },
];

const Manifesto = () => {
  return (
    <section id="manifesto"  className="scroll-mt-28 py-28 bg-gradient-to-b from-white to-orange-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900"
        >
          Our <span className="text-yellow-600">Manifesto</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-6 max-w-3xl mx-auto text-center text-gray-600 text-lg"
        >
          FixMyArea is built on strong civic values that ensure trust,
          transparency, and real impact at the ground level.
        </motion.p>

        {/* Manifesto Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {manifestoPoints.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition"
            >
              {/* Icon */}
              <div className="text-green-600 text-4xl mb-6">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Manifesto;
