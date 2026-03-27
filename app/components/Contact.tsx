'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '../data';

export default function Contact() {
  return (
    <section className="relative bg-gray-950/80">
      <div className="absolute inset-0">
        <div className="absolute bottom-10 left-20 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl animate-float"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-8 text-gradient"
        >
          Get In Touch
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg text-gray-300 mb-8"
        >
          I'm open to opportunities and collaborations. Feel free to reach out!
        </motion.p>
        <motion.a
          href={`mailto:${personalInfo.email}`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg transition"
        >
          Send an Email
        </motion.a>
      </div>
    </section>
  );
}