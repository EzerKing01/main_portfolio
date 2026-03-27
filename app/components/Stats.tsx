'use client';

import { motion } from 'framer-motion';
import { FaBriefcase, FaProjectDiagram, FaCode, FaGitAlt } from 'react-icons/fa';

const stats = [
  {
    icon: FaBriefcase,
    value: '3+',
    label: 'Years Experience',
    color: 'text-blue-500',
  },
  {
    icon: FaProjectDiagram,
    value: '12+',
    label: 'Projects Completed',
    color: 'text-indigo-500',
  },
  {
    icon: FaCode,
    value: '15+',
    label: 'Technologies',
    color: 'text-purple-500',
  },
  {
    icon: FaGitAlt,
    value: '2+',
    label: 'Open Source',
    color: 'text-green-500',
  },
];

export default function Stats() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900/80 transition-colors">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <stat.icon className={`text-4xl ${stat.color}`} />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-gray-600 dark:text-gray-400 mt-2">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}