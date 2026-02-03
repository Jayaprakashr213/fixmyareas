// import { useEffect, useState } from "react";

// const metrics = [
//   {
//     label: "Issues Reported",
//     value: 1248,
//     icon: "🛠",
//     color: "text-orange-500",
//   },
//   {
//     label: "Issues Resolved",
//     value: 1036,
//     icon: "✅",
//     color: "text-green-600",
//   },
//   {
//     label: "Areas Covered",
//     value: 42,
//     icon: "🏙",
//     color: "text-blue-600",
//   },
//   {
//     label: "Active Citizens",
//     value: 876,
//     icon: "👥",
//     color: "text-purple-600",
//   },
//   {
//     label: "Avg Resolution (hrs)",
//     value: 36,
//     icon: "⏱",
//     color: "text-teal-600",
//   },
// ];

// const ImpactMetrics = () => {
//   const [counts, setCounts] = useState(metrics.map(() => 0));

//   useEffect(() => {
//     const intervals = metrics.map((metric, index) => {
//       return setInterval(() => {
//         setCounts((prev) => {
//           const updated = [...prev];
//           if (updated[index] < metric.value) {
//             updated[index] += Math.ceil(metric.value / 40);
//           }
//           return updated;
//         });
//       }, 40);
//     });

//     return () => intervals.forEach(clearInterval);
//   }, []);

//   return (
//     <section className="py-20 bg-gradient-to-b from-white to-orange-100">
//       <div className="max-w-6xl mx-auto px-6">
//         {/* Heading */}
//         <div className="text-center mb-14">
//           <h2 className="text-3xl md:text-4xl font-bold">
//             Real <span className="text-yellow-600">Impact</span> in Numbers
//           </h2>
//           <p className="mt-3 text-gray-600">
//             Transparent metrics that show real civic change on the ground.
//           </p>
//         </div>

//         {/* Metrics Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
//           {metrics.map((metric, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
//             >
//               <div className={`text-4xl mb-3 ${metric.color}`}>
//                 {metric.icon}
//               </div>

//               <div className="text-3xl font-bold text-gray-800">
//                 {counts[index] > metric.value
//                   ? metric.value
//                   : counts[index]}
//                 {metric.label.includes("hrs") ? "" : "+"}
//               </div>

//               <p className="mt-2 text-sm text-gray-500">
//                 {metric.label}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ImpactMetrics;
