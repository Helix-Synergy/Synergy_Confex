import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';


import { FaRegCalendarAlt, FaMicrophone, FaUsers, FaHandshake } from 'react-icons/fa';

const events = [
  {
    time: '09:00 AM',
    title: 'Opening Keynote',
    description: 'Kick off the conference with inspiring words from our keynote speaker.',
    icon: <FaMicrophone className="text-accent text-2xl" />,
  },
  {
    time: '10:30 AM',
    title: 'Panel Discussion',
    description: 'Industry leaders discuss the future of health and wellness.',
    icon: <FaUsers className="text-primary text-2xl" />,
  },
  {
    time: '12:00 PM',
    title: 'Networking Lunch',
    description: 'Connect with peers and enjoy a delicious meal.',
    icon: <FaHandshake className="text-secondary text-2xl" />,
  },
  {
    time: '02:00 PM',
    title: 'Workshops',
    description: 'Hands-on sessions with experts in various fields.',
    icon: <FaRegCalendarAlt className="text-accent text-2xl" />,
  },
];

const ScheduleSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-10 mb-12">
    <div className="w-full max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-extrabold mb-4 text-accent">Conference Schedule</h2>
          <p className="text-lg text-textSecondary mb-6 max-w-xl">
            Check out the detailed schedule for our upcoming events and plan your participation.
          </p>
          <Link to="/schedule">
            <Button variant="accent">Go to Schedule Page</Button>
          </Link>
        </div>
      </div>
      {/* Timeline */}
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-accent/30 to-primary/10 rounded-full" />
        <ul className="space-y-10">
          {events.map((event, idx) => (
            <li key={idx} className="relative flex items-start group">
              <div className="z-10 flex flex-col items-center mr-8">
                <div className="w-12 h-12 rounded-full bg-background border-2 border-accent flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                  {event.icon}
                </div>
                {idx < events.length - 1 && (
                  <div className="flex-1 w-1 bg-accent/20 mt-1 mb-1" />
                )}
              </div>
              <div className="bg-background rounded-xl shadow-lg p-6 flex-1 transition-all duration-300 group-hover:shadow-2xl">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-accent font-bold text-lg">{event.time}</span>
                  <span className="font-semibold text-primary text-xl">{event.title}</span>
                </div>
                <p className="text-textSecondary">{event.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default ScheduleSection;
