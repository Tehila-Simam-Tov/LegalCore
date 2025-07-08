import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-b from-background via-background/90 to-primary/10 text-white pt-12 xs:pt-20 sm:pt-36 px-2 xs:px-4 sm:px-6 min-h-[60vh] sm:min-h-screen flex flex-col justify-center scroll-snap-align-start animate-fade-in rounded-xl mb-6 sm:mb-12 shadow-md overflow-x-hidden" style={{scrollPaddingTop:'5rem'}}>
      <div className="container mx-auto text-center max-w-7xl px-0 xs:px-2 sm:px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-extrabold uppercase tracking-wider leading-tight font-oswald break-words text-balance" style={{fontSize:'clamp(1.5rem,5vw,3.5rem)'}}>
            Build the Future
          </h1>
          <h1 className="font-extrabold uppercase tracking-wider leading-tight mt-2 font-oswald break-words text-balance" style={{fontSize:'clamp(1.5rem,5vw,3.5rem)'}}>
            of Justice
          </h1>

          <div className="mt-6 sm:mt-8">
            <p className="text-balance break-words" style={{fontSize:'clamp(1rem,2.5vw,1.35rem)'}}>
              Revolutionizing <span className="text-primary font-bold">justice</span> through <span className="text-primary font-bold">technology</span>, national cross-sector <span className="text-primary font-bold">collaboration</span>, and global force for <span className="text-primary font-bold">impact</span>
            </p>
          </div>

          {/* Gradient divider */}
          <div className="mt-8">
            <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4 xs:gap-8 md:gap-12 mt-8 md:mt-16 max-w-4xl mx-auto w-full flex-wrap">
          <div className="text-center min-w-0">
            <div className="font-bold text-primary mb-2" style={{fontSize:'clamp(1.5rem,3vw,2.5rem)'}}>
              50+
            </div>
            <div className="text-gray-300 text-balance">Startups Accelerated</div>
          </div>
          <div className="text-center min-w-0">
            <Link
              to="/justicetech-map"
              className="block hover:scale-105 transition-transform duration-200 focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            >
              <div className="border border-primary/40 rounded-lg p-4 hover:border-primary/80 transition-colors duration-200 bg-background/60">
                <div className="font-bold text-primary mb-2 hover:text-primary/80 cursor-pointer" style={{fontSize:'clamp(1.5rem,3vw,2.5rem)'}}>
                  12
                </div>
                <div className="text-gray-300 hover:text-gray-200 text-balance">
                  Countries Reached
                </div>
              </div>
            </Link>
          </div>
          <div className="text-center min-w-0">
            <div className="font-bold text-primary mb-2" style={{fontSize:'clamp(1.5rem,3vw,2.5rem)'}}>
              $100K
            </div>
            <div className="text-gray-300 text-balance">Funding Facilitated</div>
          </div>
        </div>
      </div>
      <div className="mt-16 xs:mt-24 sm:mt-32">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
