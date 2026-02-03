
import bjpLogo from "../assets/images/bjpicon.png";
import { useEffect, useState } from "react";
import mixpanel from "../mixpanel";


const TrustBar = () => {
  const yesVotes = 128;
  const noVotes = 12;
  const total = yesVotes + noVotes;
  const handleYes = () => {
    mixpanel.track("Trust Poll Vote", {
      vote: "YES",
    });
  };

  const handleNo = () => {
    mixpanel.track("Trust Poll Vote", {
      vote: "NO",
    });
  };

  const yesPercent = Math.round((yesVotes / total) * 100);
  const noPercent = 100 - yesPercent;

  const [yesHeight, setYesHeight] = useState(0);
  const [noHeight, setNoHeight] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setYesHeight(yesPercent);
      setNoHeight(noPercent);
    }, 300);
  }, []);

  return (
   <section
  id="trust-poll"
  className="scroll-mt-28 py-20 bg-gradient-to-b from-white to-orange-100 text-center"
>

  <h2 className="text-3xl font-bold mb-2">
    Are You <span className="text-green-600">With Us</span>?
  </h2>

  <p className="text-gray-600 mb-12">
    Public trust based on citizen responses
  </p>

  <div className="flex justify-center gap-16 flex-wrap">
    {/* YES */}
    <div className="flex flex-col items-center">
      <div className="w-28 h-28 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-4xl font-bold shadow">
        ✖
      </div>
      </div>
    <div className="flex flex-col items-center">
      {/* <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-4xl font-bold shadow"> */}
        <img src={bjpLogo} alt="BJP Logo" className="w-28 h-28 object-contain" />
      {/* </div> */}
      {/* <div className="mt-4 text-2xl font-bold text-green-600">91%</div>
      <p className="text-gray-600">Trust</p>
      <p className="text-sm text-gray-500">128 votes</p> */}
    </div>

    {/* NO */}
    
      {/* <div className="mt-4 text-2xl font-bold text-red-500">9%</div>
      <p className="text-gray-600">Concern</p>
      <p className="text-sm text-gray-500">12 votes</p> */}
    
  </div>

  {/* Vote Buttons */}
  <div className="flex justify-center gap-16 mt-12">
      <button
          onClick={handleNo}
          className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          ✖ No
        </button>

        <button
          onClick={handleYes}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          ✔ Yes
        </button>
   
  </div>
</section>

  );
};

export default TrustBar;
