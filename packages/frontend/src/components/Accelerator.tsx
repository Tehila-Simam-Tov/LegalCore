import React, { useEffect, useState } from 'react';
import { Button } from '../tempSH/button';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Meeting, useEvents } from '../contexts/EventContext';
import EventModal from '../features/event/EventModal';

// פונקציה של פורמט של שעה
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
const Acclerator = () => {
    const [isModalOpen, setModalOpen] = useState(false);
    const [currentMeeting, setCurrentMeeting] = useState<Meeting | null>(null);//פגישה נוכחית
    const token = localStorage.getItem('jwtToken');//טוקן לאימות המשתמש הנוכחי
    const allEvents: Meeting[] = useEvents().allEvents;//שליפה מהקונטקסט
    const setallEvents = useEvents().setAllEvents;

    const getNextMeetings = () => {
        axios.post('http://localhost:3001/api/zoom/All', {}, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
            .then((response) => {
                const events: Meeting[] = response.data.data;
                setallEvents(events);//מעדכן את הקונטקסט של כל האירועים
                const nextMeeting = events[0];
                if (nextMeeting) {
                    setCurrentMeeting(nextMeeting);
                }
            })
            .catch((error) => {
                console.error('Error fetching the meeting:', error);
            });
    };

    useEffect(() => {

        getNextMeetings(); // הפונקציה שלך שתרצה להפעיל

        const now = new Date();
        const midnight = new Date();
        midnight.setHours(24, 0, 0, 0); // הגדרת הזמן ל-12 בלילה של היום הבא

        const timeUntilMidnight = midnight.getTime() - now.getTime();

        // טוען את הפונקציה ב-12 בלילה של היום
        const timerId = setTimeout(() => {
            getNextMeetings(); // הפונקציה שלך שתרצה להפעיל
            const intervalId = setInterval(getNextMeetings, 24 * 60 * 60 * 1000); // כל 24 שעות

            // פונקציית ניקוי שתנקה את ה-interval
            return () => clearInterval(intervalId);
        }, timeUntilMidnight);

        return () => {
            clearTimeout(timerId); // לנקות את ה-timer
        };
    }, []);

    return (
        <>
            <div style={containerStyle}>
                <div style={cardStyle}>
                    <h1 style={{ color: 'hsl(var(--primary))' }}>Next Meeting Information</h1>
                    {currentMeeting ? (
                        <>
                            <h3 style={{ color: 'hsl(var(--primary))' }}>Title: </h3>
                            <p style={{ color: 'white' }}>{currentMeeting.title}</p>
                            <h3 style={{ color: 'hsl(var(--primary))' }}>Start: </h3>
                            <p style={{ color: 'white' }}>{formatDate(currentMeeting.start_time)}</p>
                            <h3 style={{ color: 'hsl(var(--primary))' }}>End: </h3>
                            <p style={{ color: 'white' }}>{formatDate(currentMeeting.end_time)}</p>
                            <h3 style={{ color: 'hsl(var(--primary))' }}>Description: </h3>
                            <p style={{ color: 'white' }}>{currentMeeting.description}</p>
                            <Link to="/zoom" state={{ allEvents: allEvents }}>
                                <Button variant="ghost" className="text-foreground transition-colors">
                                    Join live Meeting (Via Zoom Api)
                                </Button>
                            </Link>
                        </>
                    ) : (
                        <h3 style={{ color: 'white' }}>No upcoming meetings found.</h3>
                    )}
                </div>
                <div style={cardStyle}>
                    <h1 style={{ color: 'hsl(var(--primary))' }}>Upcoming & Past Cohorts</h1>
                    <h3 style={{ color: 'white' }}>Explore future opportunities or catch up on previous sessions</h3>
                    <h3 style={{ color: 'white' }}>Fall 2025: Blockchain for Legal Transparency (Applications Open Soon)</h3>
                    <h3 style={{ color: 'white' }}>Winter 2024: Community Mediation Technologies (View Recordings)</h3>
                    <h3 style={{ color: 'white' }}>Spring 2024: Regulatory Sandboxes in Justicetech (View Recordings)</h3>
                    <Link to="/">
                        <Button variant="ghost" className="text-foreground transition-colors">
                            📆 View Cohort Schedule
                        </Button>
                    </Link>
                    <br />
                    {/* <Link to="/"> */}
                        <Button variant="ghost" className="text-foreground transition-colors" onClick={() => setModalOpen(true)}>
                            Access Past Recordings
                        </Button>
                    {/* </Link> */}
                </div>
            {isModalOpen&&<EventModal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
            />}
            </div>
        </>
    );
}

const cardStyle = {
    backgroundColor: 'hsl(var(--background))',
    color: 'hsl(var(--primary))',
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '20px',
    width: '500px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
};
//עיצוב
    const containerStyle = {
        display: 'flex',
        justifyContent: 'space-around',
        margin: '20px',
    };


export default Acclerator;

