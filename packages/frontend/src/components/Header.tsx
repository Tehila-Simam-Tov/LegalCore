import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/UI/Button/button";
import { useAuth } from "../hooks/useAuth";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/UI/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { useEffect } from "react";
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
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 780) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const headerClass = framed ? "fixed top-0 left-0 right-0 z-50 bg-background backdrop-blur-mdp" : "fixed top-0 left-0 right-0 z-50 bg-background";
  return <header className={headerClass}>
    <div className="w-full py-4 max-w-screen-2xl mx-auto px-6 flex items-center justify-between">
      <div className="flex items-center justify-left items-center">
        {/* Mobile menu button*/}
        <button className="mdp:hidden ml-2 text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <div className="w-16 h-16 flex items-center">
            <img src="/Logo.png" alt="JustLaw Logo" className="w-full h-full object-contain brightness-0 invert" />
          </div>
        </Link>
      </div>
      <div className="hidden mdp:flex justify-center w-full">
        {/* Navigation */}
        <nav className="flex items-center space-x-2 sm:space-x-3 mdp:space-x-4 ">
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
          <Link to='/justicetech-map'>
            <Button variant="ghost" className="text-foreground transition-colors">
              JusticeTech Global Map
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="ghost" className="text-foreground transition-colors">
              Contact
            </Button>
          </Link>
          <Link to="/treaty">
            <Button variant="ghost" className="text-foreground transition-colors">
              ATJ Treaty
            </Button>
          </Link>
          <Button variant="ghost" className="text-foreground transition-colors" onClick={handleJoinMissionClick}>
            Join Our Mission
          </Button>
        </nav>
        {/* Auth Buttons */}
      </div>
      <div className="flex flex-wrap items-center space-x-2 sm:space-x-3 mdp:space-x-4 text-sm sm:text-base mdp:text-lg">
        {user ? (
          <Link to="/logout">
            <Button onClick={signOut} variant="outline">
              Sign Out
            </Button>
          </Link>
        ) : (
          <Link to="/login">
            <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg">
              Sign In
            </Button>
          </Link>
        )}
      </div>

      {/* Mobile Sidebar */}
      {isMenuOpen && (
        <>
          <div className="fixed left-0 top-20 z-50 flex">
            {/* Sidebar */}
            <div className="w-[40vw] max-w-xs h-full shadow-lg p-6 flex flex-col relative transition-all duration-300 bg-background overflow-y-auto max-h-screen">
              <nav className="flex flex-col space-y-4">
                <Link to="/">
                  <Button variant="ghost" className="w-full text-left">Home</Button>
                </Link>
                <Link to="/about" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full text-left">About</Button>
                </Link>
                <Link to="/justicetech-map" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full text-left">JusticeTech Global Map</Button>
                </Link>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full text-left">Contact</Button>
                </Link>
                <Link to="/treaty" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full text-left">ATJ Treaty</Button>
                </Link>
                <Button variant="ghost" className="w-full text-left" onClick={() => { handleJoinMissionClick(); setIsMenuOpen(false); }}>
                  Join Our Mission
                </Button>
              </nav>
              {/* כפתור סגירה */}
              <button className="absolute top-4 right-4 text-2xl" onClick={() => setIsMenuOpen(false)}>×</button>
            </div>
          </div>
        </>
      )}
    </div>
  </header>;
};
export default Header;