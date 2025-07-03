// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "../components/UI/Button/button";
// import { useAuth } from "../hooks/useAuth";
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/UI/dropdown-menu";
// import { ChevronDown } from "lucide-react";
// const Header = ({
//   framed = true
// }: {
//   framed?: boolean;
// }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const navigate = useNavigate();
//   const {
//     user,
//     signOut
//   } = useAuth();
//   const handleJoinMissionClick = () => {
//     navigate('/');
//     setTimeout(() => {
//       const contributionSection = document.querySelector('section:has(#donation-form)');
//       if (contributionSection) {
//         contributionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
//       }
//     }, 100);
//   };
//   const headerClass = framed ? "fixed top-0 left-0 right-0 z-50 bg-background backdrop-blur-md" : "fixed top-0 left-0 right-0 z-50 bg-background";
//   return <header className={headerClass}>
//     <div className="w-full py-4">
//       <div className="max-w-screen-2xl mx-auto px-6">
//         <div className="flex items-center justify-between">
//           {/* Logo */}
//           <Link to="/" className="flex items-center">
//             <div className="w-16 h-16 flex items-center justify-center">
//               <img src="/Logo.png" alt="JustLaw Logo" className="w-full h-full object-contain brightness-0 invert" />
//             </div>
//           </Link>
//           {/* Navigation */}
//           <nav className="hidden md:flex items-center space-x-4">
//             <Link to="/">
//               <Button variant="ghost" className="text-foreground transition-colors">
//                 Home
//               </Button>
//             </Link>
//             <Link to="/about">
//               <Button variant="ghost" className="text-foreground transition-colors">
//                 About
//               </Button>
//             </Link>
//             <Link to='/justicetech-map'>
//               <Button variant="ghost" className="text-foreground transition-colors">
//                 JusticeTech Global Map
//               </Button>
//             </Link>
//             <Link to="/contact">
//               <Button variant="ghost" className="text-foreground transition-colors">
//                 Contact
//               </Button>
//             </Link>
//             <Link to="/treaty">
//               <Button variant="ghost" className="text-foreground transition-colors">
//                 ATJ Treaty
//               </Button>
//             </Link>
//             <Button variant="ghost" className="text-foreground transition-colors" onClick={handleJoinMissionClick}>
//               Join Our Mission
//             </Button>
//           </nav>
//           {/* Auth Buttons */}
//           <div className="hidden md:flex items-center space-x-4">
//             {user ? <>
//               {/* <Link to="/admin">
//                 <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
//                   Admin
//                 </Button>
//               </Link> */}
//               <Button onClick={signOut} variant="outline">
//                 Sign Out
//               </Button>
//             </> : <Link to="/login">
//               <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg">
//                 Sign In
//               </Button>
//             </Link>}
//           </div>
//           {/* Mobile menu button */}
//           {/* <button className="md:hidden text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button> */}
//         </div>
//       </div>
//     </div>
//     <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
//   </header>;
// };
// export default Header;






/////מפה זה מה שנאוה שינת
// זה לא עבד בקלות הענין של הבדיקות עם Context אז הלכתי על משהו פשוט יותר שאמר לעבוד מעולה
//אבל אם רוצים לשדרג את זה אפשר- יש אפשרות שבה הקוד יהיה כתוב בורה יותר נכונה- אבל זה דורש עוד זמן אז כרגע זה מספיק ככה




import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/UI/Button/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/UI/dropdown-menu";
import { ChevronDown } from "lucide-react";

const Header = ({
  framed = true
}: {
  framed?: boolean;
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("Guest");
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("jwtToken");
      const storedUsername = localStorage.getItem("userName");
      setIsLoggedIn(!!token);
      setUsername(storedUsername || "Guest");
    };

    checkAuth(); // בדיקה ראשונית

    window.addEventListener("storage", checkAuth); // מאזין לשינויים ב-localStorage

    // בדיקה מחזורית באותו טאבים (כדי לתפוס שינויים מקומיים)
    const interval = setInterval(checkAuth, 500);

    return () => {
      window.removeEventListener("storage", checkAuth);
      clearInterval(interval);
    };
  }, []);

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
              <img src="/Logo.png" alt="JustLaw Logo" className="w-full h-full object-contain brightness-0 invert" />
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
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Hello, {username}</span>
            {isLoggedIn ? (
              <Button
                onClick={() => {
                  localStorage.removeItem("jwtToken");
                  localStorage.removeItem("userEmail");
                  localStorage.removeItem("userId");
                  localStorage.removeItem("userName");
                  // לא צריך ריענון – הuseEffect יטפל בעדכון המצב
                }}
                variant="outline"
              >
                Sign Out
              </Button>
            ) : (
              <Link to="/login">
                <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
          {/* Mobile menu button */}
          {/* <button className="md:hidden text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button> */}
        </div>
      </div>
    </div>
    <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
  </header>;
};

export default Header;
