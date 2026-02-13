import React from 'react';

const Button = ({ children, onClick, className = '', variant = 'primary' }) => {
  // Enhanced base classes for better styling and focus handling
  const baseClasses = `
    px-5 py-2.5 rounded-xl font-bold tracking-wide 
    shadow-lg transition-all duration-300 ease-out 
    focus:outline-none focus:ring-4 
    active:scale-[0.98] transform 
    text-sm sm:text-base
  `;

  // Assume text on colored variants is white for maximum contrast
  const textOnColored = 'text-white'; 

  const variants = {
    // Primary: Focus ring matches the primary color
    primary: `bg-primary ${textOnColored} 
              hover:bg-primary/80 hover:shadow-xl 
              focus:ring-primary/50`,
              
    // Secondary: Focus ring matches the secondary color
    secondary: `bg-secondary ${textOnColored} 
                hover:bg-secondary/80 hover:shadow-xl
                focus:ring-secondary/50`,
                
    // Accent: Focus ring matches the accent color (Ideal for CTAs)
    accent: `bg-accent ${textOnColored} 
             hover:bg-accent/80 hover:shadow-xl 
             focus:ring-accent/50`,

    // Optional: Ghost/Outline style, using textPrimary for border/text
    outline: `bg-transparent text-primary border-2 border-primary 
              hover:bg-primary/10 hover:shadow-md 
              focus:ring-primary/50`,
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;