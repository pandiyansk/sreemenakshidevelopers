import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaImages, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const projectsData = [
  {
    id: 1,
    title: 'Info Valley Duplex 20x50',
    type: 'Modern Duplex House – North Facing',
    location: 'Hosur, Tamil Nadu',
    description: 'A modern duplex house façade design featuring clean white walls, wooden panel elements, glass balcony railings, and elegant lighting. The design focuses on a contemporary elevation suitable for a 20x50 plot.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1175&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1175&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    ]
  },
  {
    id: 2,
    title: 'Sai Shelters Duplex 30x40',
    type: 'Modern Duplex House – North Facing',
    location: 'Hosur, Tamil Nadu',
    description: 'A contemporary duplex façade design with a minimalist style, balcony glass railing, wooden textures, and modern lighting. Designed specifically for a 30x40 residential plot.',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1600210482461-65ae8ac8d8b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    ]
  },
  {
    id: 3,
    title: 'Info Valley Residence – Plot 194',
    type: 'Modern Residential Elevation',
    location: 'Hosur, Tamil Nadu',
    description: 'A stylish modern house façade featuring vertical wooden cladding, large windows, balcony spaces, and elegant exterior lighting for a premium residential look.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1448630368479-28149d9bf3de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    ]
  }
];

const PortfolioSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openGallery = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeGallery = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'auto'; // Restore background scrolling
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedProject.gallery.length);
    }
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length);
    }
  };

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Our Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">Completed Projects</h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Explore our modern residential architecture and façade designs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden group border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-400 transform hover:-translate-y-2 flex flex-col h-full cursor-pointer"
              onClick={() => openGallery(project)}
            >
              {/* Image Container with Hover Effect */}
              <div className="relative h-72 overflow-hidden bg-gray-100">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-60"></div>
                
                {/* Overlay content on hover */}
                <div className="absolute inset-0 bg-primary-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-gray-900 font-medium py-3 px-6 rounded-full flex items-center shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      openGallery(project);
                    }}
                  >
                    <FaImages className="mr-2 text-primary-600" /> View Gallery
                  </motion.button>
                </div>

                {/* Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  {project.type}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6 md:p-8 flex-grow flex flex-col">
                <div className="mb-4">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <FaMapMarkerAlt className="mr-1.5 text-primary-500" />
                    <span>{project.location}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed text-sm mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="pt-4 border-t border-gray-100 mt-auto">
                  <span className="text-primary-600 font-medium text-sm inline-flex items-center group-hover:translate-x-1 transition-transform duration-300">
                    Explore Details
                    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gallery Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 bg-gray-900/95 backdrop-blur-md"
            onClick={closeGallery}
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 md:top-8 md:right-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors duration-200 z-50"
              onClick={(e) => {
                e.stopPropagation();
                closeGallery();
              }}
            >
              <FaTimes className="w-6 h-6" />
            </button>

            <div 
              className="relative w-full max-w-6xl h-full max-h-[85vh] flex flex-col bg-black/40 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Sequence Indicator */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-medium z-20">
                {currentImageIndex + 1} / {selectedProject.gallery.length}
              </div>

              {/* Main Image Area */}
              <div className="relative flex-grow flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={selectedProject.gallery[currentImageIndex]}
                    alt={`${selectedProject.title} - view ${currentImageIndex + 1}`}
                    className="max-w-full max-h-full object-contain p-2 md:p-8"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>

                {/* Navigation Arrows */}
                <button 
                  className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-4 rounded-full backdrop-blur-sm transition-all duration-200 hover:scale-110 group disabled:opacity-30 disabled:hover:scale-100"
                  onClick={prevImage}
                >
                  <FaChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </button>
                <button 
                  className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-4 rounded-full backdrop-blur-sm transition-all duration-200 hover:scale-110 group"
                  onClick={nextImage}
                >
                  <FaChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Project Info Footer */}
              <div className="bg-white p-6 md:p-8 shrink-0">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedProject.title}</h3>
                    <div className="flex items-center text-gray-500 gap-4 text-sm">
                      <span className="flex items-center"><FaMapMarkerAlt className="mr-1.5 text-primary-500" />{selectedProject.location}</span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">{selectedProject.type}</span>
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <p className="text-gray-600 text-sm leading-relaxed">{selectedProject.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;
