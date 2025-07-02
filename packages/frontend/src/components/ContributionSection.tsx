// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { toast } from "sonner";
// // import { apiService } from '../services/ContributioApi';

// import { supabase } from "../tempSH/integrations/supabase/client";
// import { Button } from "../tempSH/button";
// import ContributionCard from "../pages/Contribution";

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
//   }
//     , []);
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

//         <div className="grid md:grid-cols-3 gap-8 mb-12">
//           {items.map((item, idx) => (
//             <ContributionCard key={idx} {...item} />
//           ))}
//         </div>

//         {/* Donation Card */}
//         <div id="donation-form" className="max-w-2xl mx-auto bg-card border border-border rounded-3xl p-8">
//           <div className="text-center mb-8">
//             <div className="flex items-center justify-center mb-4">
//               <svg className="w-6 h-6 text-primary mr-2" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
//               </svg>
//               <h3 className="text-2xl font-bold">Make a Direct Impact</h3>
//             </div>
//             <p className="text-muted-foreground">
//               Your support helps us accelerate justice technology solutions worldwide
//             </p>
//           </div>

//           <div className="grid grid-cols-3 gap-4 mb-6">
//             <Button variant={amount === '50' ? 'default' : 'outline'} onClick={() => handlePresetClick('50')} className="border-primary text-primary data-[variant=default]:bg-primary data-[variant=default]:text-white hover:bg-primary hover:text-white py-3">
//               €50
//             </Button>
//             <Button variant={amount === '100' ? 'default' : 'outline'} onClick={() => handlePresetClick('100')} className="border-primary text-primary data-[variant=default]:bg-primary data-[variant=default]:text-white hover:bg-primary hover:text-white py-3">
//               €100
//             </Button>
//             <Button variant={amount === '250' ? 'default' : 'outline'} onClick={() => handlePresetClick('250')} className="border-primary text-primary data-[variant=default]:bg-primary data-[variant=default]:text-white hover:bg-primary hover:text-white py-3">
//               €250
//             </Button>
//           </div>

//           <div className="mb-6">
//             <input
//               type="number"
//               placeholder="Custom amount (€)"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
//             />
//           </div>

//           <Button onClick={handleDonate} disabled={isLoading} className="bg-primary hover:bg-primary/90 text-white w-full py-3 rounded-lg text-lg">
//             {isLoading ? 'Processing...' : 'Donate Now'}
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContributionSection;
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { supabase } from "../tempSH/integrations/supabase/client";
import { Button } from "../tempSH/button";
import ContributionCard from "../components/ContributionCard";

type ContributionItem = {
  title: string;
  description: string;
  icon: string;
  link: string;
  buttonText: string;
};

const ContributionSection = () => {
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [items, setItems] = useState<ContributionItem[]>([]);

  const handleDonate = async () => {
    setIsLoading(true);
    const numericAmount = parseFloat(amount);
    if (!amount || isNaN(numericAmount) || numericAmount <= 0) {
      toast.error("Please select or enter a valid amount.");
      setIsLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke('create-donation-checkout', {
        body: { amount: numericAmount },
      });

      if (error) {
        throw new Error(`Function error: ${error.message}`);
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("Could not retrieve checkout URL.");
      }
    } catch (error) {
      console.error("Donation error:", error);
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
      toast.error(`Donation failed: ${errorMessage}`);
      setIsLoading(false);
    }
  };

  const handlePresetClick = (presetAmount: string) => {
    setAmount(presetAmount);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/contribution");
        const data = await res.json();
        setItems(data.data);
      } catch (err) {
        console.error("API error:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join Our <span className="text-primary">Mission</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            There are many ways to contribute to our vision of democratizing access to justice. Every contribution makes a difference.
          </p>
        </div>

        <div className="space-y-12">
          {/* שני הכרטיסים הראשונים בשורה אחת */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.slice(0, 2).map((item, idx) => (
              <ContributionCard key={idx} {...item} />
            ))}
          </div>

          {/* שאר הכרטיסים למטה - שלושה בשורה */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {items.slice(2).map((item, idx) => (
              <ContributionCard key={idx + 2} {...item} />
            ))}
          </div>
        </div>


        <div id="donation-form" className="max-w-2xl mx-auto bg-card border border-border rounded-3xl p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <h3 className="text-2xl font-bold">Make a Direct Impact</h3>
            </div>
            <p className="text-muted-foreground">
              Your support helps us accelerate justice technology solutions worldwide
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            {["50", "100", "250"].map((value) => (
              <Button
                key={value}
                variant={amount === value ? 'default' : 'outline'}
                onClick={() => handlePresetClick(value)}
                className="border-primary text-primary data-[variant=default]:bg-primary data-[variant=default]:text-white hover:bg-primary hover:text-white py-3"
              >
                €{value}
              </Button>
            ))}
          </div>

          <div className="mb-6">
            <input
              type="number"
              placeholder="Custom amount (€)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
            />
          </div>

          <Button
            onClick={handleDonate}
            disabled={isLoading}
            className="bg-primary hover:bg-primary/90 text-white w-full py-3 rounded-lg text-lg"
          >
            {isLoading ? 'Processing...' : 'Donate Now'}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContributionSection;