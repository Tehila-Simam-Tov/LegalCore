// import React, { useEffect, useState } from 'react';
// import {usePastEvents} from '../../hooks/useEvents';
// import { CohortEvent } from '@base-project/shared/src';

// interface Event {
//     id: number;
//     title: string;
//     eventDate: string;
// }

// interface EventModalProps {
//     isOpen: boolean;
//     onClose: () => void;
// }

// const EventModal: React.FC<EventModalProps> = ({ isOpen, onClose }) => {
//     const [events, setEvents] = useState<CohortEvent[]>([]);
//     const {data, loading, error}=usePastEvents();

//     useEffect(() => {
//         debugger
//         if (isOpen&&data) {
//             // fetch(`/api/events/${cohortId}/recent`)
//             //     .then(response => response.json())
//             //     .then(data => setEvents(data))
//             //     .catch(err => console.error(err));
//             debugger
//             setEvents(data)
//         }
//     }, [isOpen]);

//     if (!isOpen) return null;

//     return (
//         <div className="modal">
//             <h2>Recent Events</h2>
//             <button onClick={onClose}>Close</button>
//             <ul>
//                 {events.map(event => (
//                     <li key={event.id}>
//                         {event.title} - {new Date(event.startTime).toLocaleDateString()}
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// };

// export default EventModal;


import React, { useEffect, useState } from 'react';
import './EventModal.css'; // נייבא קובץ CSS לעיצוב
import {usePastEvents} from '../../hooks/useEvents';
import { CohortEvent,Cohort } from '@base-project/shared/src';
import EventDetails from './EventDetails';
import {Button} from '../../components/UI/Button/button'

interface Event {
    id: number;
    title: string;
    eventDate: string;
}

interface EventModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({  isOpen, onClose }) => {
    const [cohort_events, setEvents] = useState<CohortEvent[]|null>([]);
    const [currentCohort, setCurrentCohort]=useState<Cohort|null>(null);
    //   const [events, setEvents] = useState<CohortEvent[] | null>(null);
    const {events,cohort, loading, error}=usePastEvents();
    useEffect(() => {
        if (isOpen&&events&&cohort) {
            setEvents(events);
            setCurrentCohort(cohort);
        }
    }, [isOpen,events,cohort]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className='cohort-content'>
                    <h2 >Recent Events From The Last Month For Cohort:</h2>
                    <p>{cohort?.name}</p>
                    <p>About: {cohort?.description}</p>
                </div>

                <ul>
                    {cohort_events?(cohort_events.map(event => (
                        <li key={event.id}>
                            <EventDetails event={event} />
                        </li>
                    ))):(
                        <p className='cohort-content'>This Cohort Didn't Have Events In The Last Month</p>
                    )}
                </ul>
                <Button variant="default" size="default" onClick={onClose} className='close-button'>Close</Button>
            </div>
            
        </div>
    );
};

export default EventModal;

