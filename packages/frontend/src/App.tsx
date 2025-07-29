import React, { useState, useEffect } from 'react';
import { Item } from '@base-project/shared';
import { apiService } from './services/api';
import ItemCard from './components/ItemCard';
// import Header from './components/Header';
import './App.css';
import Scroll from './components/UI/Scroll/Scroll'; 
import Draft from './features/content/Draft';
import Home from './pages/Home';
import { FileUpload } from '@mui/icons-material';
import FileUploadButton from './components/UploadFailes';
import UploadFailes from './components/UploadFailes';
import SendEmailButton from './components/sendEmailButton';
import ImageUploader from './components/ImageUploader/ImageUploader';
// import { createClient } from '@supabase/supabase-js'; // הוסיפי שורה זו

// const supabase = createClient(
//   process.env.REACT_APP_SUPABASE_URL!,
//   process.env.REACT_APP_SUPABASE_ANON_KEY!
// );

// import UpdateProfileForm from './services/updateProfile'
// import DeleteProfileForm from './services/deleteProfile'
// import UserList from './components/UserList';
function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>('checking...');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('jwtToken');
      setIsLoggedIn(!!token);
    };
    checkAuth();
    window.addEventListener('storage', checkAuth);
    const interval = setInterval(checkAuth, 500);
    return () => {
      window.removeEventListener('storage', checkAuth);
      clearInterval(interval);
    };
  }, []);
  // const loadItems = async () => {
  //   try {
  //     setLoading(true);
  //     setError(null);
  //     const fetchedItems = await apiService.getItems();
  //     setItems(fetchedItems);
  //   } catch (err) {
  //     setError(err instanceof Error ? err.message : 'Failed to load items');
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  // const checkHealth = async () => {
  //   try {
  //     const health = await apiService.checkHealth();
  //     setHealthStatus(health.success ? 'healthy' : 'unhealthy');
  //   } catch (err) {
  //     setHealthStatus('unhealthy');
  //   }
  // };
  // const handleItemClick = async (item: Item) => {
  //   try {
  //     const fullItem = await apiService.getItem(item.id);
  //     setSelectedItem(fullItem);
  //   } catch (err) {
  //     console.error('Failed to fetch item details:', err);
  //   }
  // };
  const clearSelection = () => {
    setSelectedItem(null);
  };

   
  return (
    <div className="App">
      
      {/* <header className="App-header">
        <h1>Base Project</h1>
        <div style={{ fontSize: '14px', opacity: 0.8 }}>
          Backend Status: <span style={{
            color: healthStatus === 'healthy' ? 'lightgreen' : 'salmon',
            fontWeight: 'bold'
          }}>{healthStatus}</span>
        
        </div>
     {/* <UpdateProfileForm></UpdateProfileForm>
     <DeleteProfileForm></DeleteProfileForm> */}
      {/* </header> } */}

      {/* <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        {selectedItem ? (
          <div>
            <button
              onClick={clearSelection}
              style={{
                marginBottom: '20px',
                padding: '8px 16px',
                backgroundColor: '#007BFF',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              ← Back to Items
            </button>
            <h2>Item Details</h2>
            <ItemCard item={selectedItem} />
                {/* <div style={{ marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '20px' }}><details/></div> }
          </div>
        ) : (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <h2>Items ({items.length})</h2>
              <button
                onClick={loadItems}
                disabled={loading}
                style={{
                  padding: '8px 16px',
                  backgroundColor: loading ? '#ccc' : '#28A745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Loading...' : 'Refresh'}
              </button>
            </div>
            {error && (
              <div style={{
                padding: '12px',
                backgroundColor: '#F8D7DA',
                color: '#721C24',
                border: '1px solid #F5C6CB',
                borderRadius: '4px',
                marginBottom: '20px'
              }}>
                Error: {error}
              </div>
            )}
            {loading ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                Loading items...
              </div>
            ) : items.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '16px'
              }}>
                {items.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onClick={handleItemClick}
                  />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                No items found
              </div>
            )}
          </div>
        )}
      </main>  */}
      {/* <Scroll/> */}
    
      <Home />
      {/* <UserList/> */}
      {/* <UpdateProfileForm/> */}
      {/* <DeleteProfileForm/> */}
      {/* <Header /> */}
      
      {/* <ReportForm /> */}
    </div>
   
  );
}
export default App;

