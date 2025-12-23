import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import PageTransition from './components/PageTransition';
import Dashboard from './pages/Dashboard';
import ExamDetail from './pages/ExamDetail';
import StudentStatus from './pages/StudentStatus';
import ExamDuration from './pages/ExamDuration';
import AbnormalStats from './pages/AbnormalStats';
import Announcement from './pages/Announcement';
import Environment from './pages/Environment';
import Login from './pages/Login';
import './App.css';

/**
 * 带过渡效果的路由组件
 */
const AnimatedRoutes = () => {
  const location = useLocation();
  const isAuthenticated = typeof localStorage !== 'undefined' ? localStorage.getItem('isAuthenticated') === 'true' : true;

  return (
    <PageTransition animationType="fade" duration={0.5}>
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="/exam-detail" element={isAuthenticated ? <ExamDetail /> : <Navigate to="/login" replace />} />
        <Route path="/student-status" element={isAuthenticated ? <StudentStatus /> : <Navigate to="/login" replace />} />
        <Route path="/exam-duration" element={isAuthenticated ? <ExamDuration /> : <Navigate to="/login" replace />} />
        <Route path="/abnormal-stats" element={isAuthenticated ? <AbnormalStats /> : <Navigate to="/login" replace />} />
        <Route path="/announcement" element={isAuthenticated ? <Announcement /> : <Navigate to="/login" replace />} />
        <Route path="/environment" element={isAuthenticated ? <Environment /> : <Navigate to="/login" replace />} />
      </Routes>
    </PageTransition>
  );
};

/**
 * 主应用组件
 */
function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app-bg">
          <AnimatedRoutes />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
