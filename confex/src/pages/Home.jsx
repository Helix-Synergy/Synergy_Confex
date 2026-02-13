import QuickLinksSection from '../sections/QuickLinksSection';
import React from 'react';


import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import AboutSection from '../sections/AboutSection';
import ConferencesSection from '../sections/ConferencesSection';
import ScheduleSection from '../sections/ScheduleSection';
import PricingSection from '../sections/PricingSection';
import SponsorsSection from '../sections/SponsorsSection';

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-28 flex items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent animate-gradient-x">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent via-primary to-transparent pointer-events-none animate-pulse" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent drop-shadow-lg animate-fade-in">
            Synergy Confex 2026
          </h1>
          <p className="text-2xl md:text-3xl mb-10 font-medium text-white/90 animate-fade-in delay-200">
            Connecting minds, shaping futures in global conferences
          </p>
          <Button variant="accent" className="text-lg px-8 py-3 shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-300 animate-fade-in delay-300">
            Register Now
          </Button>
        </div>
      </section>

  {/* 5 Home Sections */}
  <AboutSection />
  <ConferencesSection />
  <ScheduleSection />
  <PricingSection />
  <SponsorsSection />
  <QuickLinksSection />
    </div>
  );
};

export default Home;
