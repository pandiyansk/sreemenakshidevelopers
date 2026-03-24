import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Turnkey from './pages/services/Turnkey';
import Contract from './pages/services/Contract';
import Architectural from './pages/services/Architectural';
import Interior from './pages/services/Interior';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Navigate to="/services/turnkey" replace />} />
          <Route path="/services/turnkey" element={<Turnkey />} />
          <Route path="/services/contract" element={<Contract />} />
          <Route path="/services/architectural" element={<Architectural />} />
          <Route path="/services/interior" element={<Interior />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
