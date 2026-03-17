import React from 'react';
import { motion } from 'framer-motion';
import { FaTools, FaCheckCircle, FaHome, FaCalendar, FaUsers, FaClipboardCheck, FaHardHat, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Turnkey = () => {
  const features = [
    {
      icon: FaHome,
      title: 'Complete Project Management',
      description: 'From concept to completion, we handle every aspect of your construction project'
    },
    {
      icon: FaCheckCircle,
      title: 'Quality Assurance',
      description: 'Stringent quality checks at every stage to ensure superior construction standards'
    },
    {
      icon: FaCalendar,
      title: 'Timely Delivery',
      description: 'Adherence to project timelines with efficient planning and execution'
    },
    {
      icon: FaUsers,
      title: 'Expert Team',
      description: 'Skilled professionals dedicated to delivering excellence in every project'
    }
  ];

  const processSteps = [
    { step: 1, title: 'Initial Consultation', description: 'Understanding your requirements and vision' },
    { step: 2, title: 'Site Analysis', description: 'Comprehensive evaluation of the construction site' },
    { step: 3, title: 'Design & Planning', description: 'Creating detailed architectural and structural plans' },
    { step: 4, title: 'Permit & Approvals', description: 'Handling all necessary permits and regulatory approvals' },
    { step: 5, title: 'Construction', description: 'Full-scale construction with quality materials' },
    { step: 6, title: 'Quality Checks', description: 'Regular inspections and quality assurance' },
    { step: 7, title: 'Handover', description: 'Final inspection and project handover' },
    { step: 8, title: 'Post-Construction Support', description: 'Warranty and maintenance services' }
  ];

  const benefits = [
    'Single point of contact for entire project',
    'Cost-effective solutions with transparent pricing',
    'Reduced stress and time savings for clients',
    'Professional project management',
    'High-quality construction standards',
    'Timely project completion',
    'Comprehensive warranty coverage',
    'Expert consultation throughout the process'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
            alt="Turnkey Construction"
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
            Turnkey Construction Solutions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl"
          >
            Complete end-to-end construction solutions from design to handover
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">What is Turnkey Construction?</h2>
              <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
                Turnkey construction is a comprehensive solution where we handle every aspect of your construction project from start to finish. From initial design and planning to final handover, we manage the entire process, ensuring a seamless experience for our clients.
              </p>
              <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed">
                With our turnkey solutions, you can relax while we transform your vision into reality. Our experienced team takes care of everything - architectural design, permits, material procurement, construction, quality control, and final delivery.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">100%</div>
                  <div className="text-gray-600">Project Management</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">24/7</div>
                  <div className="text-gray-600">Support</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Turnkey Construction"
                className="rounded-xl shadow-2xl w-full"
              />
            </motion.div>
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
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Turnkey Features</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Comprehensive features that make our turnkey solutions the best choice
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-white p-8 rounded-xl shadow-lg card-hover"
              >
                <feature.icon className="text-4xl text-primary-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Turnkey Process</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              A systematic approach to ensure successful project delivery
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
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Benefits of Turnkey Solutions</h2>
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
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Turnkey Benefits"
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for a Stress-Free Construction Experience?</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Let us handle everything while you focus on your dream project
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact"
                className="w-full sm:w-auto bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Get Started <FaArrowRight className="ml-2" />
              </Link>
              <Link 
                to="/projects"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                View Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Turnkey;
