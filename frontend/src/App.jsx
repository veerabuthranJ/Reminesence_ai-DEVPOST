import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AdminSetup from './pages/AdminSetup.jsx';
import PatientCompanion from './pages/PatientCompanion.jsx';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-md p-4 flex justify-center space-x-8">
          <Link to="/" className="text-blue-600 font-bold hover:underline">Step 1: Admin Setup</Link>
          <Link to="/companion" className="text-green-600 font-bold hover:underline">Step 2: Patient View</Link>
        </nav>

        <div className="container mx-auto py-8">
          <Routes>
            <Route path="/" element={<AdminSetup />} />
            <Route path="/companion" element={<PatientCompanion />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;