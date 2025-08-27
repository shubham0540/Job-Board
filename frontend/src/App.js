import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { JobProvider } from './contexts/JobContext';
import PrivateRoute from './components/auth/PrivateRoute';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import JobList from './pages/jobs/JobList';
import JobDetail from './pages/jobs/JobDetail';
import PostJob from './pages/jobs/PostJob';
import MyApplications from './pages/applications/MyApplications';
import CompanyProfile from './pages/company/CompanyProfile';
import UserProfile from './pages/profile/UserProfile';
import UserProfileView from './pages/profile/UserProfileView';
import SearchCandidates from './pages/employer/SearchCandidates';
import ViewApplications from './pages/employer/ViewApplications';
import ApplicationDetail from './pages/applications/ApplicationDetail';

function App() {
  return (
    <AuthProvider>
      <JobProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/jobs" element={<JobList />} />
                <Route path="/jobs/:id" element={<JobDetail />} />
                
                {/* Protected Routes */}
                <Route path="/dashboard" element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                } />
                <Route path="/post-job" element={
                  <PrivateRoute allowedRoles={['employer']}>
                    <PostJob />
                  </PrivateRoute>
                } />
                <Route path="/my-applications" element={
                  <PrivateRoute allowedRoles={['employee']}>
                    <MyApplications />
                  </PrivateRoute>
                } />
                <Route path="/company-profile" element={
                  <PrivateRoute allowedRoles={['employer']}>
                    <CompanyProfile />
                  </PrivateRoute>
                } />
                <Route path="/profile" element={
                  <PrivateRoute>
                    <UserProfile />
                  </PrivateRoute>
                } />
                  <Route path="/profile/:id" element={
                    <PrivateRoute>
                      <UserProfileView />
                    </PrivateRoute>
                  } />
                <Route path="/search-candidates" element={
                  <PrivateRoute allowedRoles={['employer']}>
                    <SearchCandidates />
                  </PrivateRoute>
                } />
                <Route path="/view-applications" element={
                  <PrivateRoute allowedRoles={['employer']}>
                    <ViewApplications />
                  </PrivateRoute>
                } />
                  <Route path="/applications/:id" element={
                    <PrivateRoute>
                      <ApplicationDetail />
                    </PrivateRoute>
                  } />
              </Routes>
            </main>
            <Footer />
          </div>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Router>
      </JobProvider>
    </AuthProvider>
  );
}

export default App;
