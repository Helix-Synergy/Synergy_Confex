import React from 'react';

const sponsors = [
  'https://picsum.photos/100/50?random=11',
  'https://picsum.photos/100/50?random=12',
  'https://picsum.photos/100/50?random=13',
  'https://picsum.photos/100/50?random=14',
  'https://picsum.photos/100/50?random=15',
  'https://picsum.photos/100/50?random=16',
  'https://picsum.photos/100/50?random=17',
  'https://picsum.photos/100/50?random=18',
];

const Sponsors = () => {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-textPrimary mb-12">Our Sponsors</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {sponsors.map((logo, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-md">
              <img src={logo} alt={`Sponsor ${index + 1}`} className="w-full h-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sponsors;
