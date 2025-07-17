import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-b from-background via-background/90 to-primary/10 text-white pt-6 xs:pt-10 sm:pt-16 px-1 xs:px-2 sm:px-3 min-h-[60vh] sm:min-h-screen flex flex-col justify-center scroll-snap-align-start animate-fade-in rounded-xl mb-4 sm:mb-8 shadow-md overflow-x-hidden" style={{scrollPaddingTop:'5rem'}}>
      <div className="container mx-auto text-center max-w-full px-0 xs:px-1 sm:px-2">
        <div className="max-w-xs xs:max-w-md sm:max-w-2xl mx-auto">
          <h1 className="font-extrabold uppercase tracking-wider leading-tight font-oswald break-words text-balance text-lg xs:text-xl sm:text-2xl md:text-3xl" style={{fontSize:'clamp(1rem,4vw,2rem)', wordBreak:'break-word'}}>
            Build the Future
            <style>{`
              @media (max-width: 400px) {
                .herosection-h1 {
                  font-size: 1rem !important;
                  word-break: break-word !important;
                  overflow-wrap: anywhere !important;
                  max-width: 100% !important;
                }
              }
            `}</style>
          </h1>
          <h1 className="font-extrabold uppercase tracking-wider leading-tight mt-2 font-oswald break-words text-balance text-lg xs:text-xl sm:text-2xl md:text-3xl" style={{fontSize:'clamp(1rem,4vw,2rem)', wordBreak:'break-word'}}>
            of Justice
          </h1>

          <div className="mt-4 sm:mt-6">
            <p className="text-balance break-words text-sm xs:text-base sm:text-lg" style={{fontSize:'clamp(0.8rem,2vw,1.1rem)', wordBreak:'break-word'}}>
              Revolutionizing <span className="text-primary font-bold">justice</span> through <span className="text-primary font-bold">technology</span>, national cross-sector <span className="text-primary font-bold">collaboration</span>, and global force for <span className="text-primary font-bold">impact</span>
            </p>
          </div>

          {/* Gradient divider */}
          <div className="mt-6">
            <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6 max-w-xs xs:max-w-md sm:max-w-2xl mx-auto w-full flex-wrap min-w-0">
          <div className="text-center min-w-0">
            <div className="font-bold text-primary mb-2 text-base xs:text-lg sm:text-xl" style={{fontSize:'clamp(1rem,2vw,1.5rem)'}}>
              50+
            </div>
            <div className="text-gray-300 text-balance">Startups Accelerated</div>
          </div>
          <div className="text-center min-w-0">
            <Link
              to="/justicetech-map"
              className="block hover:scale-105 transition-transform duration-200 rounded-lg"
            >
              <div className="border border-primary/40 rounded-lg p-2 hover:border-primary/80 transition-colors duration-200 bg-background/60 min-w-0">
                <div className="font-bold text-primary mb-2 hover:text-primary/80 cursor-pointer text-base xs:text-lg sm:text-xl" style={{fontSize:'clamp(1rem,2vw,1.5rem)'}}>
                  12
                </div>
                <div className="text-gray-300 hover:text-gray-200 text-balance">
                  Countries Reached
                </div>
              </div>
            </Link>
          </div>
          <div className="text-center min-w-0">
            <div className="font-bold text-primary mb-2 text-base xs:text-lg sm:text-xl" style={{fontSize:'clamp(1rem,2vw,1.5rem)'}}>
              $100K
            </div>
            <div className="text-gray-300 text-balance">Funding Facilitated</div>
          </div>
        </div>
      </div>
      <div className="mt-10 xs:mt-16 sm:mt-20">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
