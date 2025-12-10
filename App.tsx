
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Projects } from './pages/Projects';
import { Vacancies } from './pages/Vacancies';
import { StaffPage } from './pages/Staff';
import { Teachers } from './pages/Teachers';
import { Organogram } from './pages/Organogram';
import { Login } from './pages/Login';

const PrivateRoute = ({ children }: { children?: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <HashRouter>
            <AccessibilityProvider>
              <Routes>
                {/* Public Route */}
                <Route path="/login" element={<Login />} />

                {/* Private Routes (Protected) */}
                <Route path="/*" element={
                  <PrivateRoute>
                    <Layout>
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/organogram" element={<Organogram />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/vacancies" element={<Vacancies />} />
                        <Route path="/staff" element={<StaffPage />} />
                        <Route path="/teachers" element={<Teachers />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </Layout>
                  </PrivateRoute>
                } />
              </Routes>
            </AccessibilityProvider>
          </HashRouter>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
