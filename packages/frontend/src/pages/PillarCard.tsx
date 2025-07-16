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
    <div
      className="text-center p-2 xs:p-3 sm:p-4 md:p-6 break-words overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 bg-white dark:bg-background rounded-xl border border-primary/10 min-h-[220px] xs:min-h-[260px] sm:min-h-[320px] flex flex-col justify-between"
      style={{
        maxWidth: '420px',
        margin: '0 auto',
        wordBreak: 'break-word',
        width: '100%',
        minWidth: 0,
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        @media (max-width: 400px) {
          .pillar-card-title, .pillar-card-desc, .pillar-card-list, .pillar-card-btn {
            font-size: 11px !important;
            max-width: 90vw !important;
            word-break: break-word !important;
            overflow-wrap: break-word !important;
            padding-left: 2px !important;
            padding-right: 2px !important;
          }
        }
      `}</style>
      <style>{`
        @media (max-width: 400px) {
          .pillar-card-title, .pillar-card-desc, .pillar-card-list {
            font-size: 12px !important;
            max-width: 90vw !important;
            word-break: break-word !important;
            overflow-wrap: break-word !important;
          }
        }
      `}</style>
      <div
        className="w-12 h-12 aspect-square bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4"
        dangerouslySetInnerHTML={{ __html: icon }}
      />
      <h3 className="text-balance font-bold mb-2" style={{fontSize:'clamp(0.95rem,1.5vw,1.1rem)', wordBreak:'break-word'}}>{title}</h3>
      <p className="text-muted-foreground mb-3 sm:mb-4 text-balance" style={{fontSize:'clamp(0.8rem,1vw,1rem)', wordBreak:'break-word'}}>{description}</p>
      <ul className="text-left space-y-1 sm:space-y-2 mb-4 sm:mb-6 break-words">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center break-words text-xs xs:text-sm" style={{wordBreak:'break-word'}}>
            <div className="w-2 h-2 bg-primary rounded-full mr-2 sm:mr-3"></div>
            {item}
          </li>
        ))}
      </ul>
      <Link to={link} className="mt-auto">
           <Button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs xs:text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-8 px-2 xs:px-3 bg-primary hover:bg-primary/90 text-white w-full py-1 xs:py-2 rounded-lg">
           Learn More →
           </Button>
           <style>{`
           @media (max-width: 400px) {
             .pillarcard-btn {
               font-size: 0.8rem !important;
               padding: 0.25rem 0.5rem !important;
               width: 100% !important;
               max-width: 100% !important;
               word-break: break-word !important;
               overflow-wrap: anywhere !important;
             }
           }
           `}</style>
        </Link>
    </div>
  );
}
