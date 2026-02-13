import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Conferences from './pages/Conferences';
import ConferenceDetail from './pages/ConferenceDetail';
import Schedule from './pages/Schedule';
import Tickets from './pages/Tickets';
import Sponsors from './pages/Sponsors';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/conferences" element={<Conferences />} />
            <Route path="/conferences/:id" element={<ConferenceDetail />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
