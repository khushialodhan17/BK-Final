import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ListBookPage from './pages/ListBookPage'; // Import the new page
import './App.css'; 

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/list-book" element={<ListBookPage />} /> {/* Add the new route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;