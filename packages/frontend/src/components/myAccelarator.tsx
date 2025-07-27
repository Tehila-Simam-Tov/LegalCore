import { useCallback, useEffect, useState } from "react";
import Calendar from "./calendar/MeetingsInCalendar";
import EventModal from "./EventModal";
import { EventRegistration } from "@base-project/shared/src/models/EventRegistration";
import { CohortEvent } from "@base-project/shared/src/models/CohortEvent";
import axios from "axios";
import { Button } from "./UI/Button/button";
import { useNavigate } from "react-router-dom";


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


export const MyAccelarator = () => {
    const [isModalOpen, setModalOpen] = useState<boolean>(false);
    // const [date, setDate] = useState<Date>(new Date());
    // const [registrations, setRegistrations] = useState<EventRegistration[] | null>(null);
    const [events, setEvents] = useState<CohortEvent[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isOpenCalendar, setOpenCalendar] = useState<boolean>(false);
    const [event, setEvent] = useState<CohortEvent[] | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    const openModal = () => setModalOpen(true);
    const closeModal = (updatedEvents:CohortEvent[]) => {
        setModalOpen(false); 
        setEvent(null);
        setEvents(updatedEvents)
    };

    const fetchRegistrations = async () => {
        setLoading(true);
        try {
            const userId = localStorage.getItem('userId');
            const response = await axios.get(`http://localhost:3001/api/eventsregistration/getbyuserid/${userId}`);
            // setRegistrations(response.data);
            return response.data;
        } catch (err) {
            setError('Failed to fetch the events. Please try again later.');
            // alert('Error: ' + err);
            console.log('Error: ' + err);
        } finally {
            setLoading(false);
        }
    }

    // const fetchMeetings = async () => {
    //     try {
    //         const registrations = await fetchRegistrations();
    //         if (registrations) {
    //             const promises = registrations.map(async (event: EventRegistration) => {
    //                 const eventId = event.eventId;
    //                 // if (events) {
    //                 const response = await axios.get(`http://localhost:3001/api/cohortevent/getbyid/${eventId}`);
    //                 return response.data;
    //                 // }
    //             });
    //             //         setData(data => [...(data || []), ...results.filter(d => d != null)]);
    //             const results = await Promise.all(promises);
    //             // setEvents(data => [...(data || []), ...results.filter(d => d != null)]);
    //             setEvents(results.filter(d => d != null));
    //         }
    //     } catch (error) {
    //         setError('Failed to fetch the events. Please try again later.');
    //         console.log("Error:" + error);
    //     }
    // }

    const fetchMeetings = useCallback(async () => {
    try {
        const registrations = await fetchRegistrations();
        if (registrations) {
            const promises = registrations.map(async (event: EventRegistration) => {
                const eventId = event.eventId;
                const response = await axios.get(`http://localhost:3001/api/cohortevent/getbyid/${eventId}`);
                return response.data;
            });
            const results = await Promise.all(promises);
            setEvents(results.filter(d => d != null));
        }
        } catch (error) {
            setError('Failed to fetch the events. Please try again later.');
            console.log("Error:" + error);
        }
    }, []);


    useEffect(() => {
        // const userId = localStorage.getItem('userId');
        // if (!userId) {
        //     alert('You are in the site as a geust. Please log in');
        //     return;
        // }

        // if (events?.length === 0) {
        //     fetchMeetings();
        //     setOpenCalendar(true);
        // }
        const userId = localStorage.getItem('userId');
        if (!userId) {
            // alert('You are in the site as a geust. Please log in');
            return;
        }
        // alert('👍');

        // if (events?.length === 0 || events == null) {
        if ( events == null) {
            fetchMeetings();
            setOpenCalendar(true);
        }
        // if (events == null || events.length === 0) {
        //     if (localStorage.getItem('userId') == null || localStorage.getItem('userId') === '') {
        //         alert('You are in the site as a geust. Please log in');
        //     } else {
        //         alert('👍');
        //         fetchMeetings();
        //         setOpenCalendar(true);
        //     }
        // }
    }, [events, events?.length,fetchMeetings,isModalOpen])

    // const onDateSelect1 = (date: Date | { start: Date, end: Date }) => {
    //     alert(date instanceof Date ? "Selected date:" + date : "Selected date:" + date.start + ", " + date.end); // Handle the selected date here
    //     if (date instanceof Date || date == null)
    //         setDate(date);
    //     if (events)
    //         for (let i = 0; i < events?.length; i++) {
    //             const eventStartTime = events.at(i)?.startTime;
    //             // בדוק אם eventStartTime קיים ושהוא מופע של Date
    //             if (date instanceof Date && eventStartTime instanceof Date && date.getDate() === eventStartTime.getDate()) {
    //                 setEvent(events[i]);
    //             }
    //         }
    //     openModal();
    // }

    const goBack = () => {
        navigate('/accelerator');
    }

    const onDateSelect = (date: Date | { start: Date, end: Date }) => {
        // alert("Selected date:" + date); // Handle the selected date here
        // if (date instanceof Date || date == null)
        //     setDate(date);
        let c: number = 0;
        setEvent(null);
        debugger
        if (events)
            for (let i = 0; i < events?.length; i++) {
                // const eventStartTIme = events.at(i)?.startTime;
                const newDate = new Date(events[i].startTime)
                // alert(JSON.stringify(events[i]))
                if (date instanceof Date &&
                    date.getDate() === newDate.getDate() &&
                    date.getMonth() === newDate.getMonth() &&
                    date.getFullYear() === newDate.getFullYear()) {
                    c++;
                    setEvent(event => event ? [...event, events[i]] : [events[i]]);
                }
                if (c === 0) {
                    setEvent(null);
                }
            }
        openModal();
    }
    if (error) return <div>Error: {error}</div>
    if(loading) return <LoadingDots></LoadingDots>

    return <>
        <div className="container mx-auto max-w-4xl">
            <Button onClick={() => goBack()} >
                {/* <span style="color: white; font-size: 24px;">&larr;</span> */}
                {/* <span style={{ color: "white", fontSize: "24px" }}>&larr;</span> */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 18L9 12L15 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </Button>
            <div className="text-center mb-16">
                <p className="text-xl text-muted-foreground">
                    Meetings schedule for the next 30 days
                </p>
            </div>

            {isOpenCalendar ? (
                <div>
                    <Calendar onDateSelect={onDateSelect} events={events} />

                </div>) : (
                <div>
                    Sorry...
                </div>
            )}
            {event != null &&
                <EventModal isOpen={isModalOpen} onClose={closeModal} content={event} />
            }
        </div>
    </>
}

// export default MyAccelarator;