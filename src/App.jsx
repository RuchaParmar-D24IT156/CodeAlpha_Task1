import React from 'react';
import { Languages, ShieldAlert, Cpu, Sparkles } from 'lucide-react';
import Translator from './components/Translator';
import './App.css'; // Just in case, keeping the import but styles are in index.css

function App() {
  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="app-header">
        <div className="brand-wrapper">
          <Languages className="brand-icon" size={36} />
          <h1 className="app-title">LinguaBlend</h1>
        </div>
        <p className="app-subtitle">
          Experience neural-network translations powered by Gemini Flash AI. Professional, minimalist, and context-aware translations.
        </p>
      </header>

      {/* Main Translator Widget */}
      <main>
        <Translator />

        {/* Info / Features Section */}
        <section className="info-section">
          <div className="info-card">
            <div className="info-icon">
              <Cpu size={24} />
            </div>
            <h3>Gemini Flash Power</h3>
            <p>Leverages Google's latest AI models for highly context-aware, accurate, and rapid translations.</p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Sparkles size={24} />
            </div>
            <h3>Smart Auto Detect</h3>
            <p>Leave the source language selector on Auto-Detect, and our neural API will figure it out automatically.</p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <ShieldAlert size={24} />
            </div>
            <h3>Safe & Confidential</h3>
            <p>Direct browser-to-API communication. Your translation content is never cached or stored on any server logs.</p>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="app-footer">
        <p>© {new Date().getFullYear()} LinguaBlend. Built with React, Vite, and Gemini API.</p>
        <div className="app-footer-links">
          <a href="#github" onClick={(e) => e.preventDefault()}>GitHub Repository</a>
          <a href="#terms" onClick={(e) => e.preventDefault()}>Terms & Privacy</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
