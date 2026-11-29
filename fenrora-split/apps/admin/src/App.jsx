import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLogin, AdminDashboard } from './pages/Admin';
export default function App(){return <Routes><Route path="/login" element={<AdminLogin/>}/><Route path="/" element={<AdminDashboard/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}
