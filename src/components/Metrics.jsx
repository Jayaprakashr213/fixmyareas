// import { useEffect, useState } from "react";
// import { doc, getDoc, updateDoc, increment } from "firebase/firestore";
// import { db } from "../components/Firebase";

// const Metrics = () => {
//   const [visitors, setVisitors] = useState(0);

//   useEffect(() => {
//     const updateVisitors = async () => {
//       const ref = doc(db, "metrics", "visitors");

//       const snap = await getDoc(ref);

//       if (snap.exists()) {
//         await updateDoc(ref, {
//           count: increment(1),
//         });

//         setVisitors(snap.data().count + 1);
//       }
//     };

//     updateVisitors();
//   }, []);

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-6xl mx-auto px-6">
//         <div className="grid grid-cols-1  gap-8 place-items-center text-center">

//           {/* Page Visitors */}
//           <div className="w-72 p-8 rounded-xl shadow-sm border">
//             <h3 className="text-4xl font-bold text-green-600">
//               {visitors.toLocaleString()}+
//             </h3>
//             <p className="text-gray-600 mt-2">Page Visitors</p>
//           </div>

          

//         </div>
//       </div>
//     </section>
//   );
// };

// export default Metrics;
      

import { useEffect, useState } from "react";
import { doc, getDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "../components/Firebase";
import mixpanel from "../mixpanel";

const Metrics = () => {
  const [visitors, setVisitors] = useState(0);

  useEffect(() => {
    const handleVisitor = async () => {
      const alreadyCounted = localStorage.getItem("uniqueVisitor");

      const ref = doc(db, "metrics", "visitors");

      const snap = await getDoc(ref);

      // Always show current count
      if (snap.exists()) {
        setVisitors(snap.data().count);
      }

      // ONLY NEW VISITOR
      if (!alreadyCounted && snap.exists()) {
        await updateDoc(ref, {
          count: increment(1),
        });

        setVisitors(prev => prev + 1);

        localStorage.setItem("uniqueVisitor", "true");

        // Mixpanel analytics
        mixpanel.track("Unique Visitor", {
          type: "first_visit",
        });
      }
    };

    handleVisitor();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 gap-8 place-items-center text-center">

          <div className="w-72 p-8 rounded-xl shadow-sm border">
            <h3 className="text-4xl font-bold text-green-600">
              {visitors.toLocaleString()}+
            </h3>
            <p className="text-gray-600 mt-2">Unique Visitors</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Metrics;

