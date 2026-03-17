import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSearch, FaBed, FaBath, FaSquare, FaMapMarkerAlt, FaCalendar, FaEye, FaHeart, FaShare, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Gallery functions
  const handleOpenGallery = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setIsGalleryOpen(true);
  };

  const handleCloseGallery = () => {
    setIsGalleryOpen(false);
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const handleNextImage = () => {
    if (selectedProject && currentImageIndex < selectedProject.gallery.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const handlePrevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockProjects = [
      {
        id: 1,
        title: 'Modern Villa',
        category: 'Residential',
        price: '0.67 Cr',
        client: 'Mr. Alok Srivastava',
        location: 'Whitefield, Bangalore',
        area: '3500 sq ft',
        bedrooms: 4,
        bathrooms: 3,
        completionDate: 'March 2024',
        description: 'A stunning modern villa with contemporary design and premium finishes.',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1600210482461-65ae8ac8d8b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        ],
        featured: true
      },
      {
        id: 2,
        title: 'Luxury Apartment',
        category: 'Residential',
        price: '0.70 Cr',
        client: 'Mr. Vikranth Saxena',
        location: 'Koramangala, Bangalore',
        area: '2800 sq ft',
        bedrooms: 3,
        bathrooms: 2,
        completionDate: 'February 2024',
        description: 'Elegant luxury apartment with modern amenities and spacious living areas.',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        ],
        featured: true
      },
      {
        id: 3,
        title: 'Commercial Complex',
        category: 'Commercial',
        price: '1.40 Cr',
        client: 'Mr. Buli Raju',
        location: 'MG Road, Bangalore',
        area: '8000 sq ft',
        bedrooms: 0,
        bathrooms: 4,
        completionDate: 'January 2024',
        description: 'Modern commercial complex with office spaces and retail outlets.',
        image: 'https://images.unsplash.com/photo-1497366216546-0ec9adf7168a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1497366216546-0ec9adf7168a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        ]
      },
      {
        id: 4,
        title: 'Independent House',
        category: 'Residential',
        price: '1.40 Cr',
        client: 'Mr. Rajashekar Reddy',
        location: 'HSR Layout, Bangalore',
        area: '4200 sq ft',
        bedrooms: 5,
        bathrooms: 4,
        completionDate: 'December 2023',
        description: 'Spacious independent house with traditional architecture and modern comforts.',
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        ]
      },
      {
        id: 5,
        title: 'Penthouse',
        category: 'Residential',
        price: '0.80 Cr',
        client: 'Mr. Rajeev Reddy',
        location: 'Indiranagar, Bangalore',
        area: '3200 sq ft',
        bedrooms: 4,
        bathrooms: 3,
        completionDate: 'November 2023',
        description: 'Luxurious penthouse with panoramic city views and premium amenities.',
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        ]
      },
      {
        id: 6,
        title: 'Townhouse',
        category: 'Residential',
        price: '0.60 Cr',
        client: 'Mr. Shibu',
        location: 'Jayanagar, Bangalore',
        area: '2400 sq ft',
        bedrooms: 3,
        bathrooms: 2,
        completionDate: 'October 2023',
        description: 'Modern townhouse with efficient space utilization and contemporary design.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        ]
      },
      {
        id: 7,
        title: 'Office Building',
        category: 'Commercial',
        price: '1.10 Cr',
        client: 'Mr. Muthu Ramalingam',
        location: 'Electronic City, Bangalore',
        area: '6500 sq ft',
        bedrooms: 0,
        bathrooms: 6,
        completionDate: 'September 2023',
        description: 'Modern office building with state-of-the-art facilities and infrastructure.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1497366216546-0ec9adf7168a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        ]
      },
      {
        id: 8,
        title: 'Studio Apartment',
        category: 'Residential',
        price: '0.60 Cr',
        client: 'Mr. Hareesh',
        location: 'Marathahalli, Bangalore',
        area: '1200 sq ft',
        bedrooms: 1,
        bathrooms: 1,
        completionDate: 'August 2023',
        description: 'Compact and efficient studio apartment perfect for modern urban living.',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1c2f38e87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1502672260266-1c1c2f38e87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        ]
      }
    ];

    setProjects(mockProjects);
    setFilteredProjects(mockProjects);
  }, []);

  useEffect(() => {
    let filtered = projects;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(project => project.category === selectedCategory);
    }

    // Filter by price range
    if (selectedPriceRange !== 'All') {
      switch (selectedPriceRange) {
        case 'Under 1 Cr':
          filtered = filtered.filter(project => parseFloat(project.price.replace(' Cr', '')) < 1);
          break;
        case '1-2 Cr':
          filtered = filtered.filter(project => {
            const p = parseFloat(project.price.replace(' Cr', ''));
            return p >= 1 && p <= 2;
          });
          break;
        case 'Above 2 Cr':
          filtered = filtered.filter(project => parseFloat(project.price.replace(' Cr', '')) > 2);
          break;
        default:
          break;
      }
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.client.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  }, [projects, selectedCategory, selectedPriceRange, searchTerm]);

  const categories = ['All', 'Residential', 'Commercial'];
  const priceRanges = ['All', 'Under 1 Cr', '1-2 Cr', 'Above 2 Cr'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/Gemini_Generated_Image_9ei5449ei5449ei5.png"
            alt="Projects"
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
            Our Projects
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl"
          >
            Explore our portfolio of exceptional construction projects
          </motion.p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center w-full lg:w-auto">
              <div className="flex items-center space-x-2 w-full sm:w-auto mb-2 sm:mb-0">
                <FaFilter className="text-gray-600" />
                <span className="text-gray-600 font-medium">Filters:</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredProjects.length}</span> projects
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group"
                >
                  {/* Project Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={project.image}
                      alt={project.title}
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1175&q=80'; }}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm">
                      {project.category}
                    </div>
                    {project.featured && (
                      <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm">
                        Featured
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button 
                        onClick={() => handleOpenGallery(project)}
                        className="bg-white text-primary-600 px-4 py-2 rounded-full font-semibold transform -translate-y-2 group-hover:translate-y-0 transition duration-300"
                      >
                        <FaEye className="mr-2" /> View Gallery
                      </button>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-gray-600 text-sm">
                        <FaMapMarkerAlt className="mr-2 text-primary-600" />
                        {project.location}
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <FaSquare className="mr-2 text-primary-600" />
                        {project.area}
                      </div>
                      {project.bedrooms > 0 && (
                        <div className="flex items-center text-gray-600 text-sm">
                          <FaBed className="mr-2 text-primary-600" />
                          {project.bedrooms} Bedrooms
                        </div>
                      )}
                      {project.bathrooms > 0 && (
                        <div className="flex items-center text-gray-600 text-sm">
                          <FaBath className="mr-2 text-primary-600" />
                          {project.bathrooms} Bathrooms
                        </div>
                      )}
                      <div className="flex items-center text-gray-600 text-sm">
                        <FaCalendar className="mr-2 text-primary-600" />
                        {project.completionDate}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <div className="text-2xl font-bold text-primary-600">{project.price}</div>
                        <div className="text-sm text-gray-500">{project.client}</div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-red-500 transition">
                          <FaHeart />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-blue-500 transition">
                          <FaShare />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">
                <FaSearch />
              </div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">No projects found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your filters or search terms</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedPriceRange('All');
                }}
                className="bg-primary-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-700 transition"
              >
                Clear Filters
              </button>
            </div>
          )}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Let us help you build your dream property with our expertise and quality construction
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact"
                className="w-full sm:w-auto bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Get Quote <FaArrowRight className="ml-2" />
              </Link>
              <a 
                href="tel:+919965526278"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-full font-semibold transition transform hover:scale-105 inline-flex items-center justify-center"
              >
                Call Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Modal */}
      {isGalleryOpen && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl w-full">
            {/* Close Button */}
            <button
              onClick={handleCloseGallery}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image Counter */}
            <div className="text-center text-white mb-4">
              {currentImageIndex + 1} / {selectedProject.gallery.length}
            </div>

            {/* Main Image */}
            <div className="relative">
              <img
                src={selectedProject.gallery[currentImageIndex]}
                alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1175&q=80'; }}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />

              {/* Navigation Buttons */}
              <button
                onClick={handlePrevImage}
                disabled={currentImageIndex === 0}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={handleNextImage}
                disabled={currentImageIndex === selectedProject.gallery.length - 1}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Project Info */}
            <div className="text-center text-white mt-6">
              <h3 className="text-2xl font-bold mb-2">{selectedProject.title}</h3>
              <p className="text-gray-300">{selectedProject.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
