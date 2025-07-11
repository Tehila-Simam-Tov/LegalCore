import axios from 'axios';
import { useEffect, useState } from 'react';
import { Button } from '../tempSH/button';
import { useEvents, Meeting } from '../contexts/EventContext';



function MeetingComponent() {

  const allEvents: Meeting[] = useEvents().allEvents;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [currentMeeting, setCurrentMeeting] = useState<Meeting>(allEvents[currentIndex]);
  const [isButtonEnabled, setButtonEnabled] = useState<boolean>(false);

  const getNextMeeting = () => {
    debugger
    setCurrentIndex(() => currentIndex + 1);
    setCurrentMeeting({ ...allEvents[currentIndex] });
  }
  useEffect(() => {
    const checkMeetingTime = () => {
      const now = new Date();
      const startTime = new Date(currentMeeting.start_time);
      const oneHourBefore = new Date(startTime.getTime() - 60 * 60 * 1000); // שעה לפני

      setButtonEnabled(now >= oneHourBefore);
    };

    checkMeetingTime();

    // בדוק שוב כל 60 שניות
    const interval = setInterval(checkMeetingTime, 60000);
    return () => clearInterval(interval);
  }, [currentMeeting.start_time]);


  const hasMeeting =
    currentMeeting &&
    Object.values(currentMeeting).some((value) => value !== null && value !== '');
  return (
    <div style={styles.container}>
      <Button variant="ghost" className="text-foreground transition-colors" onClick={() => getNextMeeting()}>
        Next Meeting
      </Button>
      {/* <button style={styles.narrowButton} onClick={getNextMeeting}>Next Meeting</button> */}
      {hasMeeting ? (
        <div style={styles.card}>
          <h2 style={styles.header}>📅 Next Meeting</h2>
          {currentMeeting?.title && <p><strong>Title:</strong> {currentMeeting.title}</p>}
          {currentMeeting?.start_time && <p><strong>Start:</strong> {formatDate(currentMeeting.start_time)}</p>}
          {currentMeeting?.end_time && <p><strong>End:</strong> {formatDate(currentMeeting.end_time)}</p>}
          {currentMeeting?.description && <p><strong>Description:</strong> {currentMeeting.description}</p>}
          {currentMeeting?.zoom_join_url && (

            <Button
              onClick={() => window.open(currentMeeting.zoom_join_url, '_blank')}
              variant="ghost" className="text-foreground transition-colors"
              disabled={!isButtonEnabled}
            >
              Join the Meeting

            </Button>
          )}
        </div>
      ) : (
        <div style={styles.card}>
          <h2 style={styles.header}>Click "Next Meeting" to see the next meeting</h2>
        </div>
      )}
    </div>
  );
}

// Date formatting function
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

// Styles
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '2rem',
    fontFamily: 'sans-serif',
    direction: 'ltr',
    textAlign: 'left',
    color: '#FFFFFF',
    backgroundColor: '#003366',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#003366',
    color: '#FFFFFF',
    border: '1px solid #FF69B4',
    borderRadius: '8px',
    maxWidth: '500px',
    margin: '0 auto',
    padding: '1.5rem',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
  },
  header: {
    marginBottom: '1rem',
    color: '#FF69B4',
  },
  narrowButton: {
    marginTop: '1rem',
    padding: '0.5rem 1rem', // Adjusted padding for a narrower button
    backgroundColor: '#FF69B4',
    color: '#fff',
    border: '1px solid #FF69B4',
    borderRadius: '6px',
    cursor: 'pointer',
    width: 'auto', // Set to auto for a narrower fixed width
  },
  button: {
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#FF69B4',
    color: '#fff',
    border: '1px solid #FF69B4',
    borderRadius: '6px',
    cursor: 'pointer',
    width: '100%', // Full width for buttons
  },
};

export default MeetingComponent;

