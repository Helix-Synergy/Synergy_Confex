import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';


const conferences = [
  {
    title: 'Global Health Summit',
    date: 'March 12, 2026',
    desc: 'Explore the latest in global health innovation with world-renowned speakers.',
    badge: 'Upcoming',
    color: 'accent',
  },
  {
    title: 'Wellness & Lifestyle Expo',
    date: 'April 8, 2026',
    desc: 'Dive into wellness trends, workshops, and networking with industry leaders.',
    badge: 'Popular',
    color: 'secondary',
  },
  {
    title: 'Medical Innovation Forum',
    date: 'May 20, 2026',
    desc: 'Discover breakthroughs in medical technology and connect with innovators.',
    badge: 'Featured',
    color: 'primary',
  },
];

const ConferencesSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-10 mb-12">
    <div className="w-full max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-extrabold mb-4 text-secondary">Upcoming Conferences</h2>
          <p className="text-lg text-textSecondary mb-6 max-w-xl">Explore our lineup of upcoming conferences and events across the globe.</p>
          <Link to="/conferences">
            <Button variant="secondary">Go to Conferences Page</Button>
          </Link>
        </div>
      </div>
      {/* Conference Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {conferences.map((conf, i) => (
          <div key={i} className={`bg-background rounded-2xl shadow-md p-8 flex flex-col items-start hover:shadow-xl transition-shadow duration-300 border-t-4 border-${conf.color}`}>
            <span className={`mb-2 px-3 py-1 rounded-full text-xs font-bold bg-${conf.color}/10 text-${conf.color}`}>{conf.badge}</span>
            <h3 className="text-2xl font-bold mb-2 text-primary">{conf.title}</h3>
            <span className="text-sm text-textSecondary mb-2">{conf.date}</span>
            <p className="text-textSecondary mb-4">{conf.desc}</p>
            <Link to="/conferences">
              <Button variant={conf.color} className="w-full">Learn More</Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ConferencesSection;
