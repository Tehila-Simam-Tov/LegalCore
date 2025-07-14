import React, { useEffect, useState } from 'react';
import { User } from '@base-project/shared';
import { useApplicationsByCohort } from '../hooks/useUsers';

type Props = {
  users: User[];
  cohortId: string;
  value?: string[];
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export const UserCheckboxList: React.FC<Props> = ({ users, cohortId, value = [], onChange }) => {
  const { data: applications, loading: loadingApplications, error: errorApplications } = useApplicationsByCohort(cohortId);
  const [applicationsIds, setApplicationsIds] = useState<string[]>([]);

  useEffect(() => {
    if (applications) {
      setApplicationsIds(applications.map(application => application.userId));
    }
  }, [applications]);

  useEffect(() => {
    // when cohortId changes, the hook automatically updated
  }, [cohortId]);

  return (
    <>
    <label>*Select Participants:</label>
    <div style={userCheckboxList}>
       {users &&applications&& users.map(user => (
        <label key={user.id} style={userCheckbox}>
          <input
            type="checkbox"
            value={user.id}
            checked={value.includes(user.id)}
            disabled={applicationsIds.includes(user.id)}
            onChange={onChange}
          />
          <span style={userCheckbox}>{user.username}</span>
        </label>
     ))}
    </div>
    </>
  );
};
const userCheckboxList: React.CSSProperties = {
  maxHeight: '250px',
  overflowY: 'auto',
  border: 'solid',
  borderRadius: '15px',
  borderWidth: '1px',
  borderColor: '#ff338f', 
  padding: '10px',
  backgroundColor: 'rgb(15 44 77)', 
  marginTop: '10px',
  marginBottom: '10px'
};

const userCheckbox: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '8px',
  cursor: 'pointer',
  color: 'white', 
};
