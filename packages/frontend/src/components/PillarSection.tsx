import { useEffect, useState } from "react";
import PillarCard from "../pages/PillarCard";

const ThreePillars = () => {
    interface Pillar {
        title: string;
        description: string;
        items: string[];
        icon: string;
        link: string;
    }

    const [pillars, setPillars] = useState<Pillar[]>([]);
    useEffect(() => {
        const fetchPillars = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/pillars');
                const data = await response.json();
                setPillars(data.data);
                console.log('Fetched images:', data.data);
            } catch (error) {
                console.error('Error fetching images:', error);
            }
        };
        fetchPillars();
    }, []);


    return (
        <section className="py-6 xs:py-8 sm:py-10 md:py-12 px-1 xs:px-2 sm:px-3 md:px-4 overflow-x-hidden scroll-snap-align-start bg-gradient-to-b from-background via-background/90 to-primary/10 rounded-xl shadow-md" style={{scrollPaddingTop:'5rem'}}>
            <div className="container mx-auto max-w-full px-0 xs:px-1 sm:px-2">
                <div className="text-center mb-6 sm:mb-10">
                    <h2 className="text-balance font-bold mb-2 sm:mb-4 text-lg xs:text-xl sm:text-2xl md:text-3xl" style={{fontSize:'clamp(1.1rem,3vw,1.7rem)', wordBreak:'break-word'}}>
                        Our Three Pillars of <span className="text-primary">Innovation</span>
                        <style>{`
                          @media (max-width: 400px) {
                            .pillarsection-h2 {
                              font-size: 1rem !important;
                              word-break: break-word !important;
                              overflow-wrap: anywhere !important;
                              max-width: 100% !important;
                            }
                          }
                        `}</style>
                    </h2>
                    <p className="text-balance text-muted-foreground max-w-xs xs:max-w-md sm:max-w-2xl mx-auto text-sm xs:text-base sm:text-lg" style={{fontSize:'clamp(0.8rem,2vw,1.1rem)', wordBreak:'break-word'}}>
                        We accelerate justice-focused technology by connecting startups, funders, and institutions with paths to real-world adoption.
                    </p>
                </div>
                {/* Responsive grid: 1 column on mobile, 3 columns on md+ (desktop) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-0 rounded-2xl py-8 px-2">
                    {pillars.map((p, index) => (
                        <div className="min-w-0 flex flex-col h-full">
                            <PillarCard
                                key={index}
                                title={p.title}
                                description={p.description}
                                items={p.items}
                                icon={p.icon}
                                link={p.link}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ThreePillars;