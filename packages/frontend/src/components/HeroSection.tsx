
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="bg-background text-white pt-48 px-6">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-extrabold uppercase tracking-wider leading-tight font-oswald">
            Build the Future
          </h1>
          <h1 className="text-5xl font-extrabold uppercase tracking-wider leading-tight mt-2 font-oswald">
            of Justice
          </h1>

          <div className="mt-8">
            <p className="text-xl leading-relaxed">
              Revolutionizing <span className="text-primary font-bold">justice</span> through <span className="text-primary font-bold">technology</span>, national cross-sector <span className="text-primary font-bold">collaboration</span>, and global force for <span className="text-primary font-bold">impact</span>
            </p>
          </div>

          {/* Gradient divider */}
          <div className="mt-8">
            <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 mt-20">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
            <div className="text-gray-300">Startups Accelerated</div>
          </div>
          <div className="text-center">
            <Link to="/justicetech-map" className="block hover:scale-105 transition-transform duration-200">
              <div className="border border-primary/40 rounded-lg p-4 hover:border-primary/80 transition-colors duration-200">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 hover:text-primary/80 cursor-pointer">12</div>
                <div className="text-gray-300 hover:text-gray-200">Countries Reached</div>
              </div>
            </Link>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">$100K</div>
            <div className="text-gray-300">Funding Facilitated</div>
          </div>
        </div>
      </div>
      <div className="mt-32">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
