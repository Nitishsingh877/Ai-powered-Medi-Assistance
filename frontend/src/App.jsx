import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import SymptomChecker from './pages/SymptomChecker';
import Medications from './pages/Medications';
import Chat from './pages/Chat';
import Dashboard from './pages/Dashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import BookAppointment from './pages/BookAppointment';
import Appointments from './pages/Appointments';
import ChatRoom from './pages/ChatRoom';
import DoctorProfile from './pages/DoctorProfile';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        {user && <Navbar user={user} onLogout={handleLogout} />}
        <main className={user ? "main-content" : ""}>
          <Routes>
            <Route path="/login" element={
              user ? <Navigate to={user.roles.includes('DOCTOR') ? '/doctor-dashboard' : '/dashboard'} /> : 
              <Login onLogin={handleLogin} />
            } />
            <Route path="/register" element={
              user ? <Navigate to={user.roles.includes('DOCTOR') ? '/doctor-dashboard' : '/dashboard'} /> : 
              <Register onLogin={handleLogin} />
            } />
            <Route path="/" element={
              user ? <Navigate to={user.roles.includes('DOCTOR') ? '/doctor-dashboard' : '/dashboard'} /> : 
              <Home />
            } />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={
              user && !user.roles.includes('DOCTOR') ? <Dashboard user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/doctor-dashboard" element={
              user && user.roles.includes('DOCTOR') ? <DoctorDashboard user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/symptom-checker" element={
              user ? <SymptomChecker user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/medications" element={
              user ? <Medications user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/chat" element={
              user ? <Chat user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/appointments" element={
              user ? <Appointments user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/book-appointment" element={
              user && !user.roles.includes('DOCTOR') ? <BookAppointment user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/chat/:appointmentId" element={
              user ? <ChatRoom user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/doctor/:doctorId" element={<DoctorProfile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;