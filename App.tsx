
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import OnboardingPage from './pages/OnboardingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import CommunityPage from './pages/CommunityPage';
import MessagesListPage from './pages/MessagesListPage';
import ConversationPage from './pages/ConversationPage';
import ProfilePage from './pages/ProfilePage';
import BottomNav from './components/BottomNav';
import CoursesPage from './pages/CoursesPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import InstructorProfilePage from './pages/InstructorProfilePage';
import ImageEditorPage from './pages/ImageEditorPage';

const App: React.FC = () => {
  // Initialize auth state from localStorage
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  const handleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  return (
    <HashRouter>
      <div className="h-full min-h-screen bg-background-dark font-display text-text-dark-primary">
        <Routes>
          <Route path="/onboarding" element={!isAuthenticated ? <OnboardingPage /> : <Navigate to="/" />} />
          <Route path="/login" element={!isAuthenticated ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/" />} />
          <Route path="/signup" element={!isAuthenticated ? <SignUpPage onSignUp={handleLogin} /> : <Navigate to="/" />} />
          
          <Route 
            path="/*"
            element={
              isAuthenticated ? (
                <MainApp onLogout={handleLogout} />
              ) : (
                <Navigate to="/onboarding" />
              )
            }
          />
        </Routes>
      </div>
    </HashRouter>
  );
};

interface MainAppProps {
  onLogout: () => void;
}

const MainApp: React.FC<MainAppProps> = ({ onLogout }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <main className="flex-1 pb-24">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetailsPage />} />
          <Route path="/instructors/:id" element={<InstructorProfilePage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/messages" element={<MessagesListPage />} />
          <Route path="/messages/:id" element={<ConversationPage />} />
          <Route path="/profile" element={<ProfilePage onLogout={onLogout} />} />
          <Route path="/image-editor" element={<ImageEditorPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}

export default App;