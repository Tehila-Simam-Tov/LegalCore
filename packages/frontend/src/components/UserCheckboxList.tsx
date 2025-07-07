import React from 'react';
import { User } from '@base-project/shared';

type Props = {
  users: User[];
  value?: string[];
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export const UserCheckboxList: React.FC<Props> = ({ users, value = [], onChange }) => {
  return (
    <div style={userCheckboxList}>
      {users && users.map(user => (
        <label key={user.id} style={userCheckbox}>
          <input
            type="checkbox"
            value={user.id}
            checked={value.includes(user.id)}
            onChange={onChange}
          />
          <span style={userUsername}>{user.username}</span>
        </label>
      ))}
    </div>
  );
};

const userCheckboxList: React.CSSProperties = {
  maxHeight: '250px',
  overflowY: 'auto',
  border: '1px solid #ccc',
  borderRadius: '5px',
  padding: '10px',
  backgroundColor: '#f9f9f9',
};

const userCheckbox: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '8px',
  cursor: 'pointer',
};

const userUsername: React.CSSProperties = {
  marginLeft: '10px',
  fontSize: '14px',
  color: '#333',
};
