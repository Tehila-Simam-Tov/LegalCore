

//הוספת התוויות כולל עיצוב מתאים ויפה
import React, { useEffect, useRef, useState, useCallback } from "react";
import { PencilLine, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/UI/Button/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../components/UI/tooltip";

export type Profile = {
  id: string;
  full_name: string;
  role_description: string;
  country_region: string;
  value_sentence: string;
  keywords: string[];
  profile_image_url?: string;
  created_at?: string; // Optional field for sorting by recent
};

const LoadingDots: React.FC = () => (
  <div className="flex justify-center items-center gap-3 py-10">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="dot"
        style={{ animationDelay: `${i * 0.3}s` }}
      />
    ))}
    <style>{`
      .dot {
        width: 12px;
        height: 12px;
        background-color: white;
        border-radius: 50%;
        transform: scale(1);
        animation: pulseScale 1.2s infinite ease-in-out;
      }
      @keyframes pulseScale {
        0%, 100% {
          transform: scale(0.8);
          opacity: 0.3;
        }
        50% {
          transform: scale(1.8);
          opacity: 1;
        }
      }
    `}</style>
  </div>
);

const ProfilesPage: React.FC = () => {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [connectionTypes, setConnectionTypes] = useState<string[]>([]);
  const [engagementTypes, setEngagementTypes] = useState<string[]>([]);
  // State for sorting options
  const [sortBy, setSortBy] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 6;
  const navigate = useNavigate();

  const observer = useRef<IntersectionObserver | null>(null);
  const lastProfileRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  const fetchProfiles = async (pageToLoad: number) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("q", query);
      if (country) params.set("country", country);
      if (connectionTypes.length > 0)
        params.set("connection_types", connectionTypes.join(","));
      if (engagementTypes.length > 0)
        params.set("engagement_types", engagementTypes.join(","));
      // Add sort parameter to the API request only if a sort option is selected
      if (sortBy) params.set("sort_by", sortBy);
      params.set("page", pageToLoad.toString());
      params.set("pageSize", pageSize.toString());

      const res = await fetch(`/api/profile-search/search?${params.toString()}`);
      const json = await res.json();

      if (pageToLoad === 1) {
        setProfiles(json.data.profiles);
      } else {
        setProfiles((prev) => [...prev, ...json.data.profiles]);
      }

      if (json.data.profiles.length < pageSize) {
        setHasMore(false);
      }

      // Sort profiles like a phone book based on selected sort option
      let sortedProfiles = [...json.data.profiles];
      
      console.log('=== SORT DEBUG ===');
      console.log('Current sortBy value:', sortBy);
      console.log('Type of sortBy:', typeof sortBy);
      
      if (sortBy === 'name') {
        // Sort by name like a phone book (A-Z)
        console.log('=== SORTING BY NAME ===');
        console.log('Before sort - names:', sortedProfiles.map(p => p.full_name));
        console.log('Before sort - roles:', sortedProfiles.map(p => p.role_description));
        sortedProfiles.sort((a, b) => {
          const nameA = a.full_name.toLowerCase();
          const nameB = b.full_name.toLowerCase();
          console.log(`Comparing names: "${nameA}" vs "${nameB}"`);
          const result = nameA.localeCompare(nameB);
          console.log(`Result: ${result}`);
          return result;
        });
        console.log('After sort - names:', sortedProfiles.map(p => p.full_name));
        console.log('After sort - roles:', sortedProfiles.map(p => p.role_description));
      } else if (sortBy === 'country') {
        // Sort by country like a phone book (A-Z)
        sortedProfiles.sort((a, b) => {
          const countryA = a.country_region.toLowerCase();
          const countryB = b.country_region.toLowerCase();
          return countryA.localeCompare(countryB);
        });
      } else if (sortBy === 'role') {
        // Sort by role like a phone book (A-Z)
        console.log('=== SORTING BY ROLE ===');
        console.log('Before sort - roles:', sortedProfiles.map(p => p.role_description));
        console.log('Before sort - names:', sortedProfiles.map(p => p.full_name));
        sortedProfiles.sort((a, b) => {
          const roleA = a.role_description.toLowerCase();
          const roleB = b.role_description.toLowerCase();
          console.log(`Comparing roles: "${roleA}" vs "${roleB}"`);
          const result = roleA.localeCompare(roleB);
          console.log(`Result: ${result}`);
          return result;
        });
        console.log('After sort - roles:', sortedProfiles.map(p => p.role_description));
        console.log('After sort - names:', sortedProfiles.map(p => p.full_name));
      }

      console.log('=== FINAL RESULT ===');
      console.log('Sort option:', sortBy);
      console.log('Profiles to set:', sortedProfiles.map(p => p.full_name));
      
      if (pageToLoad === 1) {
        setProfiles(sortedProfiles);
      } else {
        setProfiles((prev) => [...prev, ...sortedProfiles]);
      }
    } catch (error) {
      console.error("Error fetching profiles:", error);
      if (pageToLoad === 1) setProfiles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles(page);
    window.scrollTo(0, 0);
  }, [page]);

  // Sort profiles function - sorts like a phone book (alphabetical order)
  const sortProfiles = (profilesToSort: Profile[]) => {
    console.log('=== SORT PROFILES FUNCTION ===');
    console.log('Input profiles count:', profilesToSort.length);
    
    // Remove duplicates first
    const uniqueProfiles = profilesToSort.filter((profile, index, self) => 
      index === self.findIndex(p => p.id === profile.id)
    );
    
    console.log('Unique profiles count:', uniqueProfiles.length);
    console.log('Unique profiles:', uniqueProfiles.map(p => p.full_name));
    
    const sorted = [...uniqueProfiles];
    
    switch (sortBy) {
      case 'name':
        // Sort by full name like a phone book (A-Z, character by character)
        console.log('Starting name sort...');
        sorted.sort((a, b) => {
          const nameA = a.full_name.trim().toLowerCase();
          const nameB = b.full_name.trim().toLowerCase();
          console.log(`Comparing: "${nameA}" vs "${nameB}"`);
          
          // Simple string comparison for better control
          if (nameA < nameB) {
            console.log(`Result: -1 (${nameA} comes before ${nameB})`);
            return -1;
          } else if (nameA > nameB) {
            console.log(`Result: 1 (${nameA} comes after ${nameB})`);
            return 1;
          } else {
            console.log(`Result: 0 (${nameA} equals ${nameB})`);
            return 0;
          }
        });
        console.log('Name sort completed');
        break;
      case 'country':
        // Sort by country first, then by city if same country (nested sorting)
        sorted.sort((a, b) => {
          const countryA = a.country_region.trim().toLowerCase();
          const countryB = b.country_region.trim().toLowerCase();
          
          // First compare by country
          const countryComparison = countryA.localeCompare(countryB, 'he', { sensitivity: 'base' });
          
          // If countries are the same, sort by city (assuming city is part of country_region)
          if (countryComparison === 0) {
            // Extract city from country_region (assuming format: "City, Country" or "City - Country")
            const cityA = a.country_region.split(/[,-]/)[0].trim().toLowerCase();
            const cityB = b.country_region.split(/[,-]/)[0].trim().toLowerCase();
            return cityA.localeCompare(cityB, 'he', { sensitivity: 'base' });
          }
          
          return countryComparison;
        });
        break;
      case 'role':
        // Sort by role description like a phone book (A-Z, character by character)
        sorted.sort((a, b) => {
          const roleA = a.role_description.trim().toLowerCase();
          const roleB = b.role_description.trim().toLowerCase();
          return roleA.localeCompare(roleB, 'he', { sensitivity: 'base' });
        });
        break;
      case 'recent':
        // Sort by most recent first
        sorted.sort((a, b) => {
          if (a.created_at && b.created_at) {
            return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
          }
          return 0;
        });
        break;
    }
    
    return sorted;
  };

  const handleSearch = () => {
    setPage(1);
    setHasMore(true);
    fetchProfiles(1);
  };

  // שרהלה - פונקציה מקצועית למיון פרופילים
  const handleSortChange = (newSortBy: string) => {
    // עדכון state המיון
    setSortBy(newSortBy);
    
    // מיון מיידי של הפרופילים הקיימים ללא פנייה לשרת
    if (profiles.length > 0) {
      const sortedProfiles = [...profiles];
      
      switch (newSortBy) {
        case 'name':
          // מיון לפי שם מלא עם תמיכה בעברית ואנגלית
          sortedProfiles.sort((a, b) => {
            const nameA = (a.full_name || '').trim().toLowerCase();
            const nameB = (b.full_name || '').trim().toLowerCase();
            return nameA.localeCompare(nameB, 'he', { sensitivity: 'base' });
          });
          break;
          
        case 'country':
          // מיון לפי מדינה עם מיון מקונן (מדינה ואז עיר)
          sortedProfiles.sort((a, b) => {
            const countryA = (a.country_region || '').trim().toLowerCase();
            const countryB = (b.country_region || '').trim().toLowerCase();
            
            // קודם מיון לפי מדינה
            const countryComparison = countryA.localeCompare(countryB, 'he', { sensitivity: 'base' });
            
            // אם אותה מדינה - מיון לפי עיר
            if (countryComparison === 0) {
              const cityA = countryA.split(/[,-]/)[0].trim();
              const cityB = countryB.split(/[,-]/)[0].trim();
              return cityA.localeCompare(cityB, 'he', { sensitivity: 'base' });
            }
            
            return countryComparison;
          });
          break;
          
        case 'role':
          // מיון לפי תיאור תפקיד עם תמיכה בעברית ואנגלית
          sortedProfiles.sort((a, b) => {
            const roleA = (a.role_description || '').trim().toLowerCase();
            const roleB = (b.role_description || '').trim().toLowerCase();
            return roleA.localeCompare(roleB, 'he', { sensitivity: 'base' });
          });
          break;
          
        case 'recent':
          // מיון לפי תאריך יצירה (החדש ביותר קודם)
          sortedProfiles.sort((a, b) => {
            const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
            const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
            return dateB - dateA; // יורד (החדש ביותר קודם)
          });
          break;
          
        default:
          // ללא מיון - השארת הסדר המקורי
          break;
      }
      
      // עדכון הפרופילים הממוינים
      setProfiles(sortedProfiles);
    }
  };

  return (
    <div className="flex flex-col items-center px-4 bg-card/80 mb-20">
      <div className="w-full max-w-7xl mt-4 mb-2">
        <h1 className="text-5xl font-oswald font-bold text-white text-center break-words mb-8">
          Profiles Directory
        </h1>
      </div>

      <div className="w-full max-w-7xl flex flex-col sm:flex-wrap lg:flex-nowrap sm:flex-row justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400"
        />
        <input
          type="text"
          placeholder="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400"
        />
        <input
          type="text"
          placeholder="Connection Types (comma separated)"
          value={connectionTypes.join(",")}
          onChange={(e) =>
            setConnectionTypes(
              e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter((s) => s.length > 0)
            )
          }
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400"
        />
        <input
          type="text"
          placeholder="Engagement Types (comma separated)"
          value={engagementTypes.join(",")}
          onChange={(e) =>
            setEngagementTypes(
              e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter((s) => s.length > 0)
            )
          }
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400"
        />
        {/* Dropdown for sorting options */}
        <div className="flex-1 relative group">
          <div className="relative w-full">
                      <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className="w-full rounded-md px-4 py-2 border border-primary bg-background text-white appearance-none cursor-pointer"
          >
            <option value="" style={{display: 'none'}}></option>
            <option value="name">Name</option>
            <option value="country">Country</option>
            <option value="role">Role</option>
            <option value="recent">Recent</option>
          </select>
            {!sortBy && (
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400">
                Sort by
              </div>
            )}
          </div>
          {/* Custom dropdown arrow with border styling */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <div className="w-px h-6 border-l border-primary group-focus-within:border-white mr-2"></div>
            <svg className={`w-4 h-4 ${sortBy ? 'text-white' : 'text-gray-400'} group-focus-within:text-white`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        <Button onClick={handleSearch}>Search</Button>
        <Button onClick={() => navigate("/create-profile")}>Add Profile</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-6 gap-6 w-full max-w-7xl">
        {profiles.map((p, i) => (
          <div
            key={`${p.id}-${i}`}
            ref={i === profiles.length - 1 ? lastProfileRef : null}
            className="border border-primary/20 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow bg-card text-white flex flex-col sm:col-span-2 lg:col-span-2 h-80"
          >
            <h2 className="text-xl font-semibold mb-3 text-primary break-words whitespace-pre-wrap">
              {p.full_name}
            </h2>
            <p className="text-base text-gray-100 mb-2 overflow-hidden break-words whitespace-pre-wrap">
              {p.role_description}
            </p>
            <p className="text-sm text-gray-300 mb-1">
              <span className="text-white font-semibold">Location:</span> {p.country_region}
            </p>
            <p className="text-sm text-gray-300 mb-4">
              <span className="text-white font-semibold">About:</span> {p.value_sentence}
            </p>

            {/* ✅ הוספת תצוגת מילות מפתח */}
            {p.keywords && p.keywords.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-4">
                {p.keywords.map((k) => (
                  <span
                    key={k}
                    className="inline-block bg-primary/20 text-primary px-2 py-1 rounded-md text-xs"
                  >
                    {k}
                  </span>
                ))}
              </div>
            )}

            <div className="flex justify-between items-center mt-auto">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/profile/${p.id}`)}
                      className="text-white px-2 flex items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m3-3h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" sideOffset={6} className="px-3 py-1 rounded bg-white/10 text-white text-sm border border-white/20 backdrop-blur-sm shadow-md">
                    View
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <div className="flex gap-2">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/edit-profile/${p.id}`)}
                      >
                        <PencilLine className="w-5 h-5 text-white" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" sideOffset={6} className="px-3 py-1 rounded bg-white/10 text-white text-sm border border-white/20 backdrop-blur-sm shadow-md">
                      Edit
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => alert(`Delete ${p.id}`)}
                      >
                        <Trash2 className="w-5 h-5 text-white" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" sideOffset={6} className="px-3 py-1 rounded bg-white/10 text-white text-sm border border-white/20 backdrop-blur-sm shadow-md">
                      Delete
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
        ))}
      </div>

      {loading && <LoadingDots />}
    </div>
  );
};

export default ProfilesPage;


