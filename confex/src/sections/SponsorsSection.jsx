import React from 'react';
import Button from '../components/UI/Button';

const sponsors = [
  { name: 'MedTech', logo: null },
  { name: 'WellnessPro', logo: null },
  { name: 'HealthX', logo: null },
  { name: 'BioLife', logo: null },
  { name: 'PharmaPlus', logo: null },
  { name: 'CareFirst', logo: null },
  { name: 'LifeWell', logo: null },
  { name: 'VitaCorp', logo: null },
];

const SponsorsSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto max-w-4xl text-center">
      <h2 className="text-4xl font-extrabold mb-8 text-accent">Our Sponsors</h2>
      <div className="relative overflow-hidden group">
        <div
          className="flex gap-8 animate-marquee group-hover:[animation-play-state:paused]"
          style={{ willChange: 'transform' }}
        >
          {sponsors.concat(sponsors).map((s, i) => (
            <div
              key={i}
              className="bg-background border border-accent/10 rounded-xl flex flex-col items-center justify-center p-6 shadow-sm min-w-[160px] min-h-[80px]"
            >
              <div className="w-20 h-10 bg-background rounded mb-2 flex items-center justify-center text-textSecondary text-lg font-bold">Logo</div>
              <span className="text-sm text-textSecondary">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
      <Button variant="accent" className="mt-8">Become a Sponsor</Button>
    </div>
    <style>{`
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-marquee {
        animation: marquee 30s linear infinite;
      }
    `}</style>
  </section>
);

export default SponsorsSection;
