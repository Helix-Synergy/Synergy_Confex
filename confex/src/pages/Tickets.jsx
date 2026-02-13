import React from 'react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const TicketsOptions = [
  {
    name: 'Standard Pass',
    price: '$299',
    features: ['Access to all sessions', 'Conference materials', 'Networking events']
  },
  {
    name: 'VIP Pass',
    price: '$599',
    features: ['All Standard Pass features', 'VIP seating', 'Exclusive workshops', 'Meet & greet with speakers']
  },
  {
    name: 'Student Pass',
    price: '$149',
    features: ['Access to all sessions', 'Conference materials', 'Student lounge access']
  }
];

const Tickets = () => {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-textPrimary mb-12 text-center">Ticket & Pass Options</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {TicketsOptions.map((option, index) => (
            <Card key={index} className="text-center">
              <h2 className="text-2xl font-semibold mb-4 text-textPrimary">{option.name}</h2>
              <p className="text-3xl font-bold mb-6 text-primary">{option.price}</p>
              <ul className="mb-6 text-textSecondary">
                {option.features.map((feature, i) => (
                  <li key={i} className="mb-2">{feature}</li>
                ))}
              </ul>
              <Button variant="primary">Buy Now</Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tickets;
