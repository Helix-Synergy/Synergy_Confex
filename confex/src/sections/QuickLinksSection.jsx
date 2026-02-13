import React from 'react';
import { Link } from 'react-router-dom';

const quickLinks = [
  'Upcoming Tech Conferences 2025',
  'Best Science Conventions Globally',
  'Medical Conferences for Doctors',
  'Financial Strategy Summits APAC',
  'Digital Marketing Events USA',
  'Global Health Symposiums 2026',
  'Environmental Sustainability Forums',
  'International Business Leadership',
  'AI and Machine Learning Workshops',
  'Cybersecurity & Privacy Seminars',
  'Renewable Energy Technology Expo',
  'Top UX/UI Design Conferences',
  'Cloud Computing & DevOps Trends',
  'Pharmaceutical R&D Conferences',
  'Biotech Investment Conferences',
  'Aerospace & Defense Industry Events',
  'Future of Work HR Summits',
  'E-commerce & Retail Technology',
  'Food & Agriculture Innovation',
  'Non-profit Sector Conferences',
  'Best Project Management Certs',
  'Women in Technology Leadership',
  'Start-up Pitch Competitions 2025',
  'Virtual Reality & Gaming Expo',
  'Construction & Real Estate Forums',
  'Data Science & Analytics Training',
  'Hospitality Management Events',
  'FinTech and Blockchain Adoption',
  'Sustainable Fashion Conferences',
  'Public Policy & Governance Summits',
];

const QuickLinksSection = () => (
  <section className="py-2 bg-background">
    <div className="container mx-auto max-w-6xl text-center px-4">
      
      <h2 className="text-xl md:text-2xl font-extrabold mb-4 text-primary">Top Trending Conference Searches & Events</h2>
      
      {/* 💥 HIGHLY RESPONSIVE GRID: Columns adjust from 2 to 6, then 5. */}
      {/* gap-1 on mobile, gap-x-2/gap-y-1 on sm, gap-3 on md+ */}
      <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-x-2 sm:gap-y-1 md:grid-cols-5 md:gap-3 lg:gap-4 mb-4">
        {quickLinks.map((text, i) => (
          <Link
            key={i}
            to="/contact" 
            // 💥 HIGHLY RESPONSIVE STYLING:
            // Text size is tiniest on mobile, slightly larger on sm, and final size on md+.
            // Padding scales down for mobile to prevent overflow.
            className="block px-1.5 py-1 text-[10px] sm:text-[11px] md:text-[11.5px] rounded-lg 
                       text-textPrimary font-medium transition-transform duration-200 
                       hover:scale-[1.03] hover:text-accent"
            title={`Find conferences related to: ${text}`}
            aria-label={`Search conferences for ${text}`}
          >
            {text}
          </Link>
        ))}
      </div>
      
      <p className="text-textSecondary text-xs">
        Can't find it? <Link to="/contact" className="text-accent underline hover:text-primary transition">Contact us</Link> for personalized recommendations.
      </p>
    </div>
  </section>
);

export default QuickLinksSection;