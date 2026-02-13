import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';


const Footer = () => {
  return (
  <footer className="bg-gradient-to-r from-primary to-secondary text-white pt-12 pb-6 px-4 mt-12 shadow-inner">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-2xl font-extrabold mb-4 tracking-tight">Synergy Confex</h3>
            <p className="text-white">Leading the way in global conferences and events.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><Link to="/conferences" className="hover:text-accent transition-colors">Conferences</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Events</h4>
            <ul className="space-y-2">
              <li><Link to="/schedule" className="hover:text-accent transition-colors">Schedule</Link></li>
              <li><Link to="/tickets" className="hover:text-accent transition-colors">Tickets</Link></li>
              <li><Link to="/sponsors" className="hover:text-accent transition-colors">Sponsors</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 text-2xl">
              <a href="#" className="hover:text-accent transition-transform hover:scale-110"><FaFacebook /></a>
              <a href="#" className="hover:text-accent transition-transform hover:scale-110"><FaTwitter /></a>
              <a href="#" className="hover:text-accent transition-transform hover:scale-110"><FaLinkedin /></a>
              <a href="#" className="hover:text-accent transition-transform hover:scale-110"><FaInstagram /></a>
            </div>
          </div>
        </div>
  <div className="mt-10 text-center text-white text-sm">
          <p>&copy; 2025 Synergy Confex. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
