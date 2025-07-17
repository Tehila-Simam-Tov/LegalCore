
// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { toast } from "sonner";
// import { supabase } from "../tempSH/integrations/supabase/client";
// import { Button } from "../tempSH/button";
// import ContributionCard from "../components/ContributionCard";

// type ContributionItem = {
//   title: string;
//   description: string;
//   icon: string;
//   link: string;
//   buttonText: string;
// };

// const ContributionSection = () => {
//   const [amount, setAmount] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [items, setItems] = useState<ContributionItem[]>([]);

//   const handleDonate = async () => {
//     setIsLoading(true);
//     const numericAmount = parseFloat(amount);
//     if (!amount || isNaN(numericAmount) || numericAmount <= 0) {
//       toast.error("Please select or enter a valid amount.");
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const { data, error } = await supabase.functions.invoke('create-donation-checkout', {
//         body: { amount: numericAmount },
//       });

//       if (error) {
//         throw new Error(`Function error: ${error.message}`);
//       }

//       if (data.url) {
//         window.location.href = data.url;
//       } else {
//         throw new Error("Could not retrieve checkout URL.");
//       }
//     } catch (error) {
//       console.error("Donation error:", error);
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
//       toast.error(`Donation failed: ${errorMessage}`);
//       setIsLoading(false);
//     }
//   };

//   const handlePresetClick = (presetAmount: string) => {
//     setAmount(presetAmount);
//   };

//   const handleCustomDonation = () => {
//     window.open("https://mrng.to/6nlI1B5gGx");
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch("http://localhost:3001/api/contribution");
//         const data = await res.json();
//         setItems(data.data);
//       } catch (err) {
//         console.error("API error:", err);
//       }
//     };
//     fetchData();
//   }, []);

//   return (
//     <section className="py-20 px-6">
//       <div className="container mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6">
//             Join Our <span className="text-primary">Mission</span>
//           </h2>
//           <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
//             There are many ways to contribute to our vision of democratizing access to justice. Every contribution makes a difference.
//           </p>
//         </div>


//         <div className="space-y-12">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {items.slice(0, 2).map((item, idx) => (
//               <ContributionCard key={idx} {...item} />
//             ))}
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//             {items.slice(2).map((item, idx) => (
//               <ContributionCard key={idx + 2} {...item} />
//             ))}
//           </div>
//         </div>


//         <div id="donation-form" className="max-w-2xl mx-auto bg-card border border-border rounded-3xl p-8">
//           <div className="text-center mb-8">
//             <div className="flex items-center justify-center mb-4">
//               <svg className="w-6 h-6 text-primary mr-2" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
//               </svg>
//               <h3 className="text-2xl font-bold">Fund the <span className="text-pink-500">Future</span> of Justice</h3>
//             </div>
//             <p className="text-muted-foreground">
//               Your support helps us accelerate justice technology solutions worldwide
//             </p>
//           </div>

//           <div className="grid grid-cols-3 gap-4">
//             <Button
//               variant="outline"
//               onClick={() => handlePresetClick('https://mrng.to/802pZaGd0p')}
//               className="border-primary text-primary hover:bg-primary hover:text-white py-3"
//             >
//               £2,500
//             </Button>
//             <Button
//               variant="outline"
//               onClick={() => handlePresetClick('https://mrng.to/OR2M8DRQy2')}
//               className="border-primary text-primary hover:bg-primary hover:text-white py-3"
//             >
//               £5,000
//             </Button>
//             <Button
//               variant="outline"
//               onClick={handleCustomDonation}
//               className="border-primary text-primary hover:bg-primary hover:text-white py-3"
//             >
//               Custom
//             </Button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContributionSection;


// import { useNavigate } from "react-router-dom"; // Import useNavigate

// import { Link } from "react-router-dom";

// import { useState, useEffect } from "react";
// import { toast } from "sonner";
// import { supabase } from "../tempSH/integrations/supabase/client";
// import { Button } from "../tempSH/button";
// import ContributionCard from "../components/ContributionCard";

// type ContributionItem = {
//   title: string;
//   description: string;
//   icon: string;
//   link: string;
//   buttonText: string;
// };

// const ContributionSection = () => {
//   // Removed 'amount' and 'isLoading' states as they are no longer used here for direct donation
//   const [items, setItems] = useState<ContributionItem[]>([]);
//   const navigate = useNavigate(); // Initialize useNavigate

//   // Removed handleDonate as it's no longer needed in this component

//   // Changed handlePresetClick to navigate and pass the amount as state
//   const handlePresetClick = (presetAmount: string) => {
//     // Navigate to the donation page and pass the amount as state
//     navigate('/donation-page', { state: { amount: presetAmount } });
//   };

//   // Changed handleCustomDonation to navigate without a preset amount
//   const handleCustomDonation = () => {
//     // Navigate to the donation page without a specific amount, or pass an empty string
//     navigate('/donation-page', { state: { amount: '' } });
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch("http://localhost:3001/api/contribution");
//         const data = await res.json();
//         setItems(data.data);
//       } catch (err) {
//         console.error("API error:", err);
//       }
//     };
//     fetchData();
//   }, []);

//   return (
//     <section
//       className="py-6 xs:py-8 sm:py-10 md:py-12 px-1 xs:px-2 sm:px-3 md:px-4 bg-gradient-to-b from-background via-background/90 to-primary/10 rounded-xl shadow-md overflow-x-hidden min-h-[60vh] mb-4 xs:mb-8 sm:mb-12 animate-fade-in scroll-snap-align-start"
//       tabIndex={-1}
//       style={{ scrollPaddingTop: '5rem', wordBreak: 'break-word' }}
//     >
//       <div className="container mx-auto max-w-full px-0 xs:px-1 sm:px-2">
//         <div className="text-center mb-6 sm:mb-10">
//           <h2 className="text-balance break-words font-bold mb-3 sm:mb-5 text-xl xs:text-2xl sm:text-3xl md:text-4xl" style={{ fontSize: 'clamp(1.2rem, 3vw, 2.2rem)' }}>
//             Join Our <span className="text-primary">Mission</span>
//           </h2>
//           <p className="text-balance break-words text-muted-foreground max-w-xs xs:max-w-md sm:max-w-2xl mx-auto text-sm xs:text-base sm:text-lg" style={{ fontSize: 'clamp(0.8rem, 2vw, 1.1rem)' }}>
//             There are many ways to contribute to our vision of democratizing access to justice. Every contribution makes a difference.
//           </p>
//         </div>


// <!--         <div className="space-y-12">

//         <div className="space-y-6 md:space-y-8">
//  -->
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {items.slice(0, 2).map((item, idx) => (
//               <ContributionCard key={idx} {...item} />
//             ))}
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {items.slice(2).map((item, idx) => (
//               <ContributionCard key={idx + 2} {...item} />
//             ))}
//           </div>
//         </div>


// <!--         <div id="donation-form" className="max-w-2xl mx-auto bg-card border border-border rounded-3xl p-8">
//  -->
//         <div
//           id="donation-form"
//           className="max-w-xs xs:max-w-md sm:max-w-xl mx-auto bg-card border border-border rounded-3xl p-2 xs:p-4 sm:p-6 shadow-lg mt-6 focus-visible:ring-2 focus-visible:ring-primary"
//           style={{ boxShadow: '0 4px 24px 0 rgba(0,0,0,0.08)' }}
//         >

//           <div className="text-center mb-8">
//             <div className="flex items-center justify-center mb-4">
//               <svg className="w-6 h-6 text-primary mr-2" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
//               </svg>
//               <h3 className="text-2xl font-bold">Fund the <span className="text-pink-500">Future</span> of Justice</h3>
//             </div>
//             <p className="text-muted-foreground text-balance" style={{ fontSize: 'clamp(1rem, 2vw, 1.15rem)' }}>
//               Your support helps us accelerate justice technology solutions worldwide
//             </p>
//           </div>


//           <div className="grid grid-cols-3 gap-4">
//             <Button
//               variant="outline"
//               // Changed onClick to pass the numeric amount directly
//               onClick={() => handlePresetClick('2500')}
//               className="border-primary text-primary hover:bg-primary hover:text-white py-3"
//             >
//               £2,500
//             </Button>
//             <Button
//               variant="outline"
//               // Changed onClick to pass the numeric amount directly
//               onClick={() => handlePresetClick('5000')}
//               className="border-primary text-primary hover:bg-primary hover:text-white py-3"
//             >
//               £5,000
//             </Button>
//             <Button
//               variant="outline"
//               onClick={handleCustomDonation} // Now navigates to DonationPage with empty amount
//               className="border-primary text-primary hover:bg-primary hover:text-white py-3"
//             >
//               Custom
//             </Button>
// =======
//           <div className="grid grid-cols-3 gap-4 mb-6">
//             {["50", "100", "250"].map((value) => (
//               <Button
//                 key={value}
//                 variant={amount === value ? 'default' : 'outline'}
//                 onClick={() => handlePresetClick(value)}
//                 className="border-primary text-primary data-[variant=default]:bg-primary data-[variant=default]:text-white hover:bg-primary hover:text-white py-2 xs:py-3 text-xs xs:text-sm md:text-base rounded-lg focus-visible:ring-2 focus-visible:ring-primary w-full max-w-full break-words overflow-wrap-anywhere sm:w-auto sm:max-w-xs"
//                 style={{ minWidth: '80px', aspectRatio: '3/1', wordBreak: 'break-word', overflowWrap: 'anywhere' }}
//               >
//                 €{value}
//               </Button>
//             ))}
//           </div>

//           <div className="mb-6">
//             <input
//               type="number"
//               placeholder="Custom amount (€)"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               className="w-full max-w-full px-3 py-2 xs:py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground text-xs xs:text-sm focus-visible:ring-2 focus-visible:ring-primary break-words overflow-wrap-anywhere"
//               min={1}
//               style={{ maxWidth: '100%', margin: '0 auto', display: 'block', wordBreak: 'break-word', overflowWrap: 'anywhere' }}
//             />

//           </div>

//           <Button
//             onClick={handleDonate}
//             disabled={isLoading}
//             className="bg-primary hover:bg-primary/90 text-white w-full py-2 xs:py-3 rounded-lg text-base xs:text-lg transition-all focus-visible:ring-2 focus-visible:ring-primary break-words overflow-wrap-anywhere max-w-full sm:max-w-xs"
//             style={{ minHeight: '44px', wordBreak: 'break-word', overflowWrap: 'anywhere' }}
//           >
//             {isLoading ? 'Processing...' : 'Donate Now'}
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContributionSection;

export {}