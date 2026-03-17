import React from 'react';
import { motion } from 'framer-motion';
import { FaPaintRoller, FaCheckCircle, FaCouch, FaLightbulb, FaPalette, FaHome, FaRulerCombined, FaArrowRight, FaEye, FaCube } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Interior = () => {
  const services = [
    {
      icon: FaHome,
      title: 'Residential Interior',
      description: 'Beautiful and functional home interiors'
    },
    {
      icon: FaCouch,
      title: 'Commercial Interior',
      description: 'Office and retail space design'
    },
    {
      icon: FaPalette,
      title: 'Color Consultation',
      description: 'Professional color schemes and palettes'
    },
    {
      icon: FaCube,
      title: 'Furniture Design',
      description: 'Custom furniture and space planning'
    }
  ];

  const designStyles = [
    {
      title: 'Modern Contemporary',
      description: 'Clean lines, minimal aesthetics, and functional design',
      features: ['Sleek furniture', 'Neutral color palette', 'Open spaces', 'Natural lighting']
    },
    {
      title: 'Traditional',
      description: 'Classic designs with timeless elegance and comfort',
      features: ['Rich materials', 'Ornate details', 'Warm colors', 'Classic furniture']
    },
    {
      title: 'Minimalist',
      description: 'Simple, uncluttered spaces with essential elements',
      features: ['Clean spaces', 'Essential furniture', 'Monochrome colors', 'Functional design']
    }
  ];

  const processSteps = [
    { step: 1, title: 'Consultation', description: 'Understanding your lifestyle and preferences' },
    { step: 2, title: 'Space Analysis', description: 'Measuring and evaluating the space' },
    { step: 3, title: 'Concept Development', description: 'Creating design concepts and mood boards' },
    { step: 4, title: 'Design Presentation', description: 'Presenting detailed design proposals' },
    { step: 5, title: 'Material Selection', description: 'Choosing materials, colors, and finishes' },
    { step: 6, title: 'Furniture Selection', description: 'Selecting and sourcing furniture pieces' },
    { step: 7, title: 'Implementation', description: 'Executing the design plan' },
    { step: 8, title: 'Final Styling', description: 'Adding finishing touches and accessories' }
  ];

  const benefits = [
    'Personalized design solutions',
    'Optimal space utilization',
    'Budget-friendly options',
    'Trendy and timeless designs',
    'Quality materials and finishes',
    'Professional project management',
    'Timely completion',
    'Post-design support'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600210482461-65ae8ac8d8b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
            alt="Interior Design"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-bold mb-4 sm:mb-6"
          >
            Interior Design Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl"
          >
            Beautiful and functional interior spaces that reflect your style
          </motion.p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Transform Your Spaces</h2>
              <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
                Our interior design services transform ordinary spaces into extraordinary environments. We believe that great interior design should be beautiful, functional, and reflective of your personal style.
              </p>
              <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed">
                Our team of talented interior designers works closely with you to understand your vision, lifestyle, and preferences, creating spaces that are not only visually stunning but also practical and comfortable.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">150+</div>
                  <div className="text-gray-600">Interior Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">10+</div>
                  <div className="text-gray-600">Design Styles</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1600210482461-65ae8ac8d8b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Interior Design"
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
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Interior Services</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Comprehensive interior design solutions for all your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-white p-8 rounded-xl shadow-lg card-hover"
              >
                <service.icon className="text-4xl text-primary-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Styles Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Popular Design Styles</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Choose from a variety of design styles to suit your taste
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {designStyles.map((style, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-xl shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-3">{style.title}</h3>
                <p className="text-gray-600 mb-4">{style.description}</p>
                <ul className="space-y-2">
                  {style.features.map((feature, idx) => (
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

      {/* Process Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Design Process</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              A systematic approach to create beautiful interior spaces
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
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

      {/* Benefits Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Why Choose Our Interior Design?</h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1600210482461-65ae8ac8d8b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Interior Benefits"
                className="rounded-xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Space?</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Let our interior designers create the perfect space for you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact"
                className="w-full sm:w-auto bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Get Design Consultation <FaPalette className="ml-2" />
              </Link>
              <Link 
                to="/projects"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Interior;
