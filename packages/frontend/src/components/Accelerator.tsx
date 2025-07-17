// import React, { useEffect, useState } from 'react';
// import { Button } from '../tempSH/button';
// import { Link } from 'react-router-dom';
// import axios from 'axios';
// import { Meeting, useEvents } from '../contexts/EventContext';
// import EventModal from '../features/event/EventModal';

// // פונקציה של פורמט של שעה
// function formatDate(dateStr: string): string {
//     const date = new Date(dateStr);
//     return date.toLocaleString('en-US', {
//         weekday: 'short',
//         day: '2-digit',
//         month: '2-digit',
//         hour: '2-digit',
//         minute: '2-digit',
//     });
// }
// const Acclerator = () => {
//     const [isModalOpen, setModalOpen] = useState(false);
//     const [currentMeeting, setCurrentMeeting] = useState<Meeting | null>(null);//פגישה נוכחית
//     const token = localStorage.getItem('jwtToken');//טוקן לאימות המשתמש הנוכחי
//     const allEvents: Meeting[] = useEvents().allEvents;//שליפה מהקונטקסט
//     const setallEvents = useEvents().setAllEvents;

//     const getNextMeetings = () => {
//         axios.post('http://localhost:3001/api/zoom/All', {}, {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//             }
//         })
//             .then((response) => {
//                 const events: Meeting[] = response.data.data;
//                 setallEvents(events);//מעדכן את הקונטקסט של כל האירועים
//                 const nextMeeting = events[0];
//                 if (nextMeeting) {
//                     setCurrentMeeting(nextMeeting);
//                 }
//             })
//             .catch((error) => {
//                 console.error('Error fetching the meeting:', error);
//             });
//     };

//     useEffect(() => {

//         getNextMeetings(); // הפונקציה שלך שתרצה להפעיל

//         const now = new Date();
//         const midnight = new Date();
//         midnight.setHours(24, 0, 0, 0); // הגדרת הזמן ל-12 בלילה של היום הבא

//         const timeUntilMidnight = midnight.getTime() - now.getTime();

//         // טוען את הפונקציה ב-12 בלילה של היום
//         const timerId = setTimeout(() => {
//             getNextMeetings(); // הפונקציה שלך שתרצה להפעיל
//             const intervalId = setInterval(getNextMeetings, 24 * 60 * 60 * 1000); // כל 24 שעות

//             // פונקציית ניקוי שתנקה את ה-interval
//             return () => clearInterval(intervalId);
//         }, timeUntilMidnight);

//         return () => {
//             clearTimeout(timerId); // לנקות את ה-timer
//         };
//     }, []);

//     return (
//         <>
//             <div style={containerStyle}>
//                 <div style={cardStyle}>
//                     <h1 style={{ color: 'hsl(var(--primary))' }}>Next Meeting Information</h1>
//                     {currentMeeting ? (
//                         <>
//                             <h3 style={{ color: 'hsl(var(--primary))' }}>Title: </h3>
//                             <p style={{ color: 'white' }}>{currentMeeting.title}</p>
//                             <h3 style={{ color: 'hsl(var(--primary))' }}>Start: </h3>
//                             <p style={{ color: 'white' }}>{formatDate(currentMeeting.start_time)}</p>
//                             <h3 style={{ color: 'hsl(var(--primary))' }}>End: </h3>
//                             <p style={{ color: 'white' }}>{formatDate(currentMeeting.end_time)}</p>
//                             <h3 style={{ color: 'hsl(var(--primary))' }}>Description: </h3>
//                             <p style={{ color: 'white' }}>{currentMeeting.description}</p>
//                             <Link to="/zoom" state={{ allEvents: allEvents }}>
//                                 <Button variant="ghost" className="text-foreground transition-colors">
//                                     Join live Meeting (Via Zoom Api)
//                                 </Button>
//                             </Link>
//                         </>
//                     ) : (
//                         <h3 style={{ color: 'white' }}>No upcoming meetings found.</h3>
//                     )}
//                 </div>
//                 <div style={cardStyle}>
//                     <h1 style={{ color: 'hsl(var(--primary))' }}>Upcoming & Past Cohorts</h1>
//                     <h3 style={{ color: 'white' }}>Explore future opportunities or catch up on previous sessions</h3>
//                     <h3 style={{ color: 'white' }}>Fall 2025: Blockchain for Legal Transparency (Applications Open Soon)</h3>
//                     <h3 style={{ color: 'white' }}>Winter 2024: Community Mediation Technologies (View Recordings)</h3>
//                     <h3 style={{ color: 'white' }}>Spring 2024: Regulatory Sandboxes in Justicetech (View Recordings)</h3>
//                     <Link to="/">
//                         <Button variant="ghost" className="text-foreground transition-colors">
//                             📆 View Cohort Schedule
//                         </Button>
//                     </Link>
//                     <br />
//                     {/* <Link to="/"> */}
//                         <Button variant="ghost" className="text-foreground transition-colors" onClick={() => setModalOpen(true)}>
//                             Access Past Recordings
//                         </Button>
//                     {/* </Link> */}
//                 </div>
//             {isModalOpen&&<EventModal
//                 isOpen={isModalOpen}
//                 onClose={() => setModalOpen(false)}
//             />}
//             </div>
//         </>
//     );
// }

// const cardStyle = {
//     backgroundColor: 'hsl(var(--background))',
//     color: 'hsl(var(--primary))',
//     border: '1px solid #ccc',
//     borderRadius: '8px',
//     padding: '20px',
//     width: '500px',
//     boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
// };
// //עיצוב
//     const containerStyle = {
//         display: 'flex',
//         justifyContent: 'space-around',
//         margin: '20px',
//     };


// export default Acclerator;



//%%%

// import React, { useEffect, useState } from 'react';
// import { Button } from '../tempSH/button';
// import { Link } from 'react-router-dom';
// import axios from 'axios';
// import { Meeting, useEvents } from '../contexts/EventContext';
// import { FaPlayCircle } from 'react-icons/fa';
// import { FaVideo } from 'react-icons/fa';
// import { FaCalendarAlt  } from 'react-icons/fa';
// import EventModal from '../features/event/EventModal';
// // פונקציה של פורמט של שעה
// function formatDate(dateStr: string): string {
//     const date = new Date(dateStr);
//     return date.toLocaleString('en-US', {
//         weekday: 'short',
//         day: '2-digit',
//         month: '2-digit',
//         hour: '2-digit',
//         minute: '2-digit',
//     });
// }
// const Accelerator = () => {
//         const [isModalOpen, setModalOpen] = useState(false);
//     const [currentMeeting, setCurrentMeeting] = useState<Meeting | null>(null);
//     const token = localStorage.getItem('jwtToken');
//     const allEvents: Meeting[] = useEvents().allEvents;
//     const setallEvents = useEvents().setAllEvents;
// const FaPlayCircleIcon = FaPlayCircle as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
// const FaCalendarAltIcon = FaCalendarAlt as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
//     const getNextMeetings = () => {
//         axios.post('http://localhost:3001/api/zoom/All', {}, {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//             }
//         })
//             .then((response) => {
//                 const events: Meeting[] = response.data.data;
//                 setallEvents(events);//מעדכן את הקונטקסט של כל האירועים
//                 const nextMeeting = events[0];
//                 if (nextMeeting) {
//                     setCurrentMeeting(nextMeeting);
//                 }
//             })
//             .catch((error) => {
//                 console.error('Error fetching the meeting:', error);
//             });
//     };
//     useEffect(() => {
//         getNextMeetings(); // הפונקציה שלך שתרצה להפעיל
//         const now = new Date();
//         const midnight = new Date();
//         midnight.setHours(24, 0, 0, 0); // הגדרת הזמן ל-12 בלילה של היום הבא
//         const timeUntilMidnight = midnight.getTime() - now.getTime();
//         // טוען את הפונקציה ב-12 בלילה של היום
//         const timerId = setTimeout(() => {
//             getNextMeetings(); // הפונקציה שלך שתרצה להפעיל
//             const intervalId = setInterval(getNextMeetings, 24 * 60 * 60 * 1000); // כל 24 שעות
//             // פונקציית ניקוי שתנקה את ה-interval
//             return () => clearInterval(intervalId);
//         }, timeUntilMidnight);
//         return () => {
//             clearTimeout(timerId); // לנקות את ה-timer
//         };
//     }, []);
//     return (
//         <>
//             <div style={containerStyle}>
//                 <div style={cardStyle}>
//                     <h1 style={{ color: 'hsl(var(--primary))' }}>Next Meeting Information</h1>
//                     {currentMeeting ? (
//                         <>
//                             <h3 style={{ color: 'hsl(var(--primary))' }}>Title: </h3>
//                             <p style={{ color: 'white' }}>{currentMeeting.title}</p>
//                             <h3 style={{ color: 'hsl(var(--primary))' }}>Start: </h3>
//                             <p style={{ color: 'white' }}>{formatDate(currentMeeting.start_time)}</p>
//                             <h3 style={{ color: 'hsl(var(--primary))' }}>End: </h3>
//                             <p style={{ color: 'white' }}>{formatDate(currentMeeting.end_time)}</p>
//                             <h3 style={{ color: 'hsl(var(--primary))' }}>Description: </h3>
//                             <p style={{ color: 'white' }}>{currentMeeting.description}</p>
//                             <Link to="/zoom" state={{ allEvents: allEvents }}>
//                                 <Button variant="ghost" className="text-foreground transition-colors">
//                                     Join live Meeting (Via Zoom Api)
//                                 </Button>
//                             </Link>
//                         </>
//                     ) : (
//                         <h3 style={{ color: 'white' }}>No upcoming meetings found.</h3>
//                     )}
//                 </div>
//                 <div style={cardStyle}>
//                     <h1 style={{ color: 'hsl(var(--primary))' }}>Upcoming & Past Cohorts</h1>
//                     <h3 style={{ color: 'white' }}>Explore future opportunities or catch up on previous sessions</h3>
//                     <h3 style={{ color: 'white' }}>Fall 2025: Blockchain for Legal Transparency (Applications Open Soon)</h3>
//                     <h3 style={{ color: 'white' }}>Winter 2024: Community Mediation Technologies (View Recordings)</h3>
//                     <h3 style={{ color: 'white' }}>Spring 2024: Regulatory Sandboxes in Justicetech (View Recordings)</h3>
//                     <Link to="/">
//     <Button variant="ghost" className="w-full py-3 bg-primary text-gray-800 rounded text-center font-semibold">
//         <FaCalendarAltIcon style={{ marginRight: '8px', color: 'white' }} /> View Cohort Schedule
//     </Button>
// </Link>
                   
//      <Button className="w-full py-3 bg-primary text-gray-800 rounded text-center font-semibold" onClick={() => setModalOpen(true)}>
//         <FaPlayCircleIcon style={{ marginRight: '8px',color:'white' }} /> Access Past Recordings
//     </Button>

//                 </div>
//             {isModalOpen&&<EventModal
//                 isOpen={isModalOpen}
//                 onClose={() => setModalOpen(false)}
//             />}
//             </div>
//         </>
//     );
// }
// const cardStyle = {
//     backgroundColor: 'hsl(var(--background))',
//     color: 'hsl(var(--primary))',
//     border: '1px solid #ccc',
//     borderRadius: '8px',
//     padding: '20px',
//     width: '500px',
//     boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
// };
// //עיצוב
//     const containerStyle = {
//         display: 'flex',
//         justifyContent: 'space-around',
//         margin: '20px',
//     };
// export default Accelerator;

import React, { useEffect, useState } from 'react';
import { Button } from '../tempSH/button';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Meeting, useEvents } from '../contexts/EventContext';
import { FaPlayCircle, FaVideo, FaCalendarAlt } from 'react-icons/fa';
import EventModal from '../features/event/EventModal';
import AcceleratorOptions from '../pages/accelerator'
function formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    });
}
const Accelerator = () => {
    const [isModalOpen, setModalOpen] = useState(false);
    const [currentMeeting, setCurrentMeeting] = useState<Meeting | null>(null);
    const token = localStorage.getItem('jwtToken');
    const { allEvents, setAllEvents } = useEvents();
     const FaPlayCircleIcon = FaPlayCircle as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
 const FaCalendarAltIcon = FaCalendarAlt as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
 const FaVideotIcon = FaVideo as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
    const getNextMeetings = () => {
        try{
        axios.post('http://localhost:3001/api/zoom/All', {}, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
            .then((response) => {
                const events: Meeting[] = response.data.data;
                setAllEvents(events);
                const nextMeeting = events[0];
                if (nextMeeting) {
                    setCurrentMeeting(nextMeeting);
                }
            })
            .catch((error) => {
                console.error('Error fetching the meeting:', error);
            });}
            catch (error) {
    console.error('Error fetching the meeting:', error);
            }
    };
    useEffect(() => {
        getNextMeetings();
        const now = new Date();
        const midnight = new Date();
        midnight.setHours(24, 0, 0, 0);
        const timeUntilMidnight = midnight.getTime() - now.getTime();
        const timerId = setTimeout(() => {
            getNextMeetings();
            const intervalId = setInterval(getNextMeetings, 24 * 60 * 60 * 1000);
            return () => clearInterval(intervalId);
        }, timeUntilMidnight);
        return () => clearTimeout(timerId);
    }, []);
    return (
        <>
        <AcceleratorOptions/>
        <div style={containerStyle}>
            <div style={cardStyle}>
                {currentMeeting ? (
                    <>
                        <h1 style={headerStyle}><strong style={boldLabel}>Current Cohort:</strong> {currentMeeting?.title}</h1>

                        <p><strong style={boldLabel}>Focus:</strong>  {currentMeeting.title}</p>
                        <p><strong style={boldLabel}>Next Meeting:</strong> {formatDate(currentMeeting.start_time)}</p>
                        <p><strong style={boldLabel}>Topic:</strong> {currentMeeting.description}</p>
                        <Link to="/zoom" state={{ allEvents }}>
                            <button style={buttonStyle}>
                                <FaVideotIcon style={iconStyle} />
                                Join Live Meeting (Via Zoom API)
                            </button>
                        </Link>
                        <p style={{
                            color: '#ccc',
                            fontSize: '14px',
                            marginTop: '10px',
                            textAlign: 'center', // מרכז את הטקסט
                        }}>
                            Requires Zoom account and API integration for full functionality.
                        </p>
                    </>
                ) : (
                    <h3 style={{ color: 'white' }}>No upcoming meetings found.</h3>
                )}
            </div>
            <div style={cardStyle}>
                <h1 style={headerStyle}>Upcoming & Past Cohorts</h1>
                <p style={paragraphStyle}>Explore future opportunities or catch up on previous sessions</p>
                <p style={paragraphStyle}><strong>Fall 2025:</strong> Blockchain for Legal Transparency (Applications Open Soon)</p>
                <p style={paragraphStyle}><strong>Winter 2024:</strong> Community Mediation Technologies (View Recordings)</p>
                <p style={paragraphStyle}><strong>Spring 2024:</strong> Regulatory Sandboxes in Justicetech (View Recordings)</p>
                <Link to="/">
                    <button style={buttonStyle}>
                        <FaCalendarAltIcon style={iconStyle} />
                        View Cohort Schedule
                    </button>
                </Link>
                <button style={buttonStyle} onClick={() => setModalOpen(true)}>
                    <FaPlayCircleIcon style={iconStyle} />
                    Access Past Recordings
                </button>
            </div>
            {isModalOpen && (
                <EventModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
            )}
        </div>
        </>
    );
};
export default Accelerator;
//
// :art: עיצוב inline
//
const containerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'stretch', // שומר על גובה שווה לשני הדיבים
    gap: '40px',
    margin: '40px',
    padding: '40px',
    borderRadius: '16px',
    flexWrap: 'wrap',
    // ביטול הרקע הכחול:
    // backgroundColor: '#0A2342',
};
const cardStyle: React.CSSProperties = {
    // backgroundColor: '#081C36',
    color: '#FFFFFF',
    border: '2px solid hsl(var(--primary))',

    borderRadius: '12px',
    padding: '30px',
    width: '650px',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.4)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
};
const buttonStyle: React.CSSProperties = {
    backgroundColor: 'hsl(var(--primary))',

    color: '#fff',
    border: 'none',
    padding: '14px 20px',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    width: '100%',
    marginTop: '20px',
    cursor: 'pointer',
};
const headerStyle: React.CSSProperties = {
    color: '#fff',
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
};
const paragraphStyle: React.CSSProperties = {
    color: '#eee',
    marginBottom: '10px',
    fontSize: '16px',
};
const iconStyle: React.CSSProperties = {
    color: 'white',
    fontSize: '18px',
};
const boldLabel: React.CSSProperties = {
    color: '#fff',
    fontWeight: 'bold',
};
