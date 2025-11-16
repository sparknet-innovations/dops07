import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import BookAppointment from './pages/BookAppointment';
// import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/book" element={<BookAppointment />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
