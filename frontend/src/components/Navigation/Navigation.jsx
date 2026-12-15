import React, { useState } from 'react';
import "./Navigation.css";
import { Link } from 'react-router';

function Navigation({ isAuthenticated, onLogout }) {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="navigation">

            <div className="navigation-header">
                <h4>🧭 Navigation</h4>

                <button
                    className="hamburger-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="navigation-menu"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            <div
                id="navigation-menu"
                className={`navigation-menu ${menuOpen ? "open" : ""}`}
            >
                <Link to="/Pictures" onClick={closeMenu}>📸 Pictures</Link>

                <Link to="/Thoughts" onClick={closeMenu}>💬 Thoughts</Link>

                <Link to="/Milestones" onClick={closeMenu}>⭐ Milestones</Link>

                <Link to="/AboutUs" onClick={closeMenu}>👋 About Us</Link>

                <Link to="/ContactUs" onClick={closeMenu}>📩 Contact Us</Link>

                <Link to="/favorites" onClick={closeMenu}>❤️ Favorites</Link>

                {isAuthenticated ? (
                    <button onClick={() => {
                        closeMenu();
                        onLogout();
                    }}>
                        🚪 Logout
                    </button>
                ) : (
                    <>
                        <Link to="/login" onClick={closeMenu}>🔑 Login</Link>

                        <Link to="/register" onClick={closeMenu}>📝 Register</Link>
                    </>
                )}
            </div>

        </nav>
    );
}

export default Navigation;