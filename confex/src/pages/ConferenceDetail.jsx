import React from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/UI/Card';

const conferenceDetails = {
  'global-health-2026': {
    name: 'Global Health & Wellness Summit 2026',
    date: 'March 15-17, 2026',
    location: 'New York, USA',
    description: 'Join leading experts in global health and wellness for three days of inspiring talks, workshops, and networking opportunities.',
    image: 'https://picsum.photos/800/400?random=2'
  },
  'medical-research-2026': {
    name: 'International Medical Research Conference 2026',
    date: 'April 20-22, 2026',
    location: 'London, UK',
    description: 'Explore the latest breakthroughs in medical research and their impact on patient care and treatment outcomes.',
    image: 'https://picsum.photos/800/400?random=3'
  },
  'public-health-2026': {
    name: 'World Public Health Congress 2026',
    date: 'May 10-12, 2026',
    location: 'Sydney, Australia',
    description: 'Discuss global public health challenges and innovative solutions with policymakers and health professionals.',
    image: 'https://picsum.photos/800/400?random=4'
  },
  'digital-health-2026': {
    name: 'Digital Health & AI in Medicine Expo 2026',
    date: 'June 5-7, 2026',
    location: 'San Francisco, USA',
    description: 'Discover how AI and digital technologies are transforming healthcare delivery and medical diagnostics.',
    image: 'https://picsum.photos/800/400?random=5'
  },
  'nursing-2026': {
    name: 'Global Nursing & Patient Care Forum 2026',
    date: 'July 15-17, 2026',
    location: 'Toronto, Canada',
    description: 'Advance your nursing practice with insights from global leaders in patient care and healthcare innovation.',
    image: 'https://picsum.photos/800/400?random=6'
  },
  'biotech-2026': {
    name: 'Pharma & Biotechnology Innovations Summit 2026',
    date: 'August 20-22, 2026',
    location: 'Berlin, Germany',
    description: 'Explore cutting-edge developments in pharmaceuticals and biotechnology that are shaping the future of medicine.',
    image: 'https://picsum.photos/800/400?random=7'
  }
};

const ConferenceDetail = () => {
  const { id } = useParams();
  const conference = conferenceDetails[id];

  if (!conference) {
    return <div className="min-h-screen bg-background py-16 text-center">Conference not found</div>;
  }

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto">
          <img src={conference.image} alt={conference.name} className="w-full h-64 object-cover rounded-t-lg mb-6" />
          <h1 className="text-3xl font-bold text-textPrimary mb-4">{conference.name}</h1>
          <p className="text-lg text-textSecondary mb-2"><strong>Date:</strong> {conference.date}</p>
          <p className="text-lg text-textSecondary mb-6"><strong>Location:</strong> {conference.location}</p>
          <p className="text-lg text-textSecondary mb-6">{conference.description}</p>
          <p className="text-lg text-textSecondary">
            Speakers for this conference will be announced on its subdomain.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default ConferenceDetail;
