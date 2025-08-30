// File: frontend/src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ auth, role, children }) => {
  if (!auth) return <Navigate to="/login" />;
  if (role && auth.user?.role !== role) return <div style={{padding:20}}>Forbidden - not enough rights</div>;
  return children;
};

export default ProtectedRoute;
