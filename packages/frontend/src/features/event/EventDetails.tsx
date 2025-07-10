import React from 'react';
import { CohortEvent } from '@base-project/shared/';

interface EventDetailsProps {
    event: CohortEvent
}

const EventDetails: React.FC<EventDetailsProps> = ({ event }) => {
    const styles = {
        container: {
            border: '1px solid #ccc',
            borderRadius: '5px',
            padding: '10px',
            margin: '10px 0',
            backgroundColor: '#f9f9f9',
            color: 'rgb(15 44 77)'
        },
        title: {
            fontSize: '1.5em',
            margin: '0 0 10px 0',
        },
        description: {
            fontStyle: 'italic',
        },
        date: {
            margin: '5px 0',
        },
    };

    return (
        <div style={styles.container}>
            <h3 style={styles.title}>{event.title}</h3>
            <p style={styles.description}><strong>Description:</strong> {event.description}</p>
            <p style={styles.date}><strong>Start Date:</strong> {new Date(event.startTime).toLocaleString()}</p>
            <p style={styles.date}><strong>End Date:</strong> {new Date(event.endTime).toLocaleString()}</p>
        </div>
    )
};

export default EventDetails;
