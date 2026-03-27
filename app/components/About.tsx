'use client';

import { motion } from 'framer-motion';
import { education, personalInfo } from '../data';

export default function About() {
  return (
    <section className="relative bg-gray-900/80">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full opacity-10 blur-3xl"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gradient"
        >
          About Me
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700"
        >
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            {personalInfo.summary}
          </p>
          <div>
            <h3 className="text-2xl font-semibold mb-2 text-white">🎓 Education</h3>
            <p className="text-xl font-medium">{education.degree}</p>
            <p className="text-gray-400">{education.school}</p>
            <p className="text-gray-400">{education.year}</p>
            <div className="mt-4">
              <h4 className="font-semibold mb-1 text-white">🏆 Awards</h4>
              <p className="text-gray-300">{education.awards}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}