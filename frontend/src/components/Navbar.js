import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { 
      name: 'Services', 
      href: '#',
      dropdown: [
        { name: 'Turnkey Construction', href: '/services/turnkey' },
        { name: 'Construction Contract', href: '/services/contract' },
        { name: 'Architectural Design', href: '/services/architectural' },
        { name: 'Interior Design', href: '/services/interior' }
      ]
    },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-xs sm:text-sm">
          <div className="flex items-center space-x-4">
            <a href="tel:+919965526278" className="flex items-center space-x-2 hover:text-blue-400 transition">
              <FaPhone />
              <span className="hidden xs:inline">+91 99655 26278</span>
              <span className="xs:hidden">Call</span>
            </a>
            <a href="mailto:Sreemeenakchi2001@gmail.com" className="hidden sm:flex items-center space-x-2 hover:text-blue-400 transition">
              <FaEnvelope />
              <span>Sreemeenakchi2001@gmail.com</span>
            </a>
          </div>
          <div className="flex lg:hidden items-center">
            <Link to="/contact" className="bg-primary-600 text-white px-3 py-1 rounded-full text-[10px] uppercase font-bold hover:bg-primary-700 transition">
              Get Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center"
            >
              <div className="flex items-center space-x-3">
              <img 
                src="/logo.png" 
                alt="Sree Meenakshi Developers Logo" 
                className="h-10 w-auto"
              />
              <h1 className="text-lg sm:text-2xl font-bold gradient-text">Sree Meenakshi Developers</h1>
            </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  {item.dropdown ? (
                    <div className="relative group">
                      <button 
                        className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 font-medium transition py-2"
                        onMouseEnter={() => setIsServicesOpen(true)}
                        onMouseLeave={() => setIsServicesOpen(false)}
                      >
                        <span>{item.name}</span>
                        <FaChevronDown className="text-xs" />
                      </button>
                      
                      {/* Dropdown Menu */}
                      <div 
                        className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2`}
                        onMouseEnter={() => setIsServicesOpen(true)}
                        onMouseLeave={() => setIsServicesOpen(false)}
                      >
                        {item.dropdown.map((dropdownItem) => (
                          <Link
                            key={dropdownItem.name}
                            to={dropdownItem.href}
                            className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition first:rounded-t-lg last:rounded-b-lg"
                          >
                            {dropdownItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className="text-gray-700 hover:text-primary-600 font-medium transition"
                    >
                      {item.name}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:block"
            >
              <Link
                to="/contact"
                className="bg-primary-600 text-white px-6 py-2 rounded-full hover:bg-primary-700 transition transform hover:scale-105"
              >
                Get Quote
              </Link>
            </motion.div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-gray-700 p-2 -mr-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden mobile-menu ${isMobileMenuOpen ? 'active' : ''} fixed top-0 left-0 w-72 h-full bg-white shadow-2xl z-40 overflow-y-auto`}>
          <div className="p-4">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                <img 
                  src="/logo.png" 
                  alt="Sree Meenakshi Developers Logo" 
                  className="h-8 w-auto"
                />
                <h2 className="text-xl font-bold gradient-text">Sree Meenakshi Developers</h2>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-700"
              >
                <FaTimes size={24} />
              </button>
            </div>
            <nav className="space-y-4">
              {navItems.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={() => setIsServicesOpen(!isServicesOpen)}
                        className="flex items-center justify-between w-full text-gray-700 hover:text-primary-600 font-medium transition py-3"
                      >
                        <span>{item.name}</span>
                        <FaChevronDown className="text-xs" />
                      </button>
                      {isServicesOpen && (
                        <div className="ml-4 mt-2 space-y-2">
                          {item.dropdown.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.name}
                              to={dropdownItem.href}
                              className="block py-3 text-gray-600 hover:text-primary-600 transition"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {dropdownItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className="block text-gray-700 hover:text-primary-600 font-medium transition py-3"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="block bg-primary-600 text-white px-6 py-3 rounded-full text-center hover:bg-primary-700 transition"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Quote
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
