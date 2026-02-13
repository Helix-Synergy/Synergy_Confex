
import { useState } from 'react';
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';




const pricingTiers = [
  {
    name: 'Standard',
    price: '$99',
    features: ['Access to all sessions', 'Conference materials', 'Networking lunch'],
    accent: false,
  },
  {
    name: 'Premium',
    price: '$199',
    features: ['All Standard features', 'VIP seating', 'Speaker meet & greet'],
    accent: true,
  },
  {
    name: 'Group',
    price: '$499',
    features: ['5 Standard tickets', 'Reserved table', 'Company logo in program'],
    accent: false,
  },
];

const PricingSection = () => {
  const [type, setType] = useState('Individual');
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-10 mb-12">
    <div className="w-full max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-extrabold mb-4 text-primary">Pricing & Registration</h2>
            <p className="text-lg text-textSecondary mb-6 max-w-xl">Find out about ticket options, pricing, and register for your spot at our next event.</p>
            <div className="flex justify-center md:justify-start mb-4">
              <button
                className={`px-4 py-2 rounded-l-lg font-semibold border border-primary/30 ${type === 'Individual' ? 'bg-primary text-textOnPrimary' : 'bg-background text-primary'}`}
                onClick={() => setType('Individual')}
              >
                Individual
              </button>
              <button
                className={`px-4 py-2 rounded-r-lg font-semibold border border-primary/30 ${type === 'Group' ? 'bg-primary text-textOnPrimary' : 'bg-background text-primary'}`}
                onClick={() => setType('Group')}
              >
                Group
              </button>
            </div>
            <Link to="/pricing">
              <Button variant="primary">Go to Pricing Page</Button>
            </Link>
          </div>
        </div>
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers
            .filter(tier => type === 'Individual' ? tier.name !== 'Group' : tier.name === 'Group')
            .map((tier, i) => (
              <div
                key={i}
                className={`rounded-2xl shadow-md p-8 flex flex-col items-center bg-background border-2 ${tier.accent ? 'border-primary scale-105 z-10' : 'border-background'} hover:shadow-xl transition-all duration-300`}
              >
                <span className={`mb-2 px-3 py-1 rounded-full text-xs font-bold ${tier.accent ? 'bg-primary/10 text-primary' : 'bg-background text-textSecondary'}`}>{tier.name}</span>
                <div className="text-3xl font-extrabold mb-2 text-primary">{tier.price}</div>
                <ul className="mb-4 text-textSecondary text-sm space-y-1">
                  {tier.features.map((f, j) => (
                    <li key={j}>• {f}</li>
                  ))}
                </ul>
                <Link to="/pricing" className="w-full">
                  <Button variant={tier.accent ? 'primary' : 'secondary'} className="w-full">Select</Button>
                </Link>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
