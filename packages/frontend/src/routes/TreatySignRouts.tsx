import { Route, Routes } from "react-router-dom";
import SignTreatyOrganization from "../pages/treaty/SignTreatyOrganization";
import MissionSection from "../components/MissionSection";
import SignTreatyIndividual from "../pages/treaty/SignTreatyIndividual";
import ComingSoon from "../components/ComingSoon";
import ATJTreaty from "../pages/ATJTreaty";
export default function AppRoutes() {
  return ( 
    <>
    <Routes>
        {/* <Route path="/coming-soon" element={<ComingSoon/>} />
         <Route path="/sign-treaty/organization"  element={<SignTreatyOrganization/>} />
         <Route path="/sign-treaty/individual"  element={<SignTreatyIndividual/>} /> */}
          <Route path="/atj-treaty" element={<ATJTreaty/>} />
          {/* Add other routes as needed */}

    </Routes>

<!--       <Routes>
        <Route path="/sign-treaty/organization" element={<SignTreatyOrganization />} />
        <Route path="/sign-treaty/individual" element={<SignTreatyIndividual />} />
      </Routes> -->
    </>
  );
}