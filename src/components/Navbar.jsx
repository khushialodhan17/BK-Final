import React from 'react';
// These are the imports you need to add
import { SignedIn, SignedOut, UserButton, SignInButton, SignUpButton } from "@clerk/clerk-react";
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar-container">
      <div className="logo">BookHive</div>
      <nav className="nav-links">
        <a href="#" className="nav-item">Home</a>
        <a href="#" className="nav-item">About Us</a>
        <a href="#" className="nav-item">List a Book</a>
        <a href="#" className="nav-item">My Dashboard</a>
      </nav>
      <div className="auth-buttons">
        {/* This is the new part for signed-out users */}
        <SignedOut>
          <SignInButton mode="modal">
            <button className="btn btn-secondary">Sign In</button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="btn btn-primary">Login</button>
          </SignUpButton>
        </SignedOut>

        {/* This is the new part for signed-in users */}
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </header>
  );
};

export default Navbar;