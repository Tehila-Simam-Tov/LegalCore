import React from 'react';
import { Link } from 'react-router-dom';

const KnowledgeHubIndex: React.FC = () => {
  console.log('KnowledgeHubIndex component is rendering');
  
  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: '20px',
      backgroundColor: '#fff',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#007cba', marginBottom: '20px' }}>Knowledge Hub</h1>
      <p style={{ fontSize: '18px', marginBottom: '30px' }}>
        Welcome to the Knowledge Hub. Here you can create, edit, and manage content with an advanced tagging system.
      </p>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px', 
        marginTop: '30px' 
      }}>
        
        {/* Create Content */}
        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '8px', 
          padding: '20px', 
          textAlign: 'center',
          backgroundColor: '#f9f9f9'
        }}>
          <h3>Create New Content</h3>
          <p>Create new content with tags, title and description</p>
          <Link 
            to="/knowledge-hub/create" 
            style={{ 
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#007cba',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '10px'
            }}
          >
            Create New Content
          </Link>
        </div>

        {/* Rich Text Editor */}
        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '8px', 
          padding: '20px', 
          textAlign: 'center',
          backgroundColor: '#f9f9f9'
        }}>
          <h3>Rich Text Editor</h3>
          <p>Advanced editor for writing content with formatting options</p>
          <Link 
            to="/knowledge-hub/editor" 
            style={{ 
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '10px'
            }}
          >
            Open Editor
          </Link>
        </div>

        {/* Tag Management (Admin) */}
        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '8px', 
          padding: '20px', 
          textAlign: 'center',
          backgroundColor: '#fff3cd'
        }}>
          <h3>Tag Management (Admin)</h3>
          <p>Admin panel for managing tags, merging and statistics</p>
          <Link 
            to="/admin/tags" 
            style={{ 
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '10px'
            }}
          >
            Admin Panel
          </Link>
          <div style={{ fontSize: '12px', color: '#856404', marginTop: '5px' }}>
            Requires admin permissions
          </div>
        </div>

      </div>

      {/* Additional Information */}
      <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#e7f3ff', borderRadius: '8px' }}>
        <h3>Tag System Features:</h3>
        <ul style={{ textAlign: 'left' }}>
          <li>Real-time tag creation and search</li>
          <li>Popular tag suggestions</li>
          <li>Advanced tag management for admins</li>
          <li>Duplicate tag merging</li>
          <li>Usage statistics</li>
          <li>Bulk operations on multiple content items</li>
          <li>Tag validation during content creation</li>
        </ul>
      </div>
    </div>
  );
};

export default KnowledgeHubIndex;