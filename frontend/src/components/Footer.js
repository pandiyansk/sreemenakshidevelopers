import React from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Services', href: '/services/turnkey' },
        { name: 'Projects', href: '/projects' },
        { name: 'Contact', href: '/contact' }
      ]
    },
    {
      title: 'Services',
      links: [
        { name: 'Turnkey Construction', href: '/services/turnkey' },
        { name: 'Construction Contract', href: '/services/contract' },
        { name: 'Architectural Design', href: '/services/architectural' },
        { name: 'Interior Design', href: '/services/interior' }
      ]
    },
    {
      title: 'Contact Info',
      info: [
        { icon: FaPhone, text: '+91 99655 26278', href: 'tel:+919965526278' },
        { icon: FaEnvelope, text: 'Sreemeenakchi2001@gmail.com', href: 'mailto:Sreemeenakchi2001@gmail.com' },
        { icon: FaMapMarkerAlt, text: 'Kalasthipuram, Hosur, Krishnagiri, Tamil Nadu 635103', href: '#' }
      ]
    }
  ];

  const socialLinks = [
    { icon: FaWhatsapp, href: 'https://wa.me/919965526278', label: 'WhatsApp' },
    { icon: FaInstagram, href: 'https://www.instagram.com/sreemeenakshidevelopers?igsh=Y3llZGVhaWZ2YThp', label: 'Instagram' },
    { icon: FaEnvelope, href: 'mailto:Sreemeenakchi2001@gmail.com', label: 'Email' },
    { icon: FaFacebook, href: 'https://facebook.com/srimeenakshidevelopers', label: 'Facebook' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/logo.png" 
                alt="Sree Meenakshi Developers Logo" 
                className="h-12 w-auto"
              />
              <h3 className="text-2xl font-bold gradient-text">Sree Meenakshi Developers</h3>
            </div>
            <p className="text-gray-300 mb-6">
              Leading construction company in Bangalore with over 20 years of experience in building dream homes and commercial spaces.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition transform hover:scale-110"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -3 }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Sections */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
            >
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              {section.links && (
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link.href}
                        className="text-gray-300 hover:text-white transition"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {section.info && (
                <div className="space-y-3">
                  {section.info.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <item.icon className="text-primary-400 mt-1 flex-shrink-0" size={16} />
                      <a
                        href={item.href}
                        className="text-gray-300 hover:text-white transition text-sm"
                      >
                        {item.text}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="border-t border-gray-800"
      >
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-semibold mb-2">Subscribe to Our Newsletter</h4>
              <p className="text-gray-400 text-sm">Get the latest updates on our projects and services</p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
            <p>&copy; 2024 Sree Meenakshi Developers. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
              <a href="#" className="hover:text-white transition">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
