import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import PillarSection from "../components/PillarSection";
import MissionSection from "../components/MissionSection";
import ContributionSection from "../components/ContributionSection";
import FAQSection from "../components/FAQSection";
import SectionDivider from "../components/SectionDivider";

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
      <SectionDivider question="What are the foundational pillars of justice transformation?" />
      <PillarSection />
      <SectionDivider question="How can you be part of this global movement?" />
      <MissionSection />
      <SectionDivider question="What different ways can you contribute to the cause?" />
      <ContributionSection />
      <SectionDivider question="What questions do people commonly ask about JustLaw?" />
      {role?.toLowerCase() === 'admin' && (
        <div className="flex justify-center my-4">
          <Button onClick={handleOnClick}>Donor Dashboard</Button>
        </div>
      )}
      <FAQSection />
      <SectionDivider question="Ready to connect and take the next step?" />
      <ContactSection />
    </>
  );
};

export default HomeContent;