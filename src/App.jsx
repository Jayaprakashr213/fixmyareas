import HeroSection from "./components/hero/HeroSection";
import PromoSlider from "./components/PromoSlider";
import Manifesto from "./components/Manifesto";
import HowItWorks from "./components/how-it-works/HowItWorks";
// import Issues from "./components/Issues";
import Metrics from "./components/Metrics";
import TrustPoll from "./components/Trustpoll";
// import ImageMetrics from "./components/Imagemetrics";
import CTASection from "./components/CTASection";
import Footer from"./components/Footer";
import Navbar from "./components/Navbar";
import OurTeam from "./components/Ourteam";
import Contact from "./components/Contactpage";
import mixpanel from "./mixpanel";
import { useEffect } from "react";
function App() {
   useEffect(() => {
    mixpanel.identify(mixpanel.get_distinct_id());

    mixpanel.track("Unique Visitor", {
      source: "Landing Page",
    });
  }, []);
  return (
    <>
     <Navbar />
      <PromoSlider />
     
      <Manifesto />
      <OurTeam />
      {/* <ImageMetrics /> */}
      <HowItWorks />
      {/* <Issues /> */}
      <TrustPoll />
      <CTASection />
      <Contact />
       <Metrics />
      <Footer />
    </>
  );
}

export default App;
