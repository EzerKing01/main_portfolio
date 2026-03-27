'use client';

import { motion } from 'framer-motion';
import { certifications } from '../data';

export default function Certifications() {
  return (
    <section className="relative bg-gray-900/80">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-80 h-80 bg-indigo-500 rounded-full opacity-10 blur-3xl"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gradient"
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800/70 backdrop-blur-sm rounded-xl p-5 border border-gray-700"
            >
              <h3 className="font-semibold text-lg mb-1 text-white">{cert.title}</h3>
              <p className="text-sm text-gray-300">{cert.issuer}</p>
              <p className="text-xs text-gray-400 mb-3">{cert.date}</p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-blue-400 text-sm font-medium hover:underline"
                >
                  Verify →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}