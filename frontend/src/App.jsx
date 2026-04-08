import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProjectDetails from './pages/ProjectDetails';
import Navbar from './components/Navbar';

function PrivateRoute({ children }) {
    const { user, loading } = useContext(AuthContext);
    if (loading) return <div className="text-center mt-20 text-xl font-bold">Loading...</div>;
    return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
        <AuthProvider>
            <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800">
                <Navbar />
                <main className="flex-grow flex p-4 animate-fade-in container mx-auto">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                        <Route path="/project/:id" element={<PrivateRoute><ProjectDetails /></PrivateRoute>} />
                    </Routes>
                </main>
            </div>
        </AuthProvider>
    </Router>
  );
}

export default App;
