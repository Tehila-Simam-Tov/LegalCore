import { CohortEvent } from "@base-project/shared/src/models/CohortEvent";
import React from "react";

interface ModalProps {
    isOpen: boolean,
    onClose: () => void,
    content: CohortEvent[]
}



const EventModal: React.FC<ModalProps> = ({ isOpen, onClose, content }) => {
    const icon = `<svg fill="none" stroke="black" viewBox="0 0 24 24"
     stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-8 h-8">
     <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
</svg>`;

    const cardContainerStyle: React.CSSProperties = {
        display: 'flex',
        flexDirection: 'column', // Stack elements vertically
        gap: '16px', // Space between cards
        width: '100%', // Full width of the modal
    };

    const cardStyle: React.CSSProperties = {
        backgroundColor: '#fff', // White background for cards
        border: '1px solid #ccc', // Light border
        borderRadius: '8px', // Rounded corners
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)', // Subtle shadow for depth
        padding: '16px', // Inner padding
        width: '100%', // Full width for cards
        transition: 'transform 0.2s', // Smooth scale effect on hover
    };

    const titleStyle: React.CSSProperties = {
        fontSize: '1.5em', // Larger title font
        marginBottom: '8px', // Space below title
    };

    const descriptionStyle: React.CSSProperties = {
        marginBottom: '16px', // Space below description
        fontSize: '1em', // Standard font size
    };

    const linkStyle: React.CSSProperties = {
        display: 'inline-block', // Ensure link takes up only as much space as needed
        backgroundColor: '#ff338f', //'#007bff', // Button background color
        color: '#fff', // Button text color
        padding: '10px 15px', // Button padding
        borderRadius: '5px', // Rounded button corners
        textDecoration: 'none', // Remove underline
    };

    const h5Style: React.CSSProperties = {
        fontSize: '1.25em', // Font size for h5
        color: '#6c757d', // Muted foreground color
        marginBottom: '16px', // Space below h5
    };


    if (!isOpen) return null;
    debugger
    return (
        <div style={styles.modal}>
            <div style={styles.modalContent}>
                <span style={styles.close} onClick={onClose}>&times;</span>
                <div style={cardContainerStyle}>
                    {/* <p>זהו תוכן החלונית הקופצת! </p>
                <p>זהו תוכן החלונית הקופצת! </p> */}
                    {/* {content.length === 1 ? (
                        <>
                            <h5 style={h5Style} className="text-xl text-muted-foreground">You have one meeting today:</h5>
                            <div style={cardStyle}>
                                <h3 style={titleStyle}>{content[0].title}</h3>

                            </div>
                            {/* <h5 className="text-xl text-muted-foreground">You have one meeting today:</h5>
                            <p>Title: {content[0].title}</p>
                            <p>Description: {content[0].description}</p>
                            <p><a target="_blank" href={content[0].zoomJoinUrl}>Join meeting now</a></p> */}
                    {/* </> */}
                    {/* ) : ( */}
                    <>
                        {content.length == 1 ?
                            <h5 style={h5Style} className="text-xl text-muted-foreground">You have one meeting today:</h5> :
                            <h5 style={h5Style} className="text-xl text-muted-foreground">You have several meetings today:</h5>
                        }


                        {content.map((e, i) => (
                            <div key={i} style={cardStyle}>
                                <h3 style={titleStyle}>{e.title}</h3>
                                <p style={descriptionStyle}>{e.description}</p>
                                <p style={descriptionStyle}><svg fill="none" stroke="black" viewBox="0 0 24 24"
                                    stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-8 h-8">
                                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg> {new Date(e.startTime).toLocaleString().split(",")[1]} - {new Date(e.endTime).toLocaleString().split(",")[1]}</p>
                                <p><a target="_blank" rel="noopener noreferrer" style={linkStyle} href={e.zoomJoinUrl}>Join meeting now</a></p>
                            </div>
                        ))}
                    </>
                    {/* // )
                    // } */}
                </div>
            </div>
        </div>
    );
};


const styles: { modal: React.CSSProperties; modalContent: React.CSSProperties; close: React.CSSProperties; } = {
    modal: {
        display: 'flex',
        position: 'fixed',
        zIndex: 1,
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        overflow: 'auto',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    modalContent: {
        backgroundColor: '#fefefe',
        margin: '15% auto',
        padding: '20px',
        border: '1px solid #888',
        width: '50%',
        maxHeight: '80%', // Limit the height of the modal content
        overflowY: 'auto', // Enable vertical scrolling
        color: "black"
    },
    close: {
        color: '#aaa',
        float: 'right',
        fontSize: '28px',
        fontWeight: 'bold',
        cursor: 'pointer',
    }
}

export default EventModal;