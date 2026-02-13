import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-textSecondary mb-8">Oops! The page you are looking for does not exist.</p>
      <Link to="/" className="text-primary font-semibold hover:underline">Go back to Home</Link>
    </div>
  );
};

export default NotFound;
