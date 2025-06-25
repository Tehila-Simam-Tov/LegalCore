
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/UI/Button/button";
import { useAuth } from "../hooks/useAuth";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/UI/dropdown-menu";
import { ChevronDown } from "lucide-react";

const Header = ({
  framed = true
}: {
  framed?: boolean;
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const {
    user,
    signOut
  } = useAuth();

  const handleJoinMissionClick = () => {
    navigate('/');
    setTimeout(() => {
      const contributionSection = document.querySelector('section:has(#donation-form)');
      if (contributionSection) {
        contributionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const headerClass = framed ? "fixed top-0 left-0 right-0 z-50 bg-background backdrop-blur-md" : "fixed top-0 left-0 right-0 z-50 bg-background";
  return <header className={headerClass}>
      <div className="w-full py-4">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <div className="w-16 h-16 flex items-center justify-center">
                <img src="/lovable-uploads/66dd0efd-546f-43bb-9e34-af3023b54866.png" alt="JustLaw Logo" className="w-full h-full object-contain brightness-0 invert" />
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-4">
              <Link to="/">
                <Button variant="ghost" className="text-foreground transition-colors">
                  Home
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="ghost" className="text-foreground transition-colors">
                  About
                </Button>
              </Link>
              <Link to="/justicetech-map">
                <Button variant="ghost" className="text-foreground transition-colors">
                  JusticeTech Global Map
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="ghost" className="text-foreground transition-colors">
                  Contact
                </Button>
              </Link>
              <Button variant="ghost" className="text-foreground transition-colors" onClick={handleJoinMissionClick}>
                Join Our Mission
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center text-foreground transition-colors">
                    More
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-background border border-border">
                  <DropdownMenuItem asChild>
                    <Link to="/accelerator" className="w-full">Accelerator</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/knowledge-hub" className="w-full">Knowledge Hub</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/stakeholders-directory" className="w-full">Directory</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/atj-treaty" className="w-full">ATJ Treaty</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              {user ? <>
                  <Link to="/admin">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      Admin
                    </Button>
                  </Link>
                  <Button onClick={signOut} variant="outline">
                    Sign Out
                  </Button>
                </> : <Link to="/auth">
                  <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg">
                    Sign In
                  </Button>
                </Link>}
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && <div className="md:hidden mt-4 pb-4">
              <div className="flex flex-col space-y-4">
                <Link to="/">
                  <Button variant="ghost" className="text-foreground transition-colors w-fit">
                    Home
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="ghost" className="text-foreground transition-colors w-fit">
                    About
                  </Button>
                </Link>
                <Link to="/justicetech-map">
                  <Button variant="ghost" className="text-foreground transition-colors w-fit">
                    JusticeTech Global Map
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="ghost" className="text-foreground transition-colors w-fit">
                    Contact
                  </Button>
                </Link>
                <Button variant="ghost" className="text-foreground transition-colors w-fit" onClick={handleJoinMissionClick}>
                  Join Our Mission
                </Button>
                <Link to="/accelerator">
                  <Button variant="ghost" className="text-foreground transition-colors w-fit">
                    Accelerator
                  </Button>
                </Link>
                <Link to="/knowledge-hub">
                  <Button variant="ghost" className="text-foreground transition-colors w-fit">
                    Knowledge Hub
                  </Button>
                </Link>
                <Link to="/stakeholders-directory">
                  <Button variant="ghost" className="text-foreground transition-colors w-fit">
                    Directory
                  </Button>
                </Link>
                <Link to="/atj-treaty">
                  <Button variant="ghost" className="text-foreground transition-colors w-fit">
                    ATJ Treaty
                  </Button>
                </Link>
                {user ? <>
                    <Link to="/admin">
                      <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white w-fit">
                        Admin
                      </Button>
                    </Link>
                    <Button onClick={signOut} variant="outline" className="w-fit">
                      Sign Out
                    </Button>
                  </> : <Link to="/auth">
                    <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg w-fit">
                      Sign In
                    </Button>
                  </Link>}
              </div>
            </div>}
        </div>
      </div>
      
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
    </header>;
};

export default Header;
