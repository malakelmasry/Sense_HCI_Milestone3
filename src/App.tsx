import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import WelcomePage from './components/auth/WelcomePage';
import LoginPage from './components/auth/LoginPage';
import ParentSignup from './components/auth/ParentSignup';
import ForgotPassword from './components/auth/ForgotPassword';
import OnboardingFlow from './components/auth/OnboardingFlow';
import ParentDashboard from './components/parent/ParentDashboard';
import ChildProfiles from './components/parent/ChildProfiles';
import AddChildProfile from './components/parent/AddChildProfile';
import EditChildProfile from './components/parent/EditChildProfile';
import WeeklySchedule from './components/parent/WeeklySchedule';
import ScreenTimeSettings from './components/parent/ScreenTimeSettings';
import NotificationsCenter from './components/parent/NotificationsCenter';
import WeeklyReport from './components/parent/WeeklyReport';
import StudentHome from './components/student/StudentHome';
import ModeSelection from './components/student/ModeSelection';
import LessonScreen from './components/student/LessonScreen';
import QuizScreen from './components/student/QuizScreen';
import QuizResults from './components/student/QuizResults';
import RewardsPage from './components/student/RewardsPage';
import StudentSchedule from './components/student/StudentSchedule';
import { AppProvider, useAppContext } from './context/AppContext';

function AppRoutes() {
  const { currentUser, hasCompletedOnboarding } = useAppContext();

  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<ParentSignup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/onboarding" element={<OnboardingFlow />} />
      
      {/* Parent Routes */}
      <Route 
        path="/parent/dashboard" 
        element={currentUser?.role === 'parent' ? <ParentDashboard /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/parent/profiles" 
        element={currentUser?.role === 'parent' ? <ChildProfiles /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/parent/profiles/add" 
        element={currentUser?.role === 'parent' ? <AddChildProfile /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/parent/profiles/edit/:id" 
        element={currentUser?.role === 'parent' ? <EditChildProfile /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/parent/schedule" 
        element={currentUser?.role === 'parent' ? <WeeklySchedule /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/parent/screen-time" 
        element={currentUser?.role === 'parent' ? <ScreenTimeSettings /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/parent/notifications" 
        element={currentUser?.role === 'parent' ? <NotificationsCenter /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/parent/reports/:childId" 
        element={currentUser?.role === 'parent' ? <WeeklyReport /> : <Navigate to="/login" />} 
      />
      
      {/* Student Routes */}
      <Route 
        path="/student/home" 
        element={currentUser?.role === 'student' ? <StudentHome /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/student/lesson/:lessonId/mode-select" 
        element={currentUser?.role === 'student' ? <ModeSelection /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/student/lesson/:lessonId/:mode" 
        element={currentUser?.role === 'student' ? <LessonScreen /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/student/quiz/:lessonId" 
        element={currentUser?.role === 'student' ? <QuizScreen /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/student/quiz/:lessonId/results" 
        element={currentUser?.role === 'student' ? <QuizResults /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/student/rewards" 
        element={currentUser?.role === 'student' ? <RewardsPage /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/student/schedule" 
        element={currentUser?.role === 'student' ? <StudentSchedule /> : <Navigate to="/login" />} 
      />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </Router>
  );
}