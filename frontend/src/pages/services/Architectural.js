import React from 'react';
import { motion } from 'framer-motion';
import { FaDraftingCompass, FaCheckCircle, FaRulerCombined, FaBuilding, FaHome, FaLightbulb, FaPencilRuler, FaArrowRight, FaEye, FaCube } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Architectural = () => {
  const services = [
    {
      icon: FaHome,
      title: 'Residential Design',
      description: 'Custom homes, villas, and apartment designs'
    },
    {
      icon: FaBuilding,
      title: 'Commercial Design',
      description: 'Office buildings, retail spaces, and commercial complexes'
    },
    {
      icon: FaCube,
      title: '3D Visualization',
      description: 'Realistic 3D models and virtual tours'
    },
    {
      icon: FaEye,
      title: 'Space Planning',
      description: 'Optimal utilization of available space'
    }
  ];

  const designProcess = [
    { step: 1, title: 'Concept Development', description: 'Understanding your vision and requirements' },
    { step: 2, title: 'Site Analysis', description: 'Detailed evaluation of the construction site' },
    { step: 3, title: 'Preliminary Design', description: 'Creating initial design concepts' },
    { step: 4, title: 'Design Development', description: 'Refining and detailing the design' },
    { step: 5, title: '3D Modeling', description: 'Creating realistic 3D visualizations' },
    { step: 6, title: 'Technical Drawings', description: 'Preparing detailed construction drawings' },
    { step: 7, title: 'Approvals', description: 'Getting necessary permits and approvals' },
    { step: 8, title: 'Construction Support', description: 'Assistance during construction phase' }
  ];

  const features = [
    'Customized design solutions',
    'Vastu-compliant designs',
    'Sustainable and eco-friendly architecture',
    'Modern and traditional design styles',
    'Budget-conscious planning',
    'Detailed technical documentation',
    'Regular client consultations',
    'Post-design support'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
            alt="Architectural Design"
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
            Architectural Design Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl"
          >
            Innovative and functional designs tailored to your needs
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Expert Architectural Design</h2>
              <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
                Our architectural design services combine creativity, functionality, and technical expertise to create spaces that inspire and delight. We work closely with clients to understand their vision and transform it into stunning architectural designs.
              </p>
              <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed">
                From concept development to detailed construction drawings, our team of experienced architects ensures that every design meets the highest standards of aesthetics, functionality, and sustainability.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">200+</div>
                  <div className="text-gray-600">Designs Created</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">15+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Architectural Design"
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
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Design Services</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Comprehensive architectural solutions for all your design needs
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

      {/* Design Process Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Design Process</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              A systematic approach to create exceptional architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {designProcess.map((step, index) => (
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

      {/* Features Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Design Features</h2>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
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
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Design Features"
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Design Your Dream Space?</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Let our architects bring your vision to life with innovative designs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact"
                className="w-full sm:w-auto bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Consult Our Architects <FaPencilRuler className="ml-2" />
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

export default Architectural;
