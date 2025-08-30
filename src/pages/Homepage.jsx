import React from 'react';
import Navbar from '../components/Navbar';
import './HomePage.css'; // Create this CSS file

const HomePage = () => {
  return (
    <>
      <Navbar />
      <main className="hero-section">
        <div className="hero-content">
          <h1>Find your next great read at our online book store</h1>
          <p>Explore our current collection</p>
          <div className="search-bar-container">
            <div className="search-input">
              <i className="fas fa-search"></i>
              <input type="text" placeholder="Find your books here..." />
            </div>
            <button className="btn btn-primary search-btn">Search Now</button>
          </div>
        </div>
        <div className="hero-image">
          {/* Replace with your actual image path */}
          <img src="https://via.placeholder.com/600x600.png?text=Book+Illustration" alt="Book illustrations" />
        </div>
      </main>
    </>
  );
};

export default HomePage;