'use client';

import { motion } from 'framer-motion';
import { skills } from '../data';

export default function Skills() {
  const technicalSkills = skills.filter(s => s.category === 'technical');
  const professionalSkills = skills.filter(s => s.category === 'professional');

  return (
    <section className="relative bg-gray-950/80">
      <div className="absolute inset-0">
        <div className="absolute top-40 left-20 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-indigo-500 rounded-full opacity-10 blur-3xl animate-float animation-delay-2000"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gradient"
        >
          Skills & Expertise
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center text-white">Technical</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {technicalSkills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-800/70 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center gap-2 border border-gray-700 shadow-lg"
                >
                  <skill.icon className="text-4xl text-blue-400" />
                  <span className="text-sm font-medium text-gray-200">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center text-white">Professional</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {professionalSkills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-800/70 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center gap-2 border border-gray-700 shadow-lg"
                >
                  <skill.icon className="text-4xl text-green-400" />
                  <span className="text-sm font-medium text-gray-200">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}