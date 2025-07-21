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
  const [endDate, setEndDate] = useState(formatDate(cohort.endDate));
  const [touched, setTouched] = useState({ name: false, startDate: false, endDate: false });
  const [errors, setErrors] = useState<{ name?: string; startDate?: string; endDate?: string }>({});

  // Validation logic
  const validate = (field: 'name' | 'startDate' | 'endDate', value: string) => {
    if (field === 'name') {
      if (!value.trim()) return 'Name is required.';
      if (!/^[a-zA-Z0-9 ]+$/.test(value)) return 'Name must contain only letters, numbers, and spaces.';
      return '';
    }
    if (field === 'startDate') {
      if (!value) return 'Start date is required.';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Invalid date format.';
      const d = new Date(value);
      if (isNaN(d.getTime())) return 'Invalid date.';
      // Check startDate < endDate if endDate is set
      if (endDate && /^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
        const sd = new Date(value);
        const ed = new Date(endDate);
        if (sd > ed) return 'Start date must be before end date.';
      }
      return '';
    }
    if (field === 'endDate') {
      if (!value) return 'End date is required.';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Invalid date format.';
      const d = new Date(value);
      if (isNaN(d.getTime())) return 'Invalid date.';
      // Check endDate > startDate if startDate is set
      if (startDate && /^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
        const sd = new Date(startDate);
        const ed = new Date(value);
        if (ed < sd) return 'End date must be after start date.';
      }
      return '';
    }
    return '';
  };

  // On blur handlers
  const handleBlur = (field: 'name' | 'startDate' | 'endDate') => {
    setTouched(t => ({ ...t, [field]: true }));
    let value: string;
    switch (field) {
      case 'name':
        value = name;
        break;
      case 'startDate':
        value = startDate;
        break;
      case 'endDate':
        value = endDate;
        break;
      default:
        value = '';
    }
    setErrors(e => ({ ...e, [field]: validate(field, value) }));
  };

  // On change handlers (do not validate on change, just update value)
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };
  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStartDate(e.target.value);
  };
  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEndDate(e.target.value);
  };

  // Disable Save if any errors or required fields missing
  const isSaveDisabled =
    !!validate('name', name) || !!validate('startDate', startDate) || !!validate('endDate', endDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate all fields on submit (in case user never blurred)
    const nameError = validate('name', name);
    const startDateError = validate('startDate', startDate);
    const endDateError = validate('endDate', endDate);
    setTouched({ name: true, startDate: true, endDate: true });
    setErrors({ name: nameError, startDate: startDateError, endDate: endDateError });
    if (nameError || startDateError || endDateError) return;
    onSave({ ...cohort, name, startDate: new Date(startDate), endDate: new Date(endDate) });
  };

  return (
    <form onSubmit={handleSubmit} className='bg-background' style={{ marginTop: 20, padding: 16, borderRadius: 8 }} >
      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>Name:</label>
        <input
          value={name}
          onChange={handleNameChange}
          onBlur={() => handleBlur('name')}
          required
          style={{color:'black'}}
        />
        {touched.name && errors.name && (
          <div style={{ color: 'red', marginTop: 4 }}>{errors.name}</div>
        )}
      </div>
      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>Start Date:</label>
        <input
          type="date"
          value={startDate}
          onChange={handleStartDateChange}
          onBlur={() => handleBlur('startDate')}
          required
          style={{color:'black'}}
        />
        {touched.startDate && errors.startDate && (
          <div style={{ color: 'red', marginTop: 4 }}>{errors.startDate}</div>
        )}
      </div>
      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>End Date:</label>
        <input
          type="date"
          value={endDate}
          onChange={handleEndDateChange}
          onBlur={() => handleBlur('endDate')}
          required
          style={{color:'black'}}
        />
        {touched.endDate && errors.endDate && (
          <div style={{ color: 'red', marginTop: 4 }}>{errors.endDate}</div>
        )}
      </div>
      <button type="submit" className='bg-primary' style={{ marginRight: 8, color: 'white', border: 'none', padding: '6px 16px', borderRadius: 4 }} disabled={isSaveDisabled}>Save</button>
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