// import { motion } from "framer-motion";
// import roadRepair from "../assets/images/road-repair.png";
// import garbage from "../assets/images/drainageclearance.jpg";
// import streetLight from "../assets/images/Streetlight.jpg";
// import waterLeak from "../assets/images/waterleakage.jpg";
// const issues = [
//   {
//     title: "Road Damage Repaired",
//     location: "Ward 12, Main Road",
//     status: "Resolved",
//     image: roadRepair, // replace with issue image
//   },
//   {
//     title: "Garbage Clearance",
//     location: "Sector 5, Market Area",
//     status: "Resolved",
//     image: garbage, // replace with issue image
//   },
//   {
//     title: "Street Light Fixed",
//     location: "Block C, Residential Area",
//     status: "Resolved",
//     image: streetLight, // replace with issue image
//   },
//   {
//     title: "Water Leakage Stopped",
//     location: "Zone 3, Pipeline Road",
//     status: "Resolved",
//     image: waterLeak, // replace with issue image
//   },
// ];

// const Issues = () => {
//   return (
//     <section id="issues"  className="scroll-mt-28 py-28 bg-gradient-to-b from-white to-orange-100">
//       <div className="max-w-7xl mx-auto px-6">

//         {/* Heading */}
//         <motion.h2
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="text-4xl md:text-5xl font-bold text-center text-gray-900"
//         >
//           Issues <span className="text-green-600">Resolved</span>
//         </motion.h2>

//         {/* Subtitle */}
//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2, duration: 0.6 }}
//           viewport={{ once: true }}
//           className="mt-6 max-w-3xl mx-auto text-center text-gray-600 text-lg"
//         >
//           Real civic issues addressed with transparency and visible outcomes.
//         </motion.p>

//         {/* Issues Grid */}
//         <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {issues.map((issue, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.15, duration: 0.6 }}
//               viewport={{ once: true }}
//               whileHover={{ y: -8 }}
//               className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
//             >
//               {/* Image */}
//               <img
//                 src={issue.image}
//                 alt={issue.title}
//                 className="h-48 w-full object-cover"
//               />

//               {/* Content */}
//               <div className="p-6">
//                 <h3 className="text-lg font-semibold text-gray-900">
//                   {issue.title}
//                 </h3>

//                 <p className="mt-2 text-sm text-gray-600">
//                   📍 {issue.location}
//                 </p>

//                 <span className="inline-block mt-4 px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
//                   {issue.status}
//                 </span>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Issues;
