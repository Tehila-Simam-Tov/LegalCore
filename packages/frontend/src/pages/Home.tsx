
import About from "../components/AboutComponent";
import ContactSection from "../components/ContactSection";
import ContributionSection from "../components/ContributionSection";
import FAQSection from "../components/FAQSection";
import HeroSection from "../components/HeroSection";
import MissionSection from "../components/MissionSection";
import PillarSection from "../components/PillarSection";

const Home=()=>{
    return (
      <>
      <HeroSection/>
      <PillarSection/>
      <MissionSection/>
      <ContributionSection/>
      {/* <About/> */}
      <FAQSection/>
      <ContactSection/>

      
      </>

    );
}

export default Home;  