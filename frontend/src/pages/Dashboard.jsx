import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FiPlus, FiFileText, FiClock } from 'react-icons/fi';

const Dashboard = () => {
    const [patents, setPatents] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showModal, setShowModal] = useState(false);
    const [newPatent, setNewPatent] = useState({
        title: '', problem_statement: '', solution_description: '', technical_field: '', keywords: ''
    });

    const loadPatents = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:8000/api/patents/', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPatents(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPatents();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const keywordsArray = newPatent.keywords.split(',').map(k => k.trim());
            const dataToSubmit = { ...newPatent, keywords: keywordsArray };
            
            await axios.post('http://localhost:8000/api/patents/', dataToSubmit, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setShowModal(false);
            setNewPatent({ title: '', problem_statement: '', solution_description: '', technical_field: '', keywords: '' });
            loadPatents();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Projects Dashboard</h1>
                    <p className="text-gray-500 mt-1">Manage and track your patent applications.</p>
                </div>
                <button onClick={() => setShowModal(true)} className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition-colors">
                    <FiPlus className="mr-2"/> New Draft
                </button>
            </div>

            {loading ? (
                <div className="text-center text-gray-500 py-10">Loading projects...</div>
            ) : patents.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                    <FiFileText className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No projects yet</h3>
                    <p className="text-gray-500 mt-1">Get started by creating a new patent draft.</p>
                    <button onClick={() => setShowModal(true)} className="mt-4 px-4 py-2 text-blue-600 hover:bg-blue-50 font-medium rounded-lg transition-colors">
                        Create Project
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {patents.map(patent => (
                        <Link to={`/project/${patent.id}`} key={patent.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">{patent.title}</h3>
                            </div>
                            <div className="flex items-center text-sm text-gray-500 mb-4">
                                <FiClock className="mr-1.5"/>
                                <span>{new Date(patent.last_modified).toLocaleDateString()}</span>
                            </div>
                            <div className="border-t border-gray-50pt-4 mt-auto">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    Score: {patent.patentability_score || 'N/A'}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">New Innovation</h2>
                        <form onSubmit={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Invention Title</label>
                                <input required type="text" value={newPatent.title} onChange={e=>setNewPatent({...newPatent, title: e.target.value})} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Problem Statement</label>
                                <textarea required rows="3" value={newPatent.problem_statement} onChange={e=>setNewPatent({...newPatent, problem_statement: e.target.value})} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Solution Description</label>
                                <textarea required rows="4" value={newPatent.solution_description} onChange={e=>setNewPatent({...newPatent, solution_description: e.target.value})} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Technical Field</label>
                                    <input required type="text" value={newPatent.technical_field} onChange={e=>setNewPatent({...newPatent, technical_field: e.target.value})} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"/>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Keywords (comma separated)</label>
                                    <input type="text" value={newPatent.keywords} onChange={e=>setNewPatent({...newPatent, keywords: e.target.value})} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"/>
                                </div>
                            </div>
                            <div className="flex justify-end space-x-3 mt-6">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Create Draft</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
