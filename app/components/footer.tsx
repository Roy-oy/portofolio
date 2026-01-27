'use client';

import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-8 border-t border-purple-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 md:mb-0"
          >
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-brand-500 to-brand-700">
              Roy S Sigalingging
            </span>
            <p className="text-gray-400 text-sm mt-2">
              Building digital experiences with passion and code.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center md:text-right"
          >
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-1">
              Designed & Built with Next.js & Tailwind CSS
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
