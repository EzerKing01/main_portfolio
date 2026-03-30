'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaLinkedin, FaEnvelope, FaGithub } from 'react-icons/fa';
import { personalInfo } from '../data';

export default function Hero() {
  const [videoError, setVideoError] = useState(false);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side: text & icons */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="text-gradient">{personalInfo.name.split(' ')[0]}</span>
              <br />
              <span className="text-gray-900 dark:text-white">
                {personalInfo.name.split(' ').slice(1).join(' ')}
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
              Software Engineer | Full-Stack Developer
            </p>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8">
              {personalInfo.summary.split('.')[0]}.
            </p>
            <div className="flex gap-4 mb-8">
              <a
                href="#projects"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition shadow-lg"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-600/10 rounded-full font-semibold transition"
              >
                Contact
              </a>
            </div>
            {/* Contact Icons */}
            <div className="flex gap-6 text-gray-500 dark:text-gray-400">
              <a
                href="https://wa.me/233257222150"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-500 transition-colors text-2xl"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors text-2xl"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:ezerdelali@gmail.com"
                className="hover:text-red-500 transition-colors text-2xl"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-900 dark:hover:text-white transition-colors text-2xl"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </motion.div>

          {/* Right side: profile video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-gray-700">
              {!videoError ? (
                <video
                  src="/profile.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  onError={() => setVideoError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-6xl font-bold">
                  {personalInfo.name.charAt(0)}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Abstract background shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-600 rounded-full opacity-10 blur-3xl animate-float animation-delay-2000"></div>
    </section>
  );
}