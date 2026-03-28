import React from 'react';
import Hero3DModel from '../components/Hero3DModel'; // Using final production version
import { motion } from 'framer-motion';

export default function Home() {
  const features = [
    {
      title: 'High Performance',
      description: '503 HP Twin-Turbo Inline 6-Cylinder Engine',
      icon: '⚡',
    },
    {
      title: 'Advanced Technology',
      description: 'M xDrive All-Wheel Drive System',
      icon: '🔧',
    },
    {
      title: 'Luxury Interior',
      description: 'Premium M Sport Seats & Carbon Fiber Trim',
      icon: '✨',
    },
    {
      title: 'Track Ready',
      description: '0-60 mph in 3.8 seconds',
      icon: '🏁',
    },
  ];

  return (
    <div style={{ backgroundColor: '#0a0a0a' }}>
      {/* Hero Section with 3D Model */}
      <Hero3DModel />

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4">
              Engineered for <span className="text-gradient">Excellence</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              The BMW M4 combines cutting-edge technology with legendary performance, 
              delivering an unmatched driving experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl border border-gray-800 hover:border-blue-500 transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#1a1a1a' }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Specs Preview */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(to bottom, #0a0a0a, #1a1a1a)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-5xl font-bold text-white mb-12">
              Performance <span className="text-gradient">Numbers</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="text-6xl font-bold text-gradient mb-2">503</div>
                <p className="text-gray-400 text-lg">Horsepower</p>
              </div>
              <div className="text-center">
                <div className="text-6xl font-bold text-gradient mb-2">3.8s</div>
                <p className="text-gray-400 text-lg">0-60 mph</p>
              </div>
              <div className="text-center">
                <div className="text-6xl font-bold text-gradient mb-2">180</div>
                <p className="text-gray-400 text-lg">Top Speed (mph)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-2xl p-12"
            style={{ background: 'linear-gradient(to right, #1C69D4, #2563eb)' }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Experience the M4?
            </h2>
            <p className="text-white text-lg mb-8 opacity-90">
              Schedule a test drive today and feel the power of the ultimate driving machine.
            </p>
            <button 
              className="px-10 py-4 bg-white font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
              style={{ color: '#1C69D4' }}
            >
              Book Test Drive
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
