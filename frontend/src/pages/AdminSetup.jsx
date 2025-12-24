import React, { useState } from 'react';
import { setupPatient } from '../services/api';

const AdminSetup = () => {
    const [voiceFile, setVoiceFile] = useState(null);
    const [bio, setBio] = useState('');
    const [tone, setTone] = useState('soothing');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('Processing voice and bio...');

        const formData = new FormData();
        formData.append('voice', voiceFile);
        formData.append('bio', bio);
        formData.append('tone', tone);

        try {
            // Updated to match the direct response.data return from api.js
            const data = await setupPatient(formData);
            
            if (data && data.voice_id) {
                setStatus('System Ready! Voice ID: ' + data.voice_id);
            } else {
                setStatus('Error: Voice ID not found in response');
            }
        } catch (error) {
            setStatus('Error: Could not connect to backend.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-8 bg-white shadow-lg rounded-xl mt-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Patient Onboarding</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Upload Loved One's Voice</label>
                    <input type="file" accept="audio/*" onChange={(e) => setVoiceFile(e.target.files[0])} className="mt-2 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Memory Bank Bio</label>
                    <textarea rows="5" value={bio} onChange={(e) => setBio(e.target.value)} className="mt-2 w-full p-3 border border-gray-300 rounded-lg" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Voice Tone</label>
                    <select value={tone} onChange={(e) => setTone(e.target.value)} className="mt-2 w-full p-3 border border-gray-300 rounded-lg">
                        <option value="soothing">Soothing & Calm</option>
                        <option value="cheerful">Cheerful & Energetic</option>
                        <option value="authoritative">Firm</option>
                    </select>
                </div>
                <button type="submit" disabled={loading} className={`w-full py-3 rounded-lg font-bold text-white ${loading ? 'bg-gray-400' : 'bg-blue-600'}`}>
                    {loading ? 'Generating...' : 'Create Cognitive Anchor'}
                </button>
            </form>
            {status && <div className="mt-4 p-3 bg-blue-50 text-blue-700 rounded-lg text-center font-medium">{status}</div>}
        </div>
    );
};

export default AdminSetup;