import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FiFileText, FiLogOut, FiUser, FiGithub } from 'react-icons/fi';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-md w-full sticky top-0 z-50 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex flex-shrink-0 items-center justify-center p-2 rounded hover:bg-gray-50 group">
                            <FiFileText className="text-blue-600 h-8 w-8 group-hover:scale-110 transition-transform"/>
                            <span className="ml-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                                Quantum Drift
                            </span>
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Dashboard</Link>
                                <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                                    <FiUser className="text-blue-600"/>
                                    <span className="text-sm font-medium text-blue-900">{user.username}</span>
                                </div>
                                <a href="https://github.com/adventureskid007-byte/Quantum-Drift-Engagement-Engine" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 p-2 hover:bg-gray-100 rounded-full transition-all" title="View on GitHub">
                                    <FiGithub className="h-5 w-5"/>
                                </a>
                                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 flex items-center p-2 hover:bg-red-50 rounded-full transition-all">
                                    <FiLogOut className="h-5 w-5"/>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Login</Link>
                                <a href="https://github.com/adventureskid007-byte/Quantum-Drift-Engagement-Engine" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 p-2 hover:bg-gray-100 rounded-full transition-all" title="View on GitHub">
                                    <FiGithub className="h-5 w-5"/>
                                </a>
                                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow hover:shadow-lg transition-all">Register</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
