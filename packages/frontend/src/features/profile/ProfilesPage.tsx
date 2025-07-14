// // נתחיל משלב ראשון: תצוגת פרופילים עם עיצוב תואם למאמרים, רספונסיביות, SSR ו-SEO בסיסי

// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '../../components/UI/Button/button';

// // טיפוס פרופיל בסיסי
// export type Profile = {
//   id: string;
//   full_name: string;
//   role_description: string;
//   country_region: string;
//   value_sentence: string;
//   keywords: string[];
//   profile_image_url?: string;
// };

// const ProfilesPage: React.FC = () => {
//   const [profiles, setProfiles] = useState<Profile[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState('');
//   const navigate = useNavigate();

//   const fetchProfiles = async () => {
//     try {
//       const res = await fetch(
//         `/api/profile-search/search?q=${encodeURIComponent(query)}&page=1&pageSize=100`
//       );
//       const json = await res.json();
//       setProfiles(json.data.profiles);
//     } catch (error) {
//       console.error('Failed to load profiles:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfiles();
//   }, []);

//   const handleSearch = () => {
//     setLoading(true);
//     fetchProfiles();
//   };

//   if (loading) return <LoadingDots />;

//   return (
//     <div className="min-h-screen bg-card/80 text-white px-6 py-10">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-bold text-primary text-center mb-8">
//           תצוגת פרופילים
//         </h1>

//         <div className="flex flex-col sm:flex-row gap-3 mb-10">
//           <input
//             type="text"
//             placeholder="חפש לפי שם..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="flex-1 rounded-md px-4 py-2 border border-input bg-white/10 text-white placeholder:text-gray-300"
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//           />
//           <Button onClick={handleSearch}>חפש</Button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {profiles.map((p) => (
//             <div
//               key={p.id}
//               className="border border-primary/30 rounded-xl p-6 shadow-md bg-card text-white flex flex-col h-full"
//             >
//               <div className="flex flex-col items-start gap-2 mb-4">
//                 <h2 className="text-xl font-semibold text-primary break-words">
//                   {p.full_name}
//                 </h2>
//                 <p className="italic text-sm text-gray-300">{p.role_description}</p>
//                 <p className="text-sm text-gray-400">
//                   <strong className="text-white">אזור:</strong> {p.country_region}
//                 </p>
//                 <p className="text-base text-gray-100 break-words whitespace-pre-wrap">
//                   {p.value_sentence}
//                 </p>
//               </div>

//               {p.keywords && p.keywords.length > 0 && (
//                 <div className="flex flex-wrap gap-1 mb-4">
//                   {p.keywords.map((k) => (
//                     <span
//                       key={k}
//                       className="inline-block bg-primary/20 text-primary px-2 py-1 rounded-md text-xs"
//                     >
//                       {k}
//                     </span>
//                   ))}
//                 </div>
//               )}

//               {p.profile_image_url && (
//                 <img
//                   src={p.profile_image_url}
//                   alt={p.full_name}
//                   loading="lazy"
//                   className="w-full h-48 object-cover rounded-lg shadow-md mt-auto"
//                 />
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// const LoadingDots = () => (
//   <div className="flex justify-center items-center gap-3 py-10">
//     {[0, 1, 2].map((i) => (
//       <span
//         key={i}
//         className="dot"
//         style={{ animationDelay: `${i * 0.3}s` }}
//       />
//     ))}
//     <style>{`
//       .dot {
//         width: 12px;
//         height: 12px;
//         background-color: white;
//         border-radius: 50%;
//         transform: scale(1);
//         animation: pulseScale 1.2s infinite ease-in-out;
//       }
//       @keyframes pulseScale {
//         0%, 100% {
//           transform: scale(0.8);
//           opacity: 0.3;
//         }
//         50% {
//           transform: scale(1.8);
//           opacity: 1;
//         }
//       }
//     `}</style>
//   </div>
// );

// export default ProfilesPage;


//עיצוב לא מתאים תמונות דמה
// import React, { useEffect, useState } from 'react';

// // טיפוס פרופיל - מתאים לנתונים שתקבלי מה-API
// export type Profile = {
//   id: string;
//   full_name: string;
//   role_description: string;
//   country_region: string;
//   value_sentence: string;
//   keywords: string[];
//   profile_image_url?: string;
// };

// const LoadingDots: React.FC = () => (
//   <div className="flex justify-center items-center gap-3 py-10">
//     {[0, 1, 2].map((i) => (
//       <span
//         key={i}
//         className="dot"
//         style={{ animationDelay: `${i * 0.3}s` }}
//       />
//     ))}
//     <style>{`
//       .dot {
//         width: 12px;
//         height: 12px;
//         background-color: white;
//         border-radius: 50%;
//         transform: scale(1);
//         animation: pulseScale 1.2s infinite ease-in-out;
//       }
//       @keyframes pulseScale {
//         0%, 100% {
//           transform: scale(0.8);
//           opacity: 0.3;
//         }
//         50% {
//           transform: scale(1.8);
//           opacity: 1;
//         }
//       }
//     `}</style>
//   </div>
// );

// const ProfilesPage: React.FC = () => {
//   const [profiles, setProfiles] = useState<Profile[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState('');

//   // פונקציה לטעינת פרופילים (כעת מדמה API)
//   const fetchProfiles = async (searchQuery: string) => {
//     setLoading(true);
//     try {
//       // כאן צריך להחליף לקריאה אמיתית ל-API שלכם
//       // כרגע מדמה סינון לפי שם עם setTimeout
//       const allProfiles: Profile[] = [
//         {
//           id: '1',
//           full_name: 'רותם לוי',
//           role_description: 'מפתחת frontend',
//           country_region: 'ישראל',
//           value_sentence: 'מתמחה ב-React ו-Typescript.',
//           keywords: ['React', 'Typescript', 'CSS'],
//           profile_image_url: 'https://randomuser.me/api/portraits/women/44.jpg',
//         },
//         {
//           id: '2',
//           full_name: 'יוסי כהן',
//           role_description: 'מנהל מוצר',
//           country_region: 'ישראל',
//           value_sentence: 'אחראי על ניהול מוצרים דיגיטליים.',
//           keywords: ['Product', 'Agile', 'Scrum'],
//           profile_image_url: 'https://randomuser.me/api/portraits/men/46.jpg',
//         },
//       ];

//       // סינון פשוט לפי שם
//       const filtered = allProfiles.filter((p) =>
//         p.full_name.toLowerCase().includes(searchQuery.toLowerCase())
//       );

//       // מדמה זמן טעינה
//       await new Promise((res) => setTimeout(res, 500));

//       setProfiles(filtered);
//     } catch (error) {
//       console.error('Failed to fetch profiles:', error);
//       setProfiles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // טעינת פרופילים ראשונית
//   useEffect(() => {
//     fetchProfiles(query);
//   }, []);

//   // חיפוש לפי הקלדה ו-Enter או כפתור חפש
//   const handleSearch = () => {
//     fetchProfiles(query);
//   };

//   if (loading) return <LoadingDots />;

//   return (
//     <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-bold text-cyan-400 text-center mb-8">
//           תצוגת פרופילים
//         </h1>

//         {/* שורת חיפוש */}
//         <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-md mx-auto">
//           <input
//             type="text"
//             placeholder="חפש לפי שם..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//             className="flex-1 rounded-md px-4 py-2 border border-cyan-500 bg-gray-800 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
//           />
//           <button
//             onClick={handleSearch}
//             className="bg-cyan-500 hover:bg-cyan-600 rounded-md px-6 py-2 font-semibold transition"
//           >
//             חפש
//           </button>
//         </div>

//         {/* רשימת פרופילים */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {profiles.length === 0 ? (
//             <p className="col-span-full text-center text-gray-400">
//               לא נמצאו פרופילים מתאימים.
//             </p>
//           ) : (
//             profiles.map((p) => (
//               <div
//                 key={p.id}
//                 className="border border-cyan-700 rounded-xl p-6 shadow-lg bg-gray-800 flex flex-col h-full"
//               >
//                 {/* שם ותפקיד */}
//                 <div className="mb-4">
//                   <h2 className="text-xl font-semibold text-cyan-400 break-words">{p.full_name}</h2>
//                   <p className="italic text-sm text-gray-400">{p.role_description}</p>
//                 </div>

//                 {/* אזור */}
//                 <p className="text-sm text-gray-300 mb-4">
//                   <strong className="text-white">אזור:</strong> {p.country_region}
//                 </p>

//                 {/* משפט ערך */}
//                 <p className="text-base text-gray-100 mb-4 break-words whitespace-pre-wrap">
//                   {p.value_sentence}
//                 </p>

//                 {/* מילות מפתח */}
//                 {p.keywords.length > 0 && (
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {p.keywords.map((k) => (
//                       <span
//                         key={k}
//                         className="inline-block bg-cyan-700 text-cyan-300 px-2 py-1 rounded-md text-xs"
//                       >
//                         {k}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 {/* תמונה */}
//                 {p.profile_image_url && (
//                   <img
//                     src={p.profile_image_url}
//                     alt={`${p.full_name} - תמונת פרופיל`}
//                     loading="lazy"
//                     className="w-full h-48 object-cover rounded-lg shadow-md mt-auto"
//                   />
//                 )}
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilesPage;

//ניסיון עיצוב נוסף
// import React, { useEffect, useState } from 'react';

// export type Profile = {
//   id: string;
//   full_name: string;
//   role_description: string;
//   country_region: string;
//   value_sentence: string;
//   keywords: string[];
//   profile_image_url?: string;
// };

// const LoadingDots: React.FC = () => (
//   <div className="flex justify-center items-center gap-3 py-10">
//     {[0, 1, 2].map((i) => (
//       <span
//         key={i}
//         className="dot"
//         style={{ animationDelay: `${i * 0.3}s` }}
//       />
//     ))}
//     <style>{`
//       .dot {
//         width: 12px;
//         height: 12px;
//         background-color: white;
//         border-radius: 50%;
//         transform: scale(1);
//         animation: pulseScale 1.2s infinite ease-in-out;
//       }
//       @keyframes pulseScale {
//         0%, 100% {
//           transform: scale(0.8);
//           opacity: 0.3;
//         }
//         50% {
//           transform: scale(1.8);
//           opacity: 1;
//         }
//       }
//     `}</style>
//   </div>
// );

// const ProfilesPage: React.FC = () => {
//   const [profiles, setProfiles] = useState<Profile[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState('');

//   const fetchProfiles = async (searchQuery: string) => {
//     setLoading(true);
//     try {
//       // החלף ל-API שלך כאן - דוגמה ל-fetch אמיתי
//       const res = await fetch(`/api/profile-search/search?q=${encodeURIComponent(searchQuery)}&page=1&pageSize=100`);
//       if (!res.ok) throw new Error('Failed to fetch profiles');
//       const json = await res.json();
//       // שים לב לנתיב המדויק של הפרופילים בתוך התגובה שלך
//       setProfiles(json.data.profiles);
//     } catch (error) {
//       console.error('Error fetching profiles:', error);
//       setProfiles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfiles(query);
//   }, []);

//   const handleSearch = () => {
//     fetchProfiles(query);
//   };

//   if (loading) return <LoadingDots />;

//   return (
//     <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-bold text-cyan-400 text-center mb-8">
//           Profiles Directory
//         </h1>

//         {/* Search Bar */}
//         <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-md mx-auto">
//           <input
//             type="text"
//             placeholder="Search by name..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//             className="flex-1 rounded-md px-4 py-2 border border-cyan-500 bg-gray-800 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
//           />
//           <button
//             onClick={handleSearch}
//             className="bg-cyan-500 hover:bg-cyan-600 rounded-md px-6 py-2 font-semibold transition"
//           >
//             Search
//           </button>
//         </div>

//         {/* Profiles Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {profiles.length === 0 ? (
//             <p className="col-span-full text-center text-gray-400">
//               No matching profiles found.
//             </p>
//           ) : (
//             profiles.map((p) => (
//               <div
//                 key={p.id}
//                 className="border border-cyan-700 rounded-xl p-6 shadow-lg bg-gray-800 flex flex-col h-full"
//               >
//                 {/* Name & Role */}
//                 <div className="mb-4">
//                   <h2 className="text-xl font-semibold text-cyan-400 break-words">{p.full_name}</h2>
//                   <p className="italic text-sm text-gray-400">{p.role_description}</p>
//                 </div>

//                 {/* Location */}
//                 <p className="text-sm text-gray-300 mb-4">
//                   <strong className="text-white">Location:</strong> {p.country_region}
//                 </p>

//                 {/* Value sentence */}
//                 <p className="text-base text-gray-100 mb-4 break-words whitespace-pre-wrap">
//                   {p.value_sentence}
//                 </p>

//                 {/* Keywords */}
//                 {p.keywords.length > 0 && (
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {p.keywords.map((k) => (
//                       <span
//                         key={k}
//                         className="inline-block bg-cyan-700 text-cyan-300 px-2 py-1 rounded-md text-xs"
//                       >
//                         {k}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 {/* Profile Image */}
//                 {p.profile_image_url && (
//                   <img
//                     src={p.profile_image_url}
//                     alt={`${p.full_name} - profile`}
//                     loading="lazy"
//                     className="w-full h-48 object-cover rounded-lg shadow-md mt-auto"
//                   />
//                 )}
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilesPage;



//ניסיון נוסף שיהיהי דומה למאמרים
// import React, { useEffect, useState } from 'react';

// export type Profile = {
//   id: string;
//   full_name: string;
//   role_description: string;
//   country_region: string;
//   value_sentence: string;
//   keywords: string[];
//   profile_image_url?: string;
// };

// const LoadingDots: React.FC = () => (
//   <div className="flex justify-center items-center gap-3 py-10">
//     {[0, 1, 2].map((i) => (
//       <span
//         key={i}
//         className="dot"
//         style={{ animationDelay: `${i * 0.3}s` }}
//       />
//     ))}
//     <style>{`
//       .dot {
//         width: 12px;
//         height: 12px;
//         background-color: white;
//         border-radius: 50%;
//         transform: scale(1);
//         animation: pulseScale 1.2s infinite ease-in-out;
//       }
//       @keyframes pulseScale {
//         0%, 100% {
//           transform: scale(0.8);
//           opacity: 0.3;
//         }
//         50% {
//           transform: scale(1.8);
//           opacity: 1;
//         }
//       }
//     `}</style>
//   </div>
// );

// const ProfilesPage: React.FC = () => {
//   const [profiles, setProfiles] = useState<Profile[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState('');

//   const fetchProfiles = async (searchQuery: string) => {
//     setLoading(true);
//     try {
//       const res = await fetch(`/api/profile-search/search?q=${encodeURIComponent(searchQuery)}&page=1&pageSize=100`);
//       if (!res.ok) throw new Error('Failed to fetch profiles');
//       const json = await res.json();
//       setProfiles(json.data.profiles);
//     } catch (error) {
//       console.error('Error fetching profiles:', error);
//       setProfiles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfiles(query);
//   }, []);

//   const handleSearch = () => {
//     fetchProfiles(query);
//   };

//   if (loading) return <LoadingDots />;

//   return (
//     <div className="min-h-screen bg-card/80 text-white px-6 py-10">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-3xl font-bold text-primary mb-8 text-center">Profiles Directory</h1>

//         {/* Search Bar */}
//         <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-md mx-auto">
//           <input
//             type="text"
//             placeholder="Search by name..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//             className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
//           />
//           <button
//             onClick={handleSearch}
//             className="bg-primary hover:bg-primary/90 rounded-md px-6 py-2 font-semibold transition"
//           >
//             Search
//           </button>
//         </div>

//         {/* Profiles Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           {profiles.length === 0 ? (
//             <p className="col-span-full text-center text-gray-400">No matching profiles found.</p>
//           ) : (
//             profiles.map((p) => (
//               <div
//                 key={p.id}
//                 className="bg-background border border-primary/30 rounded-lg p-6 shadow-lg flex flex-col h-full"
//               >
//                 {/* Header: Name & Role */}
//                 <div className="mb-4">
//                   <h2 className="text-xl font-semibold text-primary break-words">{p.full_name}</h2>
//                   <p className="italic text-sm text-gray-300">{p.role_description}</p>
//                 </div>

//                 {/* Location */}
//                 <p className="text-sm text-gray-400 mb-4">
//                   <strong className="text-white">Location:</strong> {p.country_region}
//                 </p>

//                 {/* Value Sentence */}
//                 <p className="text-base text-gray-200 mb-4 whitespace-pre-wrap break-words">
//                   {p.value_sentence}
//                 </p>

//                 {/* Keywords */}
//                 {p.keywords.length > 0 && (
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {p.keywords.map((k) => (
//                       <span
//                         key={k}
//                         className="inline-block bg-primary/20 text-primary px-2 py-1 rounded-md text-xs"
//                       >
//                         {k}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 {/* Profile Image */}
//                 {p.profile_image_url && (
//                   <img
//                     src={p.profile_image_url}
//                     alt={`${p.full_name} profile`}
//                     loading="lazy"
//                     className="w-full h-48 object-cover rounded-lg shadow-md mt-auto"
//                   />
//                 )}
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilesPage;


//שילוב עם האפשרויות סינון

// import React, { useEffect, useState } from 'react';

// export type Profile = {
//   id: string;
//   full_name: string;
//   role_description: string;
//   country_region: string;
//   value_sentence: string;
//   keywords: string[];
//   profile_image_url?: string;
// };

// const LoadingDots: React.FC = () => (
//   <div className="flex justify-center items-center gap-3 py-10">
//     {[0, 1, 2].map((i) => (
//       <span
//         key={i}
//         className="dot"
//         style={{ animationDelay: `${i * 0.3}s` }}
//       />
//     ))}
//     <style>{`
//       .dot {
//         width: 12px;
//         height: 12px;
//         background-color: white;
//         border-radius: 50%;
//         transform: scale(1);
//         animation: pulseScale 1.2s infinite ease-in-out;
//       }
//       @keyframes pulseScale {
//         0%, 100% {
//           transform: scale(0.8);
//           opacity: 0.3;
//         }
//         50 {
//           transform: scale(1.8);
//           opacity: 1;
//         }
//       }
//     `}</style>
//   </div>
// );

// const ProfilesPage: React.FC = () => {
//   const [profiles, setProfiles] = useState<Profile[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState('');
//   const [page, setPage] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);
//   const pageSize = 5;

//   const fetchProfiles = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(
//         `/api/profile-search/search?q=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`
//       );
//       const json = await res.json();
//       setProfiles(json.data.profiles);
//       setTotalCount(json.data.total_count);
//     } catch (error) {
//       console.error('Error fetching profiles:', error);
//       setProfiles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfiles();
//   }, [page]);

//   const handleSearch = () => {
//     setPage(1);
//     fetchProfiles();
//   };

//   const totalPages = Math.ceil(totalCount / pageSize);

//   if (loading) return <LoadingDots />;

//   return (
//     <div className="min-h-screen bg-card/80 text-white px-6 py-10">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-3xl font-bold text-primary mb-8 text-center">Profiles Directory</h1>

//         {/* Search Bar */}
//         <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-md mx-auto">
//           <input
//             type="text"
//             placeholder="Search by name..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//             className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
//           />
//           <button
//             onClick={handleSearch}
//             className="bg-primary hover:bg-primary/90 rounded-md px-6 py-2 font-semibold transition"
//           >
//             Search
//           </button>
//         </div>

//         {/* Profiles Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           {profiles.length === 0 ? (
//             <p className="col-span-full text-center text-gray-400">No matching profiles found.</p>
//           ) : (
//             profiles.map((p) => (
//               <div
//                 key={p.id}
//                 className="bg-background border border-primary/30 rounded-lg p-6 shadow-lg flex flex-col h-full"
//               >
//                 <div className="mb-4">
//                   <h2 className="text-xl font-semibold text-primary break-words">{p.full_name}</h2>
//                   <p className="italic text-sm text-gray-300">{p.role_description}</p>
//                 </div>

//                 <p className="text-sm text-gray-400 mb-4">
//                   <strong className="text-white">Location:</strong> {p.country_region}
//                 </p>

//                 <p className="text-base text-gray-200 mb-4 whitespace-pre-wrap break-words">
//                   {p.value_sentence}
//                 </p>

//                 {p.keywords.length > 0 && (
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {p.keywords.map((k) => (
//                       <span
//                         key={k}
//                         className="inline-block bg-primary/20 text-primary px-2 py-1 rounded-md text-xs"
//                       >
//                         {k}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 {p.profile_image_url && (
//                   <img
//                     src={p.profile_image_url}
//                     alt={`${p.full_name} profile`}
//                     loading="lazy"
//                     className="w-full h-48 object-cover rounded-lg shadow-md mt-auto"
//                   />
//                 )}
//               </div>
//             ))
//           )}
//         </div>

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="mt-10 flex justify-center items-center gap-4">
//             <button
//               disabled={page === 1}
//               onClick={() => setPage(page - 1)}
//               className={`px-4 py-2 rounded-md bg-primary/70 text-white font-semibold transition ${page === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/90'}`}
//             >
//               ← Previous
//             </button>
//             <span>Page {page} of {totalPages}</span>
//             <button
//               disabled={page === totalPages}
//               onClick={() => setPage(page + 1)}
//               className={`px-4 py-2 rounded-md bg-primary/70 text-white font-semibold transition ${page === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/90'}`}
//             >
//               Next →
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProfilesPage;


// //זה מציג עדכון ומחיקה אבל לא באיקונים
// // src/features/profile/ProfilesPage.tsx
// import React, { useEffect, useState } from 'react';

// export type Profile = {
//   id: string;
//   full_name: string;
//   role_description: string;
//   country_region: string;
//   value_sentence: string;
//   keywords: string[];
//   profile_image_url?: string;
// };

// const LoadingDots: React.FC = () => (
//   <div className="flex justify-center items-center gap-3 py-10">
//     {[0, 1, 2].map((i) => (
//       <span key={i} className="dot" style={{ animationDelay: `${i * 0.3}s` }} />
//     ))}
//     <style>{`
//       .dot {
//         width: 12px;
//         height: 12px;
//         background-color: white;
//         border-radius: 50%;
//         transform: scale(1);
//         animation: pulseScale 1.2s infinite ease-in-out;
//       }
//       @keyframes pulseScale {
//         0%, 100% {
//           transform: scale(0.8);
//           opacity: 0.3;
//         }
//         50% {
//           transform: scale(1.8);
//           opacity: 1;
//         }
//       }
//     `}</style>
//   </div>
// );

// const ProfilesPage: React.FC = () => {
//   const [profiles, setProfiles] = useState<Profile[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState('');
//   const [page, setPage] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);
//   const pageSize = 5;

//   const fetchProfiles = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`/api/profile-search/search?q=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`);
//       const json = await res.json();
//       setProfiles(json.data.profiles);
//       setTotalCount(json.data.total_count);
//     } catch (error) {
//       console.error('Error fetching profiles:', error);
//       setProfiles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfiles();
//   }, [page]);

//   const handleSearch = () => {
//     setPage(1);
//     fetchProfiles();
//   };

//   const totalPages = Math.ceil(totalCount / pageSize);

//   if (loading) return <LoadingDots />;

//   return (
//     <div className="min-h-screen bg-card/80 text-white px-6 py-10">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-bold text-primary mb-10 text-center">Profiles Directory</h1>

//         <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-md mx-auto">
//           <input
//             type="text"
//             placeholder="Search by name..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//             className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
//           />
//           <button
//             onClick={handleSearch}
//             className="bg-primary hover:bg-primary/90 rounded-md px-6 py-2 font-semibold transition"
//           >
//             Search
//           </button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {profiles.length === 0 ? (
//             <p className="col-span-full text-center text-gray-400">No matching profiles found.</p>
//           ) : (
//             profiles.map((p) => (
//               <div
//                 key={p.id}
//                 className="border border-primary/20 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow bg-card text-white flex flex-col"
//               >
//                 <h2 className="text-xl font-semibold mb-2 text-primary break-words">{p.full_name}</h2>
//                 <p className="italic text-sm text-gray-300 mb-2">{p.role_description}</p>
//                 <p className="text-sm text-gray-400 mb-1">
//                   <strong className="text-white">Location:</strong> {p.country_region}
//                 </p>
//                 <p className="text-base text-gray-200 mb-3 whitespace-pre-wrap break-words">
//                   {p.value_sentence}
//                 </p>

//                 {p.keywords.length > 0 && (
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {p.keywords.map((k) => (
//                       <span
//                         key={k}
//                         className="inline-block bg-primary/20 text-primary px-2 py-1 rounded-md text-xs"
//                       >
//                         {k}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 <div className="flex justify-between mt-auto mb-4">
//                   <button
//                     className="text-white text-sm bg-white/10 border border-white/30 rounded px-3 py-1 hover:bg-white/20 transition"
//                     onClick={() => {}}
//                   >
//                     View
//                   </button>
//                   <button
//                     className="text-white text-sm bg-white/10 border border-white/30 rounded px-3 py-1 hover:bg-white/20 transition"
//                     onClick={() => {}}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     className="text-white text-sm bg-red-600/70 border border-red-400 rounded px-3 py-1 hover:bg-red-700 transition"
//                     onClick={() => {}}
//                   >
//                     Delete
//                   </button>
//                 </div>

//                 {p.profile_image_url && (
//                   <img
//                     src={p.profile_image_url}
//                     alt={`${p.full_name} profile`}
//                     loading="lazy"
//                     className="w-full h-48 object-cover rounded-lg shadow-md"
//                   />
//                 )}
//               </div>
//             ))
//           )}
//         </div>

//         {totalPages > 1 && (
//           <div className="mt-10 flex justify-center items-center gap-4">
//             <button
//               disabled={page === 1}
//               onClick={() => setPage(page - 1)}
//               className={`px-4 py-2 rounded-md bg-primary/70 text-white font-semibold transition ${page === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/90'}`}
//             >
//               ← Previous
//             </button>
//             <span>Page {page} of {totalPages}</span>
//             <button
//               disabled={page === totalPages}
//               onClick={() => setPage(page + 1)}
//               className={`px-4 py-2 rounded-md bg-primary/70 text-white font-semibold transition ${page === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/90'}`}
//             >
//               Next →
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProfilesPage;



// import React, { useEffect, useState } from 'react';
// import { Eye, Pencil, Trash2 } from 'lucide-react'; // אייקונים!

// export type Profile = {
//   id: string;
//   full_name: string;
//   role_description: string;
//   country_region: string;
//   value_sentence: string;
//   keywords: string[];
//   profile_image_url?: string;
// };

// const LoadingDots: React.FC = () => (
//   <div className="flex justify-center items-center gap-3 py-10">
//     {[0, 1, 2].map((i) => (
//       <span key={i} className="dot" style={{ animationDelay: `${i * 0.3}s` }} />
//     ))}
//     <style>{`
//       .dot {
//         width: 12px;
//         height: 12px;
//         background-color: white;
//         border-radius: 50%;
//         transform: scale(1);
//         animation: pulseScale 1.2s infinite ease-in-out;
//       }
//       @keyframes pulseScale {
//         0%, 100% {
//           transform: scale(0.8);
//           opacity: 0.3;
//         }
//         50% {
//           transform: scale(1.8);
//           opacity: 1;
//         }
//       }
//     `}</style>
//   </div>
// );

// const ProfilesPage: React.FC = () => {
//   const [profiles, setProfiles] = useState<Profile[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState('');
//   const [page, setPage] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);
//   const pageSize = 5;

//   const fetchProfiles = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`/api/profile-search/search?q=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`);
//       const json = await res.json();
//       setProfiles(json.data.profiles);
//       setTotalCount(json.data.total_count);
//     } catch (error) {
//       console.error('Error fetching profiles:', error);
//       setProfiles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfiles();
//   }, [page]);

//   const handleSearch = () => {
//     setPage(1);
//     fetchProfiles();
//   };

//   const totalPages = Math.ceil(totalCount / pageSize);

//   if (loading) return <LoadingDots />;

//   return (
//     <div className="min-h-screen bg-card/80 text-white px-6 py-10">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-bold text-primary mb-10 text-center">Profiles Directory</h1>

//         <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-md mx-auto">
//           <input
//             type="text"
//             placeholder="Search by name..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//             className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
//           />
//           <button
//             onClick={handleSearch}
//             className="bg-primary hover:bg-primary/90 rounded-md px-6 py-2 font-semibold transition"
//           >
//             Search
//           </button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {profiles.length === 0 ? (
//             <p className="col-span-full text-center text-gray-400">No matching profiles found.</p>
//           ) : (
//             profiles.map((p) => (
//               <div
//                 key={p.id}
//                 className="border border-primary/20 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow bg-card text-white flex flex-col"
//               >
//                 <h2 className="text-xl font-semibold mb-2 text-primary break-words">{p.full_name}</h2>
//                 <p className="italic text-sm text-gray-300 mb-2">{p.role_description}</p>
//                 <p className="text-sm text-gray-400 mb-1">
//                   <strong className="text-white">Location:</strong> {p.country_region}
//                 </p>
//                 <p className="text-base text-gray-200 mb-3 whitespace-pre-wrap break-words">
//                   {p.value_sentence}
//                 </p>

//                 {p.keywords.length > 0 && (
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {p.keywords.map((k) => (
//                       <span
//                         key={k}
//                         className="inline-block bg-primary/20 text-primary px-2 py-1 rounded-md text-xs"
//                       >
//                         {k}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 <div className="flex justify-between mt-auto mb-4">
//                   <button
//                     title="View"
//                     className="text-white bg-white/10 border border-white/30 rounded px-3 py-1 hover:bg-white/20 transition flex items-center gap-1 text-sm"
//                     onClick={() => {}}
//                   >
//                     <Eye size={16} />
//                     View
//                   </button>
//                   <button
//                     title="Edit"
//                     className="text-white bg-white/10 border border-white/30 rounded px-3 py-1 hover:bg-white/20 transition flex items-center gap-1 text-sm"
//                     onClick={() => {}}
//                   >
//                     <Pencil size={16} />
//                     Edit
//                   </button>
//                   <button
//                     title="Delete"
//                     className="text-white bg-red-600/70 border border-red-400 rounded px-3 py-1 hover:bg-red-700 transition flex items-center gap-1 text-sm"
//                     onClick={() => {}}
//                   >
//                     <Trash2 size={16} />
//                     Delete
//                   </button>
//                 </div>

//                 {p.profile_image_url && (
//                   <img
//                     src={p.profile_image_url}
//                     alt={`${p.full_name} profile`}
//                     loading="lazy"
//                     className="w-full h-48 object-cover rounded-lg shadow-md"
//                   />
//                 )}
//               </div>
//             ))
//           )}
//         </div>

//         {totalPages > 1 && (
//           <div className="mt-10 flex justify-center items-center gap-4">
//             <button
//               disabled={page === 1}
//               onClick={() => setPage(page - 1)}
//               className={`px-4 py-2 rounded-md bg-primary/70 text-white font-semibold transition ${page === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/90'}`}
//             >
//               ← Previous
//             </button>
//             <span>Page {page} of {totalPages}</span>
//             <button
//               disabled={page === totalPages}
//               onClick={() => setPage(page + 1)}
//               className={`px-4 py-2 rounded-md bg-primary/70 text-white font-semibold transition ${page === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/90'}`}
//             >
//               Next →
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProfilesPage;



// import React, { useEffect, useRef, useState, useCallback } from 'react';
// import { Eye, Pencil, Trash2 } from 'lucide-react';

// export type Profile = {
//   id: string;
//   full_name: string;
//   role_description: string;
//   country_region: string;
//   value_sentence: string;
//   keywords: string[];
//   profile_image_url?: string;
// };

// const LoadingDots: React.FC = () => (
//   <div className="flex justify-center items-center gap-3 py-10">
//     {[0, 1, 2].map((i) => (
//       <span key={i} className="dot" style={{ animationDelay: `${i * 0.3}s` }} />
//     ))}
//     <style>{`
//       .dot {
//         width: 12px;
//         height: 12px;
//         background-color: white;
//         border-radius: 50%;
//         transform: scale(1);
//         animation: pulseScale 1.2s infinite ease-in-out;
//       }
//       @keyframes pulseScale {
//         0%, 100% {
//           transform: scale(0.8);
//           opacity: 0.3;
//         }
//         50% {
//           transform: scale(1.8);
//           opacity: 1;
//         }
//       }
//     `}</style>
//   </div>
// );

// const ProfilesPage: React.FC = () => {
//   const [profiles, setProfiles] = useState<Profile[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [query, setQuery] = useState('');
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const pageSize = 6;

//   const observer = useRef<IntersectionObserver | null>(null);
//   const lastProfileRef = useCallback(
//     (node: HTMLDivElement | null) => {
//       if (loading) return;
//       if (observer.current) observer.current.disconnect();

//       observer.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting && hasMore) {
//           setPage((prev) => prev + 1);
//         }
//       });

//       if (node) observer.current.observe(node);
//     },
//     [loading, hasMore]
//   );

//   const fetchProfiles = async (pageToLoad: number) => {
//     setLoading(true);
//     try {
//       const res = await fetch(`/api/profile-search/search?q=${encodeURIComponent(query)}&page=${pageToLoad}&pageSize=${pageSize}`);
//       const json = await res.json();

//       if (pageToLoad === 1) {
//         setProfiles(json.data.profiles);
//       } else {
//         setProfiles((prev) => [...prev, ...json.data.profiles]);
//       }

//       if (json.data.profiles.length < pageSize) {
//         setHasMore(false);
//       }
//     } catch (error) {
//       console.error('Error fetching profiles:', error);
//       if (pageToLoad === 1) setProfiles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfiles(page);
//   }, [page]);

//   const handleSearch = () => {
//     setPage(1);
//     setHasMore(true);
//     fetchProfiles(1);
//   };

//   return (
//     <div className="min-h-screen bg-card/80 text-white px-6 py-10">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-bold text-primary mb-10 text-center">Profiles Directory</h1>

//         <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-md mx-auto">
//           <input
//             type="text"
//             placeholder="Search by name..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//             className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
//           />
//           <button
//             onClick={handleSearch}
//             className="bg-primary hover:bg-primary/90 rounded-md px-6 py-2 font-semibold transition"
//           >
//             Search
//           </button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {profiles.map((p, i) => {
//             const isLast = i === profiles.length - 1;
//             return (
//               <div
//                 ref={isLast ? lastProfileRef : null}
//                 key={p.id}
//                 className="border border-primary/20 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow bg-card text-white flex flex-col"
//               >
//                 <h2 className="text-xl font-semibold mb-2 text-primary break-words">{p.full_name}</h2>
//                 <p className="italic text-sm text-gray-300 mb-2">{p.role_description}</p>
//                 <p className="text-sm text-gray-400 mb-1">
//                   <strong className="text-white">Location:</strong> {p.country_region}
//                 </p>
//                 <p className="text-base text-gray-200 mb-3 whitespace-pre-wrap break-words">
//                   {p.value_sentence}
//                 </p>

//                 {p.keywords.length > 0 && (
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {p.keywords.map((k) => (
//                       <span
//                         key={k}
//                         className="inline-block bg-primary/20 text-primary px-2 py-1 rounded-md text-xs"
//                       >
//                         {k}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 <div className="flex justify-between mt-auto mb-4">
//                   <button
//                     title="View"
//                     className="text-white bg-white/10 border border-white/30 rounded p-2 hover:bg-white/20 transition"
//                     onClick={() => {}}
//                   >
//                     <Eye size={18} />
//                   </button>
//                   <button
//                     title="Edit"
//                     className="text-white bg-white/10 border border-white/30 rounded p-2 hover:bg-white/20 transition"
//                     onClick={() => {}}
//                   >
//                     <Pencil size={18} />
//                   </button>
//                   <button
//                     title="Delete"
//                     className="text-white bg-red-600/70 border border-red-400 rounded p-2 hover:bg-red-700 transition"
//                     onClick={() => {}}
//                   >
//                     <Trash2 size={18} />
//                   </button>
//                 </div>

//                 {p.profile_image_url && (
//                   <img
//                     src={p.profile_image_url}
//                     alt={`${p.full_name} profile`}
//                     loading="lazy"
//                     className="w-full h-48 object-cover rounded-lg shadow-md"
//                   />
//                 )}
//               </div>
//             );
//           })}
//         </div>

//         {loading && <LoadingDots />}
//       </div>
//     </div>
//   );
// };

// export default ProfilesPage;



//פתרון בעיה רינדון
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';

export type Profile = {
  id: string;
  full_name: string;
  role_description: string;
  country_region: string;
  value_sentence: string;
  keywords: string[];
  profile_image_url?: string;
};

const LoadingDots: React.FC = () => (
  <div className="flex justify-center items-center gap-3 py-10">
    {[0, 1, 2].map((i) => (
      <span key={i} className="dot" style={{ animationDelay: `${i * 0.3}s` }} />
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
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 6;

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
      const res = await fetch(`/api/profile-search/search?q=${encodeURIComponent(query)}&page=${pageToLoad}&pageSize=${pageSize}`);
      const json = await res.json();

      if (pageToLoad === 1) {
        setProfiles(json.data.profiles);
      } else {
        setProfiles((prev) => [...prev, ...json.data.profiles]);
      }

      if (json.data.profiles.length < pageSize) {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error fetching profiles:', error);
      if (pageToLoad === 1) setProfiles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles(page);
  }, [page]);

  const handleSearch = () => {
    setPage(1);
    setHasMore(true);
    fetchProfiles(1);
  };

  return (
    <div className="min-h-screen bg-card/80 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-10 text-center">Profiles Directory</h1>

        <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 rounded-md px-4 py-2 border border-primary bg-background text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={handleSearch}
            className="bg-primary hover:bg-primary/90 rounded-md px-6 py-2 font-semibold transition"
          >
            Search
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((p, i) => {
            const isLast = i === profiles.length - 1;
            return (
              <div
                ref={isLast ? lastProfileRef : null}
                key={`${p.id}-${i}`} // שימוש ב-key ייחודי גם עם אינדקס
                className="border border-primary/20 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow bg-card text-white flex flex-col"
              >
                <h2 className="text-xl font-semibold mb-2 text-primary break-words">{p.full_name}</h2>
                <p className="italic text-sm text-gray-300 mb-2">{p.role_description}</p>
                <p className="text-sm text-gray-400 mb-1">
                  <strong className="text-white">Location:</strong> {p.country_region}
                </p>
                <p className="text-base text-gray-200 mb-3 whitespace-pre-wrap break-words">
                  {p.value_sentence}
                </p>

                {p.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.keywords.map((k, idx) => (
                      <span
                        key={`${k}-${idx}`} // שימוש ב-key ייחודי למילות מפתח
                        className="inline-block bg-primary/20 text-primary px-2 py-1 rounded-md text-xs"
                      >
                        {k}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex justify-between mt-auto mb-4">
                  <button
                    title="View"
                    className="text-white bg-white/10 border border-white/30 rounded p-2 hover:bg-white/20 transition"
                    onClick={() => {}}
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    title="Edit"
                    className="text-white bg-white/10 border border-white/30 rounded p-2 hover:bg-white/20 transition"
                    onClick={() => {}}
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    title="Delete"
                    className="text-white bg-red-600/70 border border-red-400 rounded p-2 hover:bg-red-700 transition"
                    onClick={() => {}}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {p.profile_image_url && (
                  <img
                    src={p.profile_image_url}
                    alt={`${p.full_name} profile`}
                    loading="lazy"
                    className="w-full h-48 object-cover rounded-lg shadow-md"
                  />
                )}
              </div>
            );
          })}
        </div>

        {loading && <LoadingDots />}
      </div>
    </div>
  );
};

export default ProfilesPage;
