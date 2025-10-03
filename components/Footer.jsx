'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart, FaArrowUp } from 'react-icons/fa';
import { companyData } from '../data/company';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="col-span-1 lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-6"
              >
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">TS</span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold">{companyData.name}</span>
                    <span className="text-sm text-gray-400 block">Pro</span>
                  </div>
                </div>
                
                <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                  {companyData.description}
                </p>

                <div className="flex space-x-4">
                  <a
                    href={companyData.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all duration-200 transform hover:scale-110"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                  <a
                    href={companyData.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all duration-200 transform hover:scale-110"
                  >
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={companyData.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all duration-200 transform hover:scale-110"
                  >
                    <FaTwitter className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Services */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h3 className="text-lg font-semibold mb-6">Servicios</h3>
                <ul className="space-y-3">
                  {companyData.services.slice(0, 4).map((service) => (
                    <li key={service.id}>
                      <a
                        href="#services"
                        className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center space-x-2"
                      >
                        <span>{service.icon}</span>
                        <span>{service.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Contact Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h3 className="text-lg font-semibold mb-6">Contacto</h3>
                <ul className="space-y-3 text-gray-400">
                  <li>
                    <a
                      href={`mailto:${companyData.contact.email}`}
                      className="hover:text-white transition-colors duration-200"
                    >
                      {companyData.contact.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${companyData.contact.phone}`}
                      className="hover:text-white transition-colors duration-200"
                    >
                      {companyData.contact.phone}
                    </a>
                  </li>
                  <li>
                    <span>{companyData.contact.address}</span>
                  </li>
                </ul>
                
                <div className="mt-6">
                  <h4 className="font-semibold text-white mb-2">Horario</h4>
                  <p className="text-gray-400 text-sm">
                    Lunes - Viernes: 9:00 AM - 6:00 PM<br/>
                    Sábado: 10:00 AM - 2:00 PM
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} {companyData.name}. Todos los derechos reservados.
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Hecho con</span>
              <FaHeart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>y tecnología de vanguardia</span>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Volver arriba"
        >
          <FaArrowUp className="w-6 h-6" />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;