import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/UI/Card';

const conferences = [
  {
    id: 'global-health-2026',
    name: 'Global Health & Wellness Summit 2026',
    date: 'March 15-17, 2026',
    location: 'New York, USA',
    image: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: 'medical-research-2026',
    name: 'International Medical Research Conference 2026',
    date: 'April 20-22, 2026',
    location: 'London, UK',
    image: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: 'public-health-2026',
    name: 'World Public Health Congress 2026',
    date: 'May 10-12, 2026',
    location: 'Sydney, Australia',
    image: 'https://picsum.photos/400/300?random=4'
  },
  {
    id: 'digital-health-2026',
    name: 'Digital Health & AI in Medicine Expo 2026',
    date: 'June 5-7, 2026',
    location: 'San Francisco, USA',
    image: 'https://picsum.photos/400/300?random=5'
  },
  {
    id: 'nursing-2026',
    name: 'Global Nursing & Patient Care Forum 2026',
    date: 'July 15-17, 2026',
    location: 'Toronto, Canada',
    image: 'https://picsum.photos/400/300?random=6'
  },
  {
    id: 'biotech-2026',
    name: 'Pharma & Biotechnology Innovations Summit 2026',
    date: 'August 20-22, 2026',
    location: 'Berlin, Germany',
    image: 'https://picsum.photos/400/300?random=7'
  }
];

const Conferences = () => {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-textPrimary mb-12 text-center">Synergy Confex 2026 Conferences</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {conferences.map((conf) => (
            <Link key={conf.id} to={`/conferences/${conf.id}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <img src={conf.image} alt={conf.name} className="w-full h-48 object-cover rounded-t-lg mb-4" />
                <h3 className="text-xl font-semibold text-textPrimary mb-2">{conf.name}</h3>
                <p className="text-textSecondary mb-1">{conf.date}</p>
                <p className="text-textSecondary">{conf.location}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Conferences;
