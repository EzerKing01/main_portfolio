'use client';

import { motion } from 'framer-motion';
import { experience } from '../data';

export default function Experience() {
  return (
    <section className="relative bg-gray-900/80">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-64 h-64 bg-indigo-500 rounded-full opacity-10 blur-3xl"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gradient"
        >
          Work Experience
        </motion.h2>

        <div className="max-w-3xl mx-auto space-y-8">
          {experience.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
            >
              <h3 className="text-xl font-bold text-white">{job.title}</h3>
              <p className="text-blue-400 font-medium">{job.company}</p>
              <p className="text-sm text-gray-400 mb-3">{job.period}</p>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                {job.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}