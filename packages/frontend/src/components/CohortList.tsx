import React, { useEffect, useState } from 'react';
import { Cohort } from '@base-project/shared';
import { apiService } from '../services/api';

function formatDateForDisplay(date: unknown): string {
  if (!date) return '';
  if (typeof date === 'string') return date.slice(0, 10);
  if (date instanceof Date) return date.toISOString().slice(0, 10);
  return '';
}

const CohortUpdateForm = ({
  cohort,
  onSave,
  onCancel,
}: {
  cohort: Cohort;
  onSave: (updated: Cohort) => void;
  onCancel: () => void;
}) => {
  // Ensure startDate is a string in YYYY-MM-DD format
  const formatDate = (date: string | Date) => {
    if (!date) return '';
    if (typeof date === 'string') return date.slice(0, 10);
    // If it's a Date object
    return date.toISOString().slice(0, 10);
  };

  const [name, setName] = useState(cohort.name);
  const [startDate, setStartDate] = useState(formatDate(cohort.startDate));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...cohort, name, startDate: new Date(startDate) }); // Convert string to Date
  };

  return (
    <form onSubmit={handleSubmit} className='bg-background' style={{ marginTop: 20, padding: 16, borderRadius: 8 }} >
      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>Name:</label>
        <input value={name} onChange={e => setName(e.target.value)} required style={{color:'black'}}/>
      </div>
      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>Start Date:</label>
        <input
          type="date"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
          required
          style={{color:'black'}}
        />
      </div>
      <button type="submit" className='bg-primary' style={{ marginRight: 8, color: 'white', border: 'none', padding: '6px 16px', borderRadius: 4 }}>Save</button>
      <button type="button" onClick={onCancel} style={{ background: '#ccc', border: 'none', padding: '6px 16px', borderRadius: 4 }}>Cancel</button>
    </form>
  );
};

interface CohortListProps {
  cohorts: Cohort[];
  loading: boolean;
  error: string | null;
  onClose?: () => void;
  onRefresh?: (updatedCohort?: Cohort) => void;
}

const CohortList: React.FC<CohortListProps> = ({ cohorts, loading, error, onClose, onRefresh }) => {
  const [editingCohort, setEditingCohort] = useState<Cohort | null>(null);

  const handleEdit = (cohort: Cohort) => setEditingCohort(cohort);

  const handleUpdate = async (updated: Cohort) => {
    try {
      await require('../services/api').apiService.updateCohort(updated.id, { name: updated.name, startDate: updated.startDate });
      setEditingCohort(null);
      if (onRefresh) await onRefresh(updated);
    } catch {
      alert('Failed to update cohort');
    }
  };

  return (
    <div className='bg-background' style={{ maxWidth: 600, margin: '40px auto', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 24, position: 'relative' }}>
      {/* Close (X) Button */}
      {onClose && (
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 8,
            right: 12,
            background: 'none',
            border: 'none',
            fontSize: 22,
            cursor: 'pointer',
            zIndex: 10,
          }}
          aria-label="Close"
        >
          ×
        </button>
      )}
      <h2 style={{ marginBottom: 24 }}>Cohorts</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
      {!loading && !editingCohort && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {cohorts.map(cohort => (
            <li key={cohort.id} style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>
                <strong>{cohort.name}</strong> (Start: {formatDateForDisplay(cohort.startDate)})
              </span>
              <button 
              className='bg-primary'
                style={{
                  color: 'white',
                  border: 'none',
                  borderRadius: 4,
                  padding: '6px 16px',
                  cursor: 'pointer'
                }}
                onClick={() => handleEdit(cohort)}
              >
                Update
              </button>
            </li>
          ))}
        </ul>
      )}
      {editingCohort && (
        <CohortUpdateForm
          cohort={editingCohort}
          onSave={handleUpdate}
          onCancel={() => setEditingCohort(null)}
        />
      )}
    </div>
  );
};

export default CohortList;