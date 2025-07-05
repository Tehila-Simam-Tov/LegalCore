import { Route, Routes } from "react-router-dom";
import SignTreatyOrganization from "../pages/treaty/SignTreatyOrganization";
import MissionSection from "../components/MissionSection";
import SignTreatyIndividual from "../pages/treaty/SignTreatyIndividual";
import ComingSoon from "../components/ComingSoon";
export default function AppRoutes() {
  return (
    <>
    <Routes>
        {/* <Route path="/coming-soon" element={<ComingSoon/>} />
         <Route path="/sign-treaty/organization"  element={<SignTreatyOrganization/>} />
         <Route path="/sign-treaty/individual"  element={<SignTreatyIndividual/>} /> */}
    </Routes>

    </>
  );
}