// components/FeatureCard.tsx
import { Link } from "react-router-dom";
import { Button } from "../tempSH/button";

type FeatureCardProps = {
  title: string;
  description: string;
  items: string[];
  icon: string;
  link: string;
};

export default function PillarCard({ title, description, items, icon, link }: FeatureCardProps) {
  return (
    <div className="text-center p-3 xs:p-4 sm:p-6 md:p-8 break-words overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 bg-white dark:bg-background rounded-xl border border-primary/10 min-h-[340px] xs:min-h-[380px] sm:min-h-[420px] flex flex-col justify-between" style={{maxWidth:'420px',margin:'0 auto'}}>
      <div
        className="w-16 h-16 aspect-square bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6"
        dangerouslySetInnerHTML={{ __html: icon }}
      />
      <h3 className="text-balance font-bold mb-3" style={{fontSize:'clamp(1.1rem,2vw,1.5rem)'}}>{title}</h3>
      <p className="text-muted-foreground mb-4 sm:mb-6 text-balance" style={{fontSize:'clamp(0.95rem,1.5vw,1.1rem)'}}>{description}</p>
      <ul className="text-left space-y-2 sm:space-y-3 mb-6 sm:mb-8 break-words">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center break-words">
            <div className="w-2 h-2 bg-primary rounded-full mr-2 sm:mr-3"></div>
            {item}
          </li>
        ))}
      </ul>
      <Link to={link} className="mt-auto">
           <Button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs xs:text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-3 xs:px-4 bg-primary hover:bg-primary/90 text-white w-full py-2 xs:py-3 rounded-lg">
           Learn More →
           </Button>
        </Link>
    </div>
  );
}
