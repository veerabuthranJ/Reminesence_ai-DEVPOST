import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const setupPatient = async (formData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/setup`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data; // Return only the data part
    } catch (error) {
        console.error("API Error in setupPatient:", error);
        throw error;
    }
};

export const getResponse = async (audioBlob) => {
    try {
        const formData = new FormData();
        // Ensure the filename is provided for Whisper to identify the format
        formData.append('audio', audioBlob, 'patient_voice.wav'); 
        const response = await axios.post(`${API_BASE_URL}/chat`, formData);
        return response.data;
    } catch (error) {
        console.error("API Error in getResponse:", error);
        throw error;
    }
};