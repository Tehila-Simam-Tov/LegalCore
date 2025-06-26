import React from 'react';
import map from './map.png';
import reactTooltip from 'react-tooltip';

type Hotspot = {
  id_state: string;
  top: string;     // אחוזים או פיקסלים
  left: string;
  tooltip: string;
};
const hotspots: Hotspot[] = [
  { id_state: "UnitedStates", top: "35%", left: "8%", tooltip: "UnitedStates • DoNotPay • Justi Guide • SixFifty • Courtroom5" },
  { id_state: "UnitedKingdom", top: "28%", left: "54%", tooltip: "UnitedKingdom • AdviceNow • Monaco Solicitors Grapple • Separate Space" },
  { id_state: "Israel", top: "42%", left: "82%", tooltip: "Israel • LateTod • Just Law Israel • Flights Refund" },
  { id_state: "CzechRepublic", top: "30.5%", left: "64%", tooltip: "CzechRepublic • Agi Lawyer" },
  { id_state: "Singapore", top: "53%", left: "103.5%", tooltip: "Singapore • Video Space" },
  { id_state: "Australia", top: "70%", left: "93%", tooltip: "Australia • Amica • Justice Connect Pro Bono Portal • Josef Legal" },
  { id_state: "Kenya", top: "61%", left: "84%", tooltip: "Kenya • eWakili" },
  { id_state: "India", top: "49%", left: "102%", tooltip: "India • Presolv360" },
  { id_state: "France", top: "33.5%", left: "60%", tooltip: "France • Demander Justice • Testamento" },
  { id_state: "Spain", top: "37.5%", left: "54%", tooltip: "Spain • Notario.org • Reclamador • Derecho.com" },
  { id_state: "Bosnia&Herzegovina", top: "36%", left: "69%", tooltip: "Bosnia&Herzegovina • Amiro" },
  { id_state: "Canada", top: "26%", left: "13%", tooltip: "Canada • Willful • DivorcePath • CanLII • Clicklaw BC" },
  // { id_state: "Utah", top: "31.5%", left: "1.5%", tooltip: "" },
  // { id_state: "Missouri", top: "35%", left: "5%", tooltip: "" },
  // { id_state: "Botswana", top: "73%", left: "72%", tooltip: "" },
  // { id_state: "Netherlands", top: "26%", left: "59%", tooltip: "" },
];
const WorldMapDisplay: React.FC = () => {
  return (
    // <div className="relative w-full aspect-[3/2] md:aspect-[16/9] max-w-6xl mx-auto bg-gradient-to-br from-background to-muted rounded-lg overflow-hidden mb-8">
    //   <img
    //     src={map}
    //     alt="World Globe showing JusticeTech countries"
    //     className="absolute inset-0 m-auto max-w-full max-h-full object-contain"
    //   />
    <div className="relative inline-block w-full max-w-2xl">
      <img
        src="/map.png"
        alt="World Map"
        className="block w-full max-w-4xl h-auto object-contain"
        style={{ transform: "scaleX(1.2) scaleY(0.8)" }}
      />
      {hotspots.map((spot) => (
        <div
          key={spot.id_state}
          className="absolute group"
          style={{ top: spot.top, left: spot.left }}
        >
          {/* עיגול שקוף שניתן ל-hover */}
          <div
            className="rounded-full bg-yellow-400 transition-all duration-200"
            style={{
              width: "0.3cm",
              height: "0.3cm",
              boxShadow: "0 0 0 rgba(255, 221, 51, 0.7)",
              cursor: "pointer"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = "0 0 12px 6px #ffe066";
              e.currentTarget.style.transform = "scale(1.4)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = "0 0 0 rgba(255, 221, 51, 0.7)";
              e.currentTarget.style.transform = "scale(1)";
            }}
          />          {/* הטולטיפ */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 group-hover:block bg-gray-800 text-white text-sm px-2 py-1 rounded shadow hidden">
            {spot.tooltip}
          </div>
        </div>
      ))}
    </div>
  );
};

export default WorldMapDisplay;