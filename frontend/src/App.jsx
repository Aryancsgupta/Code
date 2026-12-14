import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import CreateEditSnippetPage from './pages/CreateEditSnippetPage';
import SnippetDetailsPage from './pages/SnippetDetailsPage';
import FavoritesPage from './pages/FavoritesPage';
import ProfilePage from './pages/ProfilePage';
import CommunityListPage from './pages/CommunityListPage';
import CommunityDetailsPage from './pages/CommunityDetailsPage';
import CreateCommunityPage from './pages/CreateCommunityPage';
import AdminDashboard from './pages/AdminDashboard';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user } = useContext(AuthContext);

  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  const AdminRoute = ({ children }) => {
    if (!user || user.role !== 'admin') {
      return <Navigate to="/login?redirect=admin" replace />;
    }
    return children;
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />
            <Route path="/register" element={user ? <Navigate to="/" replace /> : <RegisterPage />} />
            <Route path="/dashboard" element={<Navigate to="/" replace />} />
            
            <Route path="/communities" element={<CommunityListPage />} />
            <Route path="/communities/new" element={
              <ProtectedRoute>
                <CreateCommunityPage />
              </ProtectedRoute>
            } />
            <Route path="/communities/:id" element={<CommunityDetailsPage />} />
            
            <Route path="/snippet/new" element={
              <ProtectedRoute>
                <CreateEditSnippetPage />
              </ProtectedRoute>
            } />
            
            <Route path="/snippet/edit/:id" element={
              <ProtectedRoute>
                <CreateEditSnippetPage />
              </ProtectedRoute>
            } />
            
            <Route path="/snippet/:id" element={<SnippetDetailsPage />} />
            
             <Route path="/favorites" element={
              <ProtectedRoute>
                <FavoritesPage />
              </ProtectedRoute>
            } />

            <Route path="/profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />

            <Route path="/admin" element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
