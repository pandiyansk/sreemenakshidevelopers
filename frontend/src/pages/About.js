import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaAward, FaUsers, FaTools, FaHome, FaBuilding, FaClock, FaHandshake, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const About = () => {
  const companyStats = [
    { icon: FaHome, number: '500+', label: 'Projects Completed' },
    { icon: FaUsers, number: '1000+', label: 'Happy Clients' },
    { icon: FaAward, number: '20+', label: 'Years Experience' },
    { icon: FaTools, number: '50+', label: 'Expert Team Members' }
  ];

  const coreValues = [
    {
      title: 'Quality First',
      description: 'We never compromise on quality and use only the best materials and construction practices.',
      icon: FaAward
    },
    {
      title: 'Transparency',
      description: 'Complete transparency in pricing, project timeline, and construction processes.',
      icon: FaHandshake
    },
    {
      title: 'Customer Satisfaction',
      description: 'Our clients\' satisfaction is our top priority, and we go above and beyond to exceed expectations.',
      icon: FaUsers
    },
    {
      title: 'Timely Delivery',
      description: 'We understand the importance of time and ensure all projects are completed on schedule.',
      icon: FaClock
    }
  ];



  const milestones = [
    { year: '2001', title: 'Company Founded', description: 'Started our journey with a small team and big dreams' },
    { year: '2005', title: 'First Major Project', description: 'Completed our first commercial complex successfully' },
    { year: '2010', title: 'Expansion', description: 'Expanded operations to multiple cities in Karnataka' },
    { year: '2015', title: '500 Projects Milestone', description: 'Achieved the milestone of completing 500+ projects' },
    { year: '2020', title: 'Digital Transformation', description: 'Embraced technology for better project management' },
    { year: '2024', title: '20 Years of Excellence', description: 'Celebrating two decades of quality construction' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/Gemini_Generated_Image_9ei5449ei5449ei5.png"
            alt="About Sree Meenakshi Developers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
          >
            About Sree Meenakshi Developers
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl"
          >
            Building Dreams, Creating Reality Since 2001
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Sree Meenakshi Developers was founded in 2001 with a simple mission: to provide quality construction services that exceed client expectations. What started as a small team of passionate builders has grown into one of Bangalore's most trusted construction companies.
              </p>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Over the past two decades, we have successfully completed over 500 projects, ranging from residential homes to commercial complexes. Our commitment to quality, transparency, and customer satisfaction has earned us the trust of thousands of clients.
              </p>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                Today, Sree Meenakshi Developers stands as a symbol of excellence in the construction industry, with a team of experienced professionals dedicated to turning your dream projects into reality.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="flex items-center space-x-3">
                  <FaCheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700">20+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaCheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700">500+ Projects</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaCheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700">100% Satisfaction</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaCheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700">Expert Team</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="/Gemini_Generated_Image_9ei5449ei5449ei5.png"
                alt="Our Story"
                className="rounded-xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-20 bg-primary-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Achievements</h2>
            <p className="text-xl">Numbers that speak about our excellence</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {companyStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="text-4xl sm:text-5xl mb-3 sm:mb-4 mx-auto" />
                <div className="text-3xl sm:text-4xl font-bold mb-1 sm:mb-2">{stat.number}</div>
                <div className="text-sm sm:text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide our business and relationships with clients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center card-hover"
              >
                <value.icon className="text-4xl text-primary-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Key milestones in our 20+ years of excellence
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 h-full w-1 bg-primary-200"></div>
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex items-center mb-8 md:mb-12 flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="hidden md:block w-1/2"></div>
                <div className="absolute left-0 md:relative md:left-auto w-10 md:w-12 h-10 md:h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold z-10 text-sm md:text-base">
                  {milestone.year.slice(-2)}
                </div>
                <div className="w-full md:w-1/2 pl-12 md:px-8">
                  <div className="bg-gray-50 p-6 rounded-xl shadow-lg">
                    <div className="text-primary-600 font-bold mb-2">{milestone.year}</div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-sm md:text-base text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Work With Us?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who have trusted us with their dream projects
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
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
