// components/AdminRoute.tsx
import React from 'react';
import { Navigate } from 'react-router-dom';

interface Props {
  children: React.ReactNode;
  user: { role: string } | null;
}

const AdminRoute = ({ children, user }: Props) => {
  if (!user || user.role !== 'admin') {
    return <Navigate to="/unauthorized" />;
  }

  return <>{children}</>;
};

export default AdminRoute;