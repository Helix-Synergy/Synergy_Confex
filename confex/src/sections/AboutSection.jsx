import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';


import { FaBullseye, FaLightbulb, FaGlobe } from 'react-icons/fa';

const features = [
  {
    icon: <FaBullseye className="text-accent text-3xl mb-2" />,
    title: 'Our Mission',
    desc: 'To connect minds and inspire innovation through world-class conferences.'
  },
  {
    icon: <FaLightbulb className="text-primary text-3xl mb-2" />,
    title: 'Our Vision',
    desc: 'Empowering professionals to shape the future of health, wellness, and technology.'
  },
  {
    icon: <FaGlobe className="text-secondary text-3xl mb-2" />,
    title: 'Our Impact',
    desc: 'Global reach with thousands of attendees and industry leaders every year.'
  },
];

const AboutSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto flex flex-col items-center justify-center gap-8">
      <div className="w-full max-w-3xl text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-primary">About Synergy Confex</h2>
        <p className="text-lg text-textSecondary mb-8 max-w-xl">Learn more about our mission, vision, and the impact we create in the world of conferences.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {features.map((f, i) => (
            <div key={i} className="bg-background rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300 animate-fade-in">
              {f.icon}
              <h3 className="font-bold text-lg mb-1 text-primary">{f.title}</h3>
              <p className="text-textSecondary text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
        <Link to="/about">
          <Button variant="accent">Go to About Page</Button>
        </Link>
      </div>
    </div>
  </section>
);

export default AboutSection;
