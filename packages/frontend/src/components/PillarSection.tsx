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
        <section className="py-8 xs:py-12 sm:py-16 md:py-20 px-2 xs:px-4 sm:px-6 md:px-8 overflow-x-visible scroll-snap-align-start bg-gradient-to-b from-background via-background/90 to-primary/10 rounded-xl shadow-md" style={{scrollPaddingTop:'5rem'}}>
            <div className="container mx-auto max-w-7xl px-0 xs:px-2 sm:px-4">
                <div className="text-center mb-8 sm:mb-14">
                    <h2 className="text-balance font-bold mb-3 sm:mb-5" style={{fontSize:'clamp(1.5rem,4vw,2.7rem)'}}>
                        Our Three Pillars of <span className="text-primary">Innovation</span>
                    </h2>
                    <p className="text-balance text-muted-foreground max-w-3xl mx-auto" style={{fontSize:'clamp(1rem,2.5vw,1.25rem)'}}>
                        We accelerate justice-focused technology by connecting startups, funders, and institutions with paths to real-world adoption.
                    </p>
                </div>
                <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4 xs:gap-6 md:gap-8 scroll-mx-2">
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