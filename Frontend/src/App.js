import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Components/Auth/Login';
import Register from './Components/Auth/Register';
import MainLayout from './Components/Layout/MainLayout';
import Dashboard from './Pages/Dashboard';
import Home from './Pages/Home';
import About from './Pages/About';

function App() {
  const isAuthenticated = !!localStorage.getItem('accessToken') || true; // Demo mode enabled

  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Main App Routes with Layout */}
        <Route path="/" element={
          <MainLayout>
            <Home />
          </MainLayout>
        } />
        <Route path="/home" element={
          <MainLayout>
            <Home />
          </MainLayout>
        } />
        <Route path="/about" element={
          <MainLayout>
            <About />
          </MainLayout>
        } />
        <Route path="/dashboard/*" element={
          <MainLayout>
            <Dashboard />
          </MainLayout>
        } />
        <Route path="/userDetails" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
