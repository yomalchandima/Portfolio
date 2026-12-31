import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './components/layout/AdminLayout';
import HomePage from './pages/HomePage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminProjectsPage from './pages/AdminProjectsPage';
import AdminProfilePage from './pages/AdminProfilePage';
import AdminSkillsPage from './pages/AdminSkillsPage';
import AdminMessagesPage from './pages/AdminMessagesPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PortfolioProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Single-Page Portfolio */}
              <Route path="/" element={<HomePage />} />

              {/* Administrator Sign In */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Protected Administrator Dashboard */}
              <Route path="/admin" element={<ProtectedRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="projects" element={<AdminProjectsPage />} />
                  <Route path="profile" element={<AdminProfilePage />} />
                  <Route path="skills" element={<AdminSkillsPage />} />
                  <Route path="messages" element={<AdminMessagesPage />} />
                </Route>
              </Route>

              {/* Fallback 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </PortfolioProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
