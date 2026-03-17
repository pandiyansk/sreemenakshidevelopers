import React from 'react';
import { motion } from 'framer-motion';
import { FaFileContract, FaCheckCircle, FaTools, FaCalendar, FaUsers, FaClipboardCheck, FaHardHat, FaArrowRight, FaDollarSign, FaShieldAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Contract = () => {
  const services = [
    {
      icon: FaTools,
      title: 'Labor Contract',
      description: 'Skilled workforce for all construction activities'
    },
    {
      icon: FaHardHat,
      title: 'Material Supply',
      description: 'Quality construction materials at competitive prices'
    },
    {
      icon: FaClipboardCheck,
      title: 'Quality Control',
      description: 'Regular inspections and quality assurance'
    },
    {
      icon: FaShieldAlt,
      title: 'Insurance Coverage',
      description: 'Comprehensive insurance for all construction activities'
    }
  ];

  const contractTypes = [
    {
      title: 'Labor Only Contract',
      description: 'We provide skilled labor while you manage materials',
      features: ['Experienced workforce', 'Flexible scheduling', 'Quality supervision', 'Cost-effective']
    },
    {
      title: 'Material + Labor Contract',
      description: 'Complete solution with both materials and labor',
      features: ['Premium materials', 'Skilled labor', 'Single point responsibility', 'Time-bound delivery']
    },
    {
      title: 'Design + Build Contract',
      description: 'From design to construction under one contract',
      features: ['Architectural design', 'Construction', 'Project management', 'Turnkey solution']
    }
  ];

  const benefits = [
    'Transparent pricing with no hidden costs',
    'Experienced and certified workforce',
    'High-quality materials from trusted suppliers',
    'Adherence to safety standards',
    'Timely project completion',
    'Regular progress updates',
    'Flexible contract terms',
    'Post-completion support'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
            alt="Construction Contract"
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
            Construction Contract Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl"
          >
            Professional construction services with transparent pricing and quality assurance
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Professional Construction Contracts</h2>
              <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
                Our construction contract services provide flexible solutions tailored to your specific needs. Whether you need labor-only contracts or complete construction solutions, we offer transparent pricing and professional execution.
              </p>
              <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed">
                With years of experience in the construction industry, we understand the importance of reliable contracts, quality workmanship, and timely delivery. Our team of skilled professionals ensures that every project meets the highest standards of quality and safety.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">500+</div>
                  <div className="text-gray-600">Contracts Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">100%</div>
                  <div className="text-gray-600">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Construction Contract"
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
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Contract Services</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Comprehensive construction solutions to meet your specific requirements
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

      {/* Contract Types Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Contract Types</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Flexible contract options to suit your construction needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {contractTypes.map((contract, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-xl shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-3">{contract.title}</h3>
                <p className="text-gray-600 mb-4">{contract.description}</p>
                <ul className="space-y-2">
                  {contract.features.map((feature, idx) => (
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

      {/* Benefits Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Why Choose Our Contract Services?</h2>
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
                src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Contract Benefits"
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Construction Project?</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Get a free consultation and quote for your construction needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact"
                className="w-full sm:w-auto bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Get Quote <FaDollarSign className="ml-2" />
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

export default Contract;
