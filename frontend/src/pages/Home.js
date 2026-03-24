import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheckCircle, FaHome, FaBuilding, FaRulerCombined, FaPaintRoller, FaTools, FaDraftingCompass, FaStar, FaQuoteLeft, FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaInstagram, FaFacebook, FaTwitter, FaLinkedin, FaComments, FaTimes, FaPaperPlane, FaRobot, FaDownload } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import PortfolioSection from '../components/PortfolioSection';

const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      type: 'bot',
      message: 'Hello! Welcome to Sree Meenakshi Developers! How can I help you today?',
      options: [
        { text: 'View Projects', action: 'projects' },
        { text: 'Get Quote', action: 'quote' },
        { text: 'Contact Us', action: 'contact' },
        { text: 'Services', action: 'services' }
      ]
    }
  ]);

  // Add custom styles for continuous scrolling
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes scroll {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(-50%);
        }
      }
      
      .animate-scroll {
        animation: scroll 30s linear infinite;
        display: flex;
        width: fit-content;
      }
      
      .animate-scroll:hover {
        animation-play-state: paused;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Chat functions
  const handleOptionClick = (action, text) => {
    const userMessage = {
      type: 'user',
      message: text
    };
    setChatMessages([...chatMessages, userMessage]);

    // Generate bot response based on action
    let botResponse = {};
    switch (action) {
      case 'projects':
        botResponse = {
          type: 'bot',
          message: 'Great! We have amazing projects including Modern Villas, Luxury Apartments, Commercial Complexes, and more. Would you like to see our portfolio?',
          options: [
            { text: 'Show Residential Projects', action: 'residential' },
            { text: 'Show Commercial Projects', action: 'commercial' },
            { text: 'View All Projects', action: 'all-projects' }
          ]
        };
        break;
      case 'quote':
        botResponse = {
          type: 'bot',
          message: 'Great! I\'m downloading our detailed brochure with all our services and pricing information. This will help you understand our offerings better!',
          options: [
            { text: 'Download Brochure', action: 'download-brochure' },
            { text: 'View Projects', action: 'projects' },
            { text: 'Contact Us', action: 'contact' }
          ]
        };
        break;
      case 'contact':
        botResponse = {
          type: 'bot',
          message: 'You can reach us through multiple ways:\n\n📞 Phone: +91 99655 26278\n📧 Email: Sreemeenakchi2001@gmail.com\n🏢 Visit our office in Bangalore\n\nOr fill out the contact form on our website!',
          options: [
            { text: 'Call Now', action: 'call' },
            { text: 'Send Email', action: 'email' },
            { text: 'Visit Contact Page', action: 'contact-page' }
          ]
        };
        break;
      case 'services':
        botResponse = {
          type: 'bot',
          message: 'We offer comprehensive construction services including:\n\n🏗️ Turnkey Construction\n📐 Architectural Design\n🎨 Interior Design\n📋 Construction Contracts\n\nWhich service interests you?',
          options: [
            { text: 'Turnkey Construction', action: 'turnkey' },
            { text: 'Architectural Design', action: 'architectural' },
            { text: 'Interior Design', action: 'interior' },
            { text: 'Construction Contract', action: 'contract' }
          ]
        };
        break;
      case 'residential':
        botResponse = {
          type: 'bot',
          message: 'Our residential projects include Modern Villas, Luxury Apartments, Independent Houses, Townhouses, and Penthouses. Each project showcases our commitment to quality and innovation.',
          options: [
            { text: 'Download Brochure', action: 'download-brochure' },
            { text: 'View All Projects', action: 'all-projects' }
          ]
        };
        break;
      case 'commercial':
        botResponse = {
          type: 'bot',
          message: 'Our commercial projects include Office Buildings, Commercial Complexes, and retail spaces. We deliver functional and aesthetically pleasing commercial properties.',
          options: [
            { text: 'Download Brochure', action: 'download-brochure' },
            { text: 'View All Projects', action: 'all-projects' }
          ]
        };
        break;
      case 'all-projects':
        botResponse = {
          type: 'bot',
          message: 'Perfect! Redirecting you to our projects page where you can explore all our completed and ongoing projects.',
          options: [
            { text: 'Download Brochure', action: 'download-brochure' },
            { text: 'Contact Us', action: 'contact' }
          ]
        };
        // Redirect to projects page
        setTimeout(() => {
          window.location.href = '/projects';
        }, 2000);
        break;
      case 'download-brochure':
        botResponse = {
          type: 'bot',
          message: 'Perfect! Your brochure is being downloaded. It contains detailed information about our services, project portfolio, and pricing. Thank you for your interest!',
          options: [
            { text: 'View Projects', action: 'projects' },
            { text: 'Contact Us', action: 'contact' },
            { text: 'Back to Menu', action: 'menu' }
          ]
        };
        // Download the brochure
        setTimeout(() => {
          fetch('/catalogue.pdf')
            .then(res => res.blob())
            .then(blob => {
              const url = window.URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = url;
              link.download = 'SreeMeenakshiDevelopers-Catalogue.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              window.URL.revokeObjectURL(url);
            })
            .catch(() => window.open('/catalogue.pdf', '_blank'));
        }, 1000);
        break;
      case 'call':
        botResponse = {
          type: 'bot',
          message: 'Great! Calling us at +91 99655 26278. Our team is ready to assist you!',
          options: [
            { text: 'Send Email', action: 'email' },
            { text: 'Back to Menu', action: 'menu' }
          ]
        };
        // Initiate phone call
        setTimeout(() => {
          window.location.href = 'tel:+919965526278';
        }, 1500);
        break;
      case 'email':
        botResponse = {
          type: 'bot',
          message: 'Opening your email client to send a message to Sreemeenakchi2001@gmail.com',
          options: [
            { text: 'Call Us', action: 'call' },
            { text: 'Back to Menu', action: 'menu' }
          ]
        };
        // Open email client
        setTimeout(() => {
          window.location.href = 'mailto:Sreemeenakchi2001@gmail.com';
        }, 1500);
        break;
      case 'contact-page':
        botResponse = {
          type: 'bot',
          message: 'Taking you to our contact page where you can fill out the form and get more information!',
          options: [
            { text: 'Call Now', action: 'call' },
            { text: 'Back to Menu', action: 'menu' }
          ]
        };
        // Redirect to contact page
        setTimeout(() => {
          window.location.href = '/contact';
        }, 2000);
        break;
      case 'turnkey':
      case 'architectural':
      case 'interior':
      case 'contract':
        const serviceNames = {
          'turnkey': 'Turnkey Construction',
          'architectural': 'Architectural Design',
          'interior': 'Interior Design',
          'contract': 'Construction Contract'
        };
        botResponse = {
          type: 'bot',
          message: `Excellent choice! Our ${serviceNames[action]} service is one of our most popular offerings. Would you like to download our detailed brochure?`,
          options: [
            { text: 'Download Brochure', action: 'download-brochure' },
            { text: 'Contact Us', action: 'contact' },
            { text: 'Learn More', action: 'services' }
          ]
        };
        break;
      case 'menu':
        botResponse = {
          type: 'bot',
          message: 'How else can I help you today?',
          options: [
            { text: 'View Projects', action: 'projects' },
            { text: 'Get Quote', action: 'quote' },
            { text: 'Contact Us', action: 'contact' },
            { text: 'Services', action: 'services' }
          ]
        };
        break;
      default:
        botResponse = {
          type: 'bot',
          message: 'Thank you for your message! Our team will get back to you soon. You can also call us at +91 99655 26278 for immediate assistance.',
          options: [
            { text: 'Call Now', action: 'call' },
            { text: 'Back to Menu', action: 'menu' }
          ]
        };
    }

    setTimeout(() => {
      setChatMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        type: 'user',
        message: chatMessage
      };
      setChatMessages([...chatMessages, newMessage]);
      
      // Simulate bot response for custom messages
      setTimeout(() => {
        const botResponse = {
          type: 'bot',
          message: 'Thank you for your message! Our team will get back to you soon. You can also call us at +91 99655 26278 for immediate assistance.',
          options: [
            { text: 'Call Now', action: 'call' },
            { text: 'View Projects', action: 'projects' },
            { text: 'Back to Menu', action: 'menu' }
          ]
        };
        setChatMessages(prev => [...prev, botResponse]);
      }, 1000);
      
      setChatMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCatalogueDownload = () => {
    fetch('/catalogue.pdf')
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'SreeMeenakshiDevelopers-Catalogue.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch(() => {
        window.open('/catalogue.pdf', '_blank');
      });
  };

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setFeaturedProjects([
      {
        id: 1,
        title: 'Modern Villa',
        category: 'Residential',
        price: '0.67 Cr',
        client: 'Mr. Alok Srivastava',
        image: '/Gemini_Generated_Image_9ei5449ei5449ei5.png'
      },
      {
        id: 2,
        title: 'Luxury Apartment',
        category: 'Residential',
        price: '0.70 Cr',
        client: 'Mr. Vikranth Saxena',
        image: '/Gemini_Generated_Image_9ei5449ei5449ei5.png'
      },
      {
        id: 3,
        title: 'Commercial Complex',
        category: 'Commercial',
        price: '1.40 Cr',
        client: 'Mr. Buli Raju',
        image: '/Gemini_Generated_Image_9ei5449ei5449ei5.png'
      }
    ]);

    setTestimonials([
      {
        id: 1,
        name: 'Ravikumar Gandhi',
        rating: 5,
        message: 'BuildCraft is good and trustworthy. The team listens to all construction requirements and tries their level best to satisfy customer needs.',
        project: 'Modern Villa'
      },
      {
        id: 2,
        name: 'Murugesh S',
        rating: 5,
        message: 'Highly recommend if someone wants to construct a new house, industrial facility, commercial complex etc. Flexible and transparent way of working.',
        project: 'Commercial Complex'
      },
      {
        id: 3,
        name: 'Chetan Kadam',
        rating: 5,
        message: 'Very much satisfied with the service provided. Project was completed as per the time line. Extra works were done without additional charges.',
        project: 'Luxury Apartment'
      }
    ]);
  }, []);

  const features = [
    {
      icon: FaHome,
      title: 'PREMIUM CONSTRUCTION',
      description: 'Crafting dream homes with unmatched quality and attention to detail since 2001',
      color: 'text-blue-600',
      stats: { number: '500+', label: 'Happy Families' }
    },
    {
      icon: FaBuilding,
      title: 'EXPERT ARCHITECTURE',
      description: 'Innovative designs that blend aesthetics with functionality for modern living',
      color: 'text-green-600',
      stats: { number: '20+', label: 'Years Experience' }
    },
    {
      icon: FaRulerCombined,
      title: 'QUALITY ASSURANCE',
      description: 'Stringent quality control and premium materials in every project we undertake',
      color: 'text-purple-600',
      stats: { number: '100%', label: 'Satisfaction' }
    },
    {
      icon: FaPaintRoller,
      title: 'TIMELY DELIVERY',
      description: 'On-time project completion with transparent communication throughout the construction journey',
      color: 'text-orange-600',
      stats: { number: '24/7', label: 'Support' }
    }
  ];

  const services = [
    {
      icon: FaTools,
      title: 'Turnkey Construction',
      description: 'Complete hassle-free construction from foundation to finishing touches',
      features: ['End-to-End Solutions', 'Fixed Timeline', 'Budget Assurance'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FaDraftingCompass,
      title: 'Architectural Design',
      description: 'Custom-designed homes that reflect your lifestyle and aspirations',
      features: ['Personalized Designs', '3D Renderings', 'Vastu-Compliant'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: FaBuilding,
      title: 'Construction Contract',
      description: 'Transparent construction services with quality you can trust',
      features: ['Clear Pricing', 'Quality Materials', 'Expert Supervision'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: FaPaintRoller,
      title: 'Interior Design',
      description: 'Transform your space into a beautiful and functional home',
      features: ['Modern Aesthetics', 'Smart Storage', 'Lighting Design'],
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const processSteps = [
    { step: 1, title: 'Raise a Request', description: 'Contact us with your requirements' },
    { step: 2, title: 'Consult our Experts', description: 'Free consultation with our experienced team' },
    { step: 3, title: 'Review our Work', description: 'See our portfolio and previous projects' },
    { step: 4, title: 'Customize your Package', description: 'Tailored solutions to fit your budget' },
    { step: 5, title: 'Book with Us', description: 'Sign the agreement and begin construction' },
    { step: 6, title: 'Receive Plans', description: 'Get detailed architectural plans' },
    { step: 7, title: 'Track your Project', description: 'Regular updates on project progress' },
    { step: 8, title: 'Completion & Move In', description: 'Handover of your dream property' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/Luxury_Home_Drone_Video_Generation.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        {/* Social Media Buttons - Right Side */}
        <div className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-8 z-20">
          <div className="flex flex-col space-y-3">
            <motion.a 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              href="https://wa.me/919965526278" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white p-2.5 sm:p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
              title="WhatsApp"
            >
              <FaWhatsapp className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.a>
            <motion.a 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              href="https://www.instagram.com/sreemeenakshidevelopers?igsh=Y3llZGVhaWZ2YThp" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-2.5 sm:p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
              title="Instagram"
            >
              <FaInstagram className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.a>
            <motion.a 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              href="https://facebook.com/srimeenakshidevelopers" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 sm:p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
              title="Facebook"
            >
              <FaFacebook className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.a>
            <motion.a 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              href="mailto:Sreemeenakchi2001@gmail.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-red-500 hover:bg-red-600 text-white p-2.5 sm:p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
              title="Email"
            >
              <FaEnvelope className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.a>
          </div>
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center text-white px-4">
          <div className="text-center max-w-7xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-bold mb-4 sm:mb-6 px-2"
            >
              Sree Meenakshi Developers
            </motion.h1>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl sm:text-2xl md:text-4xl font-light mb-6 sm:mb-8 text-gray-200"
            >
              Building Dreams, Creating Legacies Since 2001
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl mb-8 px-4"
            >
              Premier Construction Company in Bangalore | Trusted by 1000+ Happy Families
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-3xl mx-auto px-4"
            >
              <Link 
                to="/projects"
                className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Explore Projects <FaArrowRight className="ml-2" />
              </Link>
              <Link 
                to="/contact"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Get Quote
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCatalogueDownload}
                className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center cursor-pointer"
              >
                <FaDownload className="mr-2" /> Catalogue
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Continuous Scrolling Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 to-purple-50 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Our Excellence in Construction</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Trusted by thousands of families across Bangalore for quality construction
            </p>
          </motion.div>

          {/* Continuous Scrolling Container */}
          <div className="relative">
            <div className="flex animate-scroll">
              {/* First Set - Features */}
              {features.map((feature, index) => (
                <div key={`first-${index}`} className="flex-shrink-0 w-64 sm:w-80 mx-2 sm:mx-4">
                  <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 h-40 flex items-center space-x-3 sm:space-x-4">
                    <feature.icon className={`text-4xl ${feature.color} flex-shrink-0`} />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Second Set - Services */}
              {services.map((service, index) => (
                <div key={`second-${index}`} className="flex-shrink-0 w-64 sm:w-80 mx-2 sm:mx-4">
                  <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 h-40 flex items-center space-x-3 sm:space-x-4">
                    <div className={`text-4xl bg-gradient-to-r ${service.color} p-3 rounded-lg flex-shrink-0`}>
                      <service.icon className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Duplicate First Set for seamless loop */}
              {features.map((feature, index) => (
                <div key={`duplicate-first-${index}`} className="flex-shrink-0 w-64 sm:w-80 mx-2 sm:mx-4">
                  <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 h-40 flex items-center space-x-3 sm:space-x-4">
                    <feature.icon className={`text-4xl ${feature.color} flex-shrink-0`} />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Duplicate Second Set for seamless loop */}
              {services.map((service, index) => (
                <div key={`duplicate-second-${index}`} className="flex-shrink-0 w-64 sm:w-80 mx-2 sm:mx-4">
                  <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 h-40 flex items-center space-x-3 sm:space-x-4">
                    <div className={`text-4xl bg-gradient-to-r ${service.color} p-3 rounded-lg flex-shrink-0`}>
                      <service.icon className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose Sree Meenakshi Developers?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Building dreams with excellence, integrity, and unmatched craftsmanship since 2001
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center card-hover bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <feature.icon className={`text-5xl ${feature.color} mb-4 mx-auto`} />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                {feature.stats && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="text-3xl font-bold text-primary-600">{feature.stats.number}</div>
                    <div className="text-sm text-gray-500">{feature.stats.label}</div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Sree Meenakshi Developers</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Sree Meenakshi Developers takes pride in being one of the best home builders in Bangalore, known for delivering exceptional turnkey house construction solutions at competitive pricing. With a team of experienced professionals, we focus on innovation, quality, and durability.
              </p>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                As reliable home builders, we serve you a space to live where you can cherish and repeat for years. Our turnkey construction contract services are proven to hold the highest level of constructive excellence in all key areas across the state.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">20+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">500+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">100%</div>
                  <div className="text-gray-600">Client Satisfaction</div>
                </div>
              </div>
              <Link 
                to="/about"
                className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Know More <FaArrowRight className="ml-2" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="/Gemini_Generated_Image_9ei5449ei5449ei5.png"
                alt="About Sree Meenakshi Developers"
                className="rounded-xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive construction services to bring your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg card-hover hover:shadow-xl transition-all duration-300"
              >
                <div className={`text-4xl ${service.color} mb-4 rounded-lg bg-gradient-to-r ${service.color} p-3 inline-block`}>
                  <service.icon className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <FaCheckCircle className="text-green-500 mr-2" size={12} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Projects */}
      <PortfolioSection />

      {/* Process Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">How We Work</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our streamlined process ensures your dream project becomes a reality
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Hear from our satisfied customers about their experience with BuildCraft
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-xl shadow-lg"
              >
                <FaQuoteLeft className="text-primary-600 text-3xl mb-4" />
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.message}"</p>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.project}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Build Your Dream Home?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get in touch with our expert team today and let us bring your vision to life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact"
                className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                <FaPhone className="mr-2" /> Contact Us
              </Link>
              <a 
                href="tel:+919965526278"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                <FaPhone className="mr-2" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chat AI Box */}
      {/* Chat Button */}
      <div className="fixed bottom-8 right-8 z-50">
        {!isChatOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsChatOpen(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300"
          >
            <FaComments className="w-6 h-6" />
          </motion.button>
        )}

        {/* Chat Window */}
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl w-80 h-96 flex flex-col"
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <img 
                  src="/logo.png" 
                  alt="Sree Meenakshi Developers" 
                  className="w-6 h-6 rounded-full"
                />
                <span className="font-semibold">Sree Meenakshi Developer</span>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-white hover:bg-white hover:bg-opacity-20 p-1 rounded-full transition"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`mb-3 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}
                >
                  <div
                    className={`inline-block px-3 py-2 rounded-lg text-sm ${
                      msg.type === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-800'
                    }`}
                  >
                    {msg.message.split('\n').map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                  
                  {/* Interactive Options */}
                  {msg.type === 'bot' && msg.options && (
                    <div className="mt-2 space-y-2">
                      {msg.options.map((option, optIndex) => (
                        <button
                          key={optIndex}
                          onClick={() => handleOptionClick(option.action, option.text)}
                          className="block w-full text-left px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-blue-50 hover:border-blue-300 transition-colors duration-200"
                        >
                          {option.text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t bg-white rounded-b-2xl">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition"
                >
                  <FaPaperPlane className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Home;
