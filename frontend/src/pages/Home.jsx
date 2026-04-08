import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center w-full min-h-[80vh] text-center px-4">
            <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-700 via-blue-500 to-purple-600 mb-6 drop-shadow-sm">
                Next-Gen Patent Drafting
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mb-12">
                Accelerate innovation protection with AI. Generate structured patents, analyze prior art, and get instant patentability scores in minutes.
            </p>
            <div className="flex space-x-4">
                <Link to="/register" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg hover:shadow-cyan-500/50 transition-all transform hover:-translate-y-1">
                    Get Started Free
                </Link>
                <Link to="/login" className="px-8 py-4 bg-white border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-600 font-bold rounded-full shadow-sm hover:shadow-md transition-all">
                    Login
                </Link>
            </div>
            
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">AI Generation</h3>
                    <p className="text-gray-600">Instantly generate rich, structured patent claims and background text from brief problem/solution descriptions.</p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Instant Prior-Art</h3>
                    <p className="text-gray-600">Simulate advanced search for related IP, highlighting strengths and similarities for higher patentability.</p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">One-Click Export</h3>
                    <p className="text-gray-600">Export completed drafts securely in structured DOCX formats, fully formatted for the USPTO.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
