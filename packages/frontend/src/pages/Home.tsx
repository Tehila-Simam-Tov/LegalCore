import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import PillarSection from "../components/PillarSection";
import MissionSection from "../components/MissionSection";
import ContributionSection from "../components/ContributionSection";
import FAQSection from "../components/FAQSection";
import ContactSection from "../components/ContactSection";
import { Button } from "../tempSH/button";

const HomeContent = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');
  const [role, setRole] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null); // ← זה היה חסר

  useEffect(() => {
    const fetchRole = async () => {
      if (!userEmail) {
        setError('No email found in localStorage');
        console.error('No email found in localStorage');
        return;
      }

      try {
        const response = await fetch(`http://localhost:3001/api/users/getUserRole/${userEmail}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch role');
        }

        setRole(data.role);
      } catch (err: any) {
        setError(`Error fetching role: ${err.message}`);
        console.error(`Error fetching role: ${err.message}`);
      }
    };

    fetchRole();
  }, [userEmail]);

  const handleOnClick = () => {
    navigate("/DonorDashboard");
  };

  return (
    <>
      <HeroSection />
      <PillarSection />
      <MissionSection />
      <ContributionSection />

      {role?.toLowerCase() === 'admin' && (
        <div className="flex justify-center my-4">
          <Button onClick={handleOnClick}>Admin</Button>
        </div>
      )}
      <FAQSection />
      <ContactSection />
    </>
  );
};

export default HomeContent;
