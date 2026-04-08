import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { FiDownload, FiCpu, FiMessageSquare, FiSave, FiSearch } from 'react-icons/fi';

const ProjectDetails = () => {
    const { id } = useParams();
    const [patent, setPatent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [priorArt, setPriorArt] = useState(null);

    const [activeTab, setActiveTab] = useState('editor');

    const loadPatent = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`http://localhost:8000/api/patents/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPatent(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPatent();
    }, [id]);

    const handleGenerate = async () => {
        setGenerating(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post(`http://localhost:8000/api/generation/${id}/generate`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPatent(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setGenerating(false);
        }
    };

    const handlePriorArt = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post(`http://localhost:8000/api/generation/${id}/prior-art`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPriorArt(res.data.results);
            setActiveTab('priorart');
        } catch (err) {
            console.error(err);
        }
    };

    const handleExport = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`http://localhost:8000/api/export/${id}/docx`, {
                headers: { Authorization: `Bearer ${token}` },
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('link');
            link.href = url;
            link.setAttribute('download', `${patent.title || 'patent'}.docx`);
            document.body.appendChild(link);
            link.click();
        } catch (err) {
             console.error('Export failed', err);
        }
    };

    if (loading) return <div className="text-center mt-20">Loading...</div>;
    if (!patent) return <div className="text-center mt-20">Patent not found</div>;

    const editorContent = `
<h2>Abstract</h2>
<p>${patent.abstract || '<i>Not generated yet.</i>'}</p>
<h2>Background</h2>
<p>${patent.background || ''}</p>
<h2>Detailed Description</h2>
<p>${patent.detailed_description || ''}</p>
<h2>Claims</h2>
<p>${patent.claims ? patent.claims.replace(/\n/g, '<br/>') : ''}</p>
    `;

    return (
        <div className="w-full flex flex-col h-[85vh]">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">{patent.title}</h1>
                    <div className="flex space-x-2 mt-2 font-mono text-sm">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">Score: {patent.patentability_score || 'N/A'}</span>
                    </div>
                </div>
                <div className="flex space-x-3">
                    <button onClick={handlePriorArt} className="flex items-center px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded shadow-sm">
                        <FiSearch className="mr-2"/> Prior Art
                    </button>
                    <button onClick={handleGenerate} disabled={generating} className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded shadow">
                        {generating ? 'Generating...' : <><FiCpu className="mr-2"/> AI Draft Draft</>}
                    </button>
                    <button onClick={handleExport} className="flex items-center px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded shadow-sm">
                        <FiDownload className="mr-2"/> Export DOCX
                    </button>
                </div>
            </div>

            <div className="flex flex-1 gap-6 overflow-hidden">
                {/* Main Editor Area */}
                <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
                    <div className="flex border-b border-gray-100 p-2 space-x-2 bg-gray-50">
                        <button onClick={()=>setActiveTab('editor')} className={`px-4 py-1.5 rounded-lg text-sm font-medium ${activeTab === 'editor' ? 'bg-white shadow text-blue-600' : 'text-gray-600 hover:bg-gray-200'}`}>Document Editor</button>
                        <button onClick={()=>setActiveTab('priorart')} className={`px-4 py-1.5 rounded-lg text-sm font-medium ${activeTab === 'priorart' ? 'bg-white shadow text-blue-600' : 'text-gray-600 hover:bg-gray-200'}`}>Prior Art Results</button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-4 flex flex-col bg-gray-100">
                        {activeTab === 'editor' ? (
                            <div className="flex-1 bg-white shadow min-h-[600px]">
                                <ReactQuill theme="snow" value={editorContent} readOnly={false} className="h-full border-none"/>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {priorArt ? priorArt.map((pa, i)=> (
                                    <div key={i} className="bg-white p-4 rounded border border-gray-200">
                                        <h4 className="font-bold text-lg">{pa.title}</h4>
                                        <p className="text-sm text-gray-500">Date: {pa.date} | Relevance: {pa.relevance}</p>
                                        <a href={pa.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline text-sm">View Source</a>
                                    </div>
                                )) : <div className="text-center p-10 text-gray-500">Run a prior art search to see results here.</div>}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar - AI Assistant */}
                <div className="w-80 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col">
                    <div className="p-4 border-b border-gray-100 flex items-center bg-blue-50/50 rounded-t-xl">
                        <FiMessageSquare className="text-blue-600 mr-2"/>
                        <h3 className="font-bold text-gray-800">AI Review & Chat</h3>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/30">
                        {patent.patentability_explanation ? (
                            <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg text-sm text-blue-900 shadow-sm leading-relaxed">
                                <span className="font-bold block mb-1">AI Review Insight:</span>
                                {patent.patentability_explanation}
                            </div>
                        ) : (
                            <div className="text-center text-gray-400 text-sm mt-10">
                                Generate the draft to see AI insights here.
                            </div>
                        )}
                        {/* Placeholder Chat messages */}
                        <div className="bg-white border p-3 rounded-lg text-sm text-gray-700 shadow-sm inline-block">
                            Hi! I'm your drafting assistant. How can I improve claim 1?
                        </div>
                    </div>
                    <div className="p-3 border-t border-gray-100">
                        <input type="text" placeholder="Ask AI to refine text..." className="w-full text-sm p-2 bg-gray-100 border-transparent focus:border-blue-500 focus:bg-white focus:ring-0 rounded outline-none transition-all" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;
