import React from 'react';


const Card = ({ children, className = '' }) => {
  return (
    <div
  className={`bg-background shadow-lg rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl ${className}`}
      style={{ minHeight: '320px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      {children}
    </div>
  );
};

export default Card;
