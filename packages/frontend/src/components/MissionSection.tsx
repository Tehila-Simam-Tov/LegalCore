import { Link } from "react-router-dom";
import { Button } from "./UI/Button/button";
import { Building, User } from "lucide-react";
import '../index.css'
const MissionSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="grid gap-16 items-center">
          {/* Content */}
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              The Global ATJ Treaty
            </h2>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
              Sign up to join JustLaw's ecosystem and commit to contribute in the way that suits you best
            </p>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="bg-background/50 border border-border p-8 rounded-2xl flex flex-col items-center text-center h-full">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                        <Building className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">For Organizations & Companies</h3>
                    <p className="text-muted-foreground mb-6 flex-grow">
                        Showcase your commitment to corporate social responsibility and help shape the future of justice.
                    </p>
                    <Link to="/sign-treaty/organization" className="w-full">
                        <Button size="lg" className="w-full" onClick={() => window.scrollTo(0, 0)}>Sign as an Organization</Button>
                    </Link>
                </div>

                <div className="bg-background/50 border border-border p-8 rounded-2xl flex flex-col items-center text-center h-full">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                        <User className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">For Individuals</h3>
                    <p className="text-muted-foreground mb-6 flex-grow">
                        Lend your voice to the cause. Every signature adds weight to our collective call for change.
                    </p>
                    <Link to="/sign-treaty/individual" className="w-full">
                        <Button size="lg" variant="outline" className="w-full text-neutral-50 bg-pink-600 hover:bg-pink-500" onClick={() => window.scrollTo(0, 0)}>Sign as an Individual</Button>
                    </Link>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
