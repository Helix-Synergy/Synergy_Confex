import React, { useState, useEffect, useRef, useCallback } from 'react';
import Logo from '../assets/Synergy_Confex_Logo-removebg-preview.png';
import { Link, useLocation } from 'react-router-dom';
import { FaCalendarAlt, FaTicketAlt, FaUsers, FaEnvelope, FaHome, FaInfoCircle, FaBars, FaTimes, FaMicrophoneAlt } from 'react-icons/fa';

const navLinks = [
  { to: '/', label: 'Home', icon: <FaHome /> },
  { to: '/about', label: 'About', icon: <FaInfoCircle /> },
  { to: '/conferences', label: 'Conferences', icon: <FaMicrophoneAlt /> },
  { to: '/schedule', label: 'Schedule', icon: <FaCalendarAlt /> },
  { to: '/tickets', label: 'Tickets', icon: <FaTicketAlt /> },
  { to: '/sponsors', label: 'Sponsors', icon: <FaUsers /> },
  { to: '/contact', label: 'Contact', icon: <FaEnvelope /> },
];

const MAGIC_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'; 

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navContainerRef = useRef(null);
  const navRefs = useRef([]);
  
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0, opacity: 0 });

  // --- Utility Classes ---
  
  // 🟢 FIX 1: Apply font-bold to ALL links to prevent width jump.
  const desktopLinkClasses = (isActive) => (
    `flex items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 relative overflow-hidden font-bold 
    ${isActive 
  ? 'border border-accent text-accent bg-background/80 shadow-sm' 
      : 'border border-transparent text-textPrimary hover:text-accent hover:border-accent/50' 
    }`
  );

  const mobileLinkClasses = (isActive) => (`
    // 🟢 FIX 1: Apply font-bold to ALL links to prevent width jump.
    flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-300 relative text-lg font-medium font-bold
    ${isActive 
  ? 'border border-accent text-accent bg-background/80 shadow-sm' 
      : 'border border-transparent text-textPrimary hover:text-accent hover:bg-accent/10'
    }
  `);

  // --- Effects and Handlers (Magic Indicator Logic) ---
  
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const updateIndicator = useCallback(() => {
    const activeIndex = navLinks.findIndex(link => 
      location.pathname === link.to || (link.to !== '/' && location.pathname.startsWith(link.to))
    );
    
    const activeElement = navRefs.current[activeIndex];
    const containerElement = navContainerRef.current;
    
    if (activeElement && containerElement) {
      const { clientWidth } = activeElement;
      const containerRect = containerElement.getBoundingClientRect(); 
      const elementRect = activeElement.getBoundingClientRect();

      setIndicatorStyle({
        width: clientWidth,
        // Calculate position relative to the main container
        left: elementRect.left - containerRect.left, 
        opacity: 1,
      });
    } else {
      setIndicatorStyle({ width: 0, left: 0, opacity: 0 });
    }
  }, [location.pathname]);

  useEffect(() => {
    updateIndicator();
    const timeout = setTimeout(updateIndicator, 100); 
    window.addEventListener('resize', updateIndicator);
    return () => {
      window.removeEventListener('resize', updateIndicator);
      clearTimeout(timeout);
    };
  }, [updateIndicator]);
  
  // --- Renderer for Mobile Menu ---

  const renderMobileMenu = () => {
    const LINK_EASING = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'; 
    const itemCount = navLinks.length;
    const delayStep = 50; 

    return (
      <div
        className={`md:hidden absolute w-full bg-background shadow-xl transition-all duration-300 ease-in-out overflow-hidden
          ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <ul className="flex flex-col p-4 space-y-1">
          {navLinks.map(({ to, label, icon }, index) => {
            const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
            const delay = isMenuOpen 
              ? `${index * delayStep}ms`
              : `${(itemCount - 1 - index) * delayStep}ms`;
            
            return (
              <li 
                key={to}
                className={`transition-all duration-300`}
                style={{
                  transform: isMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
                  opacity: isMenuOpen ? 1 : 0,
                  transitionDelay: delay,
                  transitionTimingFunction: LINK_EASING
                }}
              >
                <Link
                  to={to}
                  className={mobileLinkClasses(isActive)}
                  onClick={toggleMenu}
                >
                  {icon} {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  // --- Component Render ---

  return (
  <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md shadow-lg text-textPrimary transition-all duration-300">
      <div className="container mx-auto flex justify-between items-center py-3 px-4 md:px-6">
        {/* Logo/Brand Name */}
        <Link 
          to="/" 
          className="flex items-center gap-2 md:gap-2.5 whitespace-nowrap truncate min-w-0"
          onClick={() => setIsMenuOpen(false)}
        >
          <img 
            src={Logo} 
            alt="Synergy Confex Logo" 
            className="w-[38px] h-[38px] md:w-[44px] md:h-[44px] lg:w-[50px] lg:h-[50px] object-contain flex-shrink-0"
            style={{ minWidth: 38, minHeight: 38 }}
          />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold text-2xl tracking-tight truncate">Synergy Confex</span>
        </Link>
        
        {/* Desktop/Tablet Navigation Container */}
        <div className="hidden md:block relative">
          
          {/* MAGIC MOVING INDICATOR BAR */}
          <div 
            className="absolute bottom-0 h-0.5 bg-accent rounded-full transition-all duration-500"
            style={{ 
              width: indicatorStyle.width,
              opacity: indicatorStyle.opacity,
              transform: `translateX(${indicatorStyle.left}px)`, 
              transitionTimingFunction: MAGIC_EASING,
              zIndex: 10,
            }}
          />
          
          {/* Navigation Links */}
          <ul ref={navContainerRef} className="flex space-x-1 md:space-x-2 lg:space-x-6 text-base md:text-lg font-medium items-end">
            {navLinks.map(({ to, label, icon }, idx) => {
              const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
              return (
                <li key={to} className="relative z-20"> 
                  <Link
                    to={to}
                    title={label}
                    className={desktopLinkClasses(isActive)}
                    ref={el => navRefs.current[idx] = el}
                  >
                    {icon}
                    <span className="hidden lg:inline">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        
        {/* Mobile Menu Button (Hamburger) */}
        <button 
          className="md:hidden p-2 rounded-lg text-textPrimary hover:bg-accent/10 transition-colors duration-200"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>
      {renderMobileMenu()}
    </nav>
  );
};

export default Navbar;