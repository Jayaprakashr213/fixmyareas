import { motion } from "framer-motion";
import { FaCamera, FaMapMarkedAlt, FaLandmark, FaCheckCircle } from "react-icons/fa";

const steps = [
  {
    id: "01",
    title: "Capture the Issue",
    description: "Take a photo or video of the public issue using FixMyArea.",
    icon: <FaCamera />,
  },
  {
    id: "02",
    title: "Auto Detect Location",
    description: "GPS automatically detects the exact location and zone.",
    icon: <FaMapMarkedAlt />,
  },
  {
    id: "03",
    title: "Auto-Tag Authority",
    description: "The correct government department is tagged instantly.",
    icon: <FaLandmark />,
  },
  {
    id: "04",
    title: "Issue Solved",
    description: "Authorities resolve the issue and upload proof transparently.",
    icon: <FaCheckCircle />,
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
       className="scroll-mt-28 py-28 bg-gradient-to-b from-white to-orange-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900"
        >
          How <span className="text-green-600">It</span> Works
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-6 max-w-3xl mx-auto text-center text-gray-600 text-lg"
        >
          A simple, transparent process that turns citizen reports into real civic action.
        </motion.p>

        {/* Steps */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-10">
          {steps.map((step, index) => (
           <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition"
          >
            <span className="absolute top-4 right-4 text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-medium">
              Coming Soon
            </span>

            {/* Step Number */}
            <div className="absolute -top-5 left-6 bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
              {step.id}
            </div>

            {/* Icon */}
            <div className="text-green-600 text-4xl mb-6">
              {step.icon}
            </div>

            <h3 className="text-xl font-semibold text-gray-900">
              {step.title}
            </h3>

            <p className="mt-4 text-gray-600 text-sm leading-relaxed">
              {step.description}
            </p>
          </motion.div>

                    ))}
                  </div>

                </div>
              </section>
            );
          };

          export default HowItWorks;
