// import axios from 'axios';
// import { useEffect, useState } from 'react';
// function MeetingComponent() {
//     const [currentMeeting, setCurrentMeeting] = useState({
//         title: '',
//         start_time: '',
//         end_time: '',
//         zoom_join_url: '',
//         zoom_password: '',
//         description: '',
//     });
//     const token = localStorage.getItem('jwtToken'); // קבלת הטוקן מה־localStorage
//     useEffect(() => {

//         // if (currentMeeting && new Date(currentMeeting.end_time) < new Date()) {
//         axios.post(`http://localhost:3001/api/zoom/`, {}, {
//             // headers: {
//             //     Authorization: `Bearer ${token}`,
//             // },
//         })
//             .then(response => {
//                 const nextMeeting = response.data.data;
//                 const now = new Date();
//                 console.log('nextMeeting', nextMeeting);
//                 // if (!currentMeeting || now >= new Date(currentMeeting.end_time)) {
//                     setCurrentMeeting({ ...nextMeeting });
//                 // }
//             })
//             .catch(error => {
//                 console.error('בעיה בקבלת הפגישה:', error);
//             });
//         // }
//     }, []);
//     return (
//         <>
//             {currentMeeting && Object.values(currentMeeting).some(value => value !== null && value !== undefined && value !== '') ?
//                 (
//                     <div>
//                         <h2>הפגישה הבאה:</h2>
//                         {currentMeeting.title && <p> Title{currentMeeting.title}</p>}
//                         {currentMeeting.start_time && <p>{currentMeeting.start_time} Start time of Meeting</p>}
//                         {currentMeeting.end_time && <p>{currentMeeting.end_time}</p>}
//                         {currentMeeting.description && <p>{currentMeeting.description}</p>}
//                         {currentMeeting.zoom_join_url &&
//                             <button onClick={() => window.open(currentMeeting.zoom_join_url, '_blank')}>join the meeting</button>
//                         }                    </div>
//                 ) : (
//                     <div>
//                         <h2>אין פגישה להצגה כרגע</h2>
//                     </div>
//                 )
//             }

//         </>
//     );
// }

// export default MeetingComponent;
import axios from 'axios';
import { useEffect, useState } from 'react';


interface Meeting {
  title: string;
  start_time: string;
  end_time: string;
  zoom_join_url: string;
  zoom_password: string;
  description: string;
}

function MeetingComponent() {
  const [currentMeeting, setCurrentMeeting] = useState<Meeting | null>(null);

  const token = localStorage.getItem('jwtToken');
  const getNextMeeting = () => {
    axios
      .post(
        'http://localhost:3001/api/zoom/',
        {},
        {
          // headers: {
          //   Authorization: `Bearer ${token}`,
          // },
        }
      )
      .then((response) => {
        const nextMeeting: Meeting = response.data.data;
        if (nextMeeting) {
          setCurrentMeeting(nextMeeting);
        }
      })
      .catch((error) => {
        console.error('בעיה בקבלת הפגישה:', error);
      });
  }

  useEffect(() => {

  }, []);

  const hasMeeting =
    currentMeeting &&
    Object.values(currentMeeting).some((value) => value !== null && value !== '');

  return (
    
    <div style={styles.container}>
      <button style={styles.button} onClick={getNextMeeting} > next meeting</button>
      {hasMeeting ? (
        <div style={styles.card}>
          <h2 style={styles.header}>📅 next Meeting</h2>

          {currentMeeting?.title && <p><strong>title:</strong> {currentMeeting.title}</p>}
          {currentMeeting?.start_time && <p><strong>start:</strong> {formatDate(currentMeeting.start_time)}</p>}
          {currentMeeting?.end_time && <p><strong>end:</strong> {formatDate(currentMeeting.end_time)}</p>}
          {currentMeeting?.description && <p><strong>description:</strong> {currentMeeting.description}</p>}

          {currentMeeting?.zoom_join_url && (
            <button
              onClick={() => window.open(currentMeeting.zoom_join_url, '_blank')}
              style={styles.button}
            >
              join the meeting
            </button>
          )}
        </div>
      ) : (
        <div style={styles.card}>
          <h2 style={styles.header}>click "next meeting" to see the next meeting</h2>
        </div>
      )}
    </div>
  );
}

// 🕒 עיבוד תאריך
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleString('he-IL', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// 🎨 עיצוב
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '2rem',
    fontFamily: 'sans-serif',
    direction: 'ltr',
    textAlign: 'left',
    color: '#222',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: '1.5rem',
    borderRadius: '8px',
    maxWidth: '500px',
    margin: '0 auto',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  header: {
    marginBottom: '1rem',
    color: '#333',
  },
  button: {
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    alignItems: 'center',
  },
};

export default MeetingComponent;
