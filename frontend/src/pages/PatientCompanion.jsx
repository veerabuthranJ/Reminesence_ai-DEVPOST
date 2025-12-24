import React, { useState } from 'react'; // FIXED: Added missing useState
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { getResponse } from '../services/api';

const PatientCompanion = () => {
    const { isRecording, startRecording, stopRecording } = useVoiceRecorder();
    const [aiAudioText, setAiAudioText] = useState(null);
    const [status, setStatus] = useState('');

    const handleTalk = async () => {
        if (!isRecording) {
            await startRecording();
            setStatus('Listening...');
        } else {
            setStatus('Processing...');
            const audioBlob = await stopRecording();
            try {
                const data = await getResponse(audioBlob); 
                
                if (data && data.audio_url) {
                    const audio = new Audio(`${data.audio_url}?t=${Date.now()}`); // Added cache buster
                    audio.play();
                    setAiAudioText(data.text);
                    setStatus('Sarah is speaking...');
                }
            } catch (err) {
                setStatus('Error communicating with Sarah.');
                console.error(err);
            }
        }
    };

    return (
        <div className="h-screen flex flex-col items-center justify-center bg-blue-50">
            <button 
                onClick={handleTalk}
                className={`w-48 h-48 rounded-full text-white font-bold text-xl shadow-2xl transition-all ${isRecording ? 'bg-red-500 scale-110' : 'bg-blue-600'}`}
            >
                {isRecording ? "Stop" : "Tap to Talk"}
            </button>
            <p className="mt-4 font-semibold text-blue-800">{status}</p>
            {aiAudioText && <p className="mt-8 text-lg italic text-gray-700 max-w-md text-center px-4">"{aiAudioText}"</p>}
        </div>
    );
};

export default PatientCompanion;