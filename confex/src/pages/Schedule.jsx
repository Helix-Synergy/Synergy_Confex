import React from 'react';
import Card from '../components/UI/Card';

const scheduleItems = [
  { time: '9:00 AM', event: 'Registration & Welcome Coffee', date: 'March 15, 2026' },
  { time: '10:00 AM', event: 'Opening Keynote: Future of Global Health', date: 'March 15, 2026' },
  { time: '11:30 AM', event: 'Panel Discussion: Digital Health Innovations', date: 'March 15, 2026' },
  { time: '2:00 PM', event: 'Workshop: AI in Medical Diagnostics', date: 'March 15, 2026' },
  { time: '4:00 PM', event: 'Networking Break', date: 'March 15, 2026' },
  { time: '9:00 AM', event: 'Keynote: Biotechnology Breakthroughs', date: 'March 16, 2026' },
  { time: '10:30 AM', event: 'Concurrent Sessions: Research Presentations', date: 'March 16, 2026' },
  { time: '1:00 PM', event: 'Lunch & Poster Session', date: 'March 16, 2026' },
  { time: '3:00 PM', event: 'Workshop: Public Health Policy', date: 'March 16, 2026' },
  { time: '5:00 PM', event: 'Closing Remarks & Networking', date: 'March 17, 2026' }
];

const Schedule = () => {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-textPrimary mb-12 text-center">Synergy Confex 2026 Schedule</h1>
        <div className="max-w-4xl mx-auto">
          {scheduleItems.map((item, index) => (
            <div key={index} className="flex mb-8">
              <div className="flex-shrink-0 w-24 text-right pr-4">
                <div className="text-lg font-semibold text-primary">{item.time}</div>
                <div className="text-sm text-textSecondary">{item.date}</div>
              </div>
              <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full mt-2"></div>
              <Card className="ml-4 flex-1">
                <p className="text-lg text-textPrimary">{item.event}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
