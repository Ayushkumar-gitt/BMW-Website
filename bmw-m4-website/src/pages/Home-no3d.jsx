import React from 'react';
import { motion } from 'framer-motion';

const BMW_BLUE = '#1C69D4';
const BMW_BLACK = '#0a0a0a';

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
    <div style={{ backgroundColor: BMW_BLACK }}>
      {/* Hero Section - WITHOUT 3D Model for now */}
      <section className="relative w-full h-screen flex items-center justify-center" style={{ backgroundColor: BMW_BLACK }}>
        <div className="text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-7xl font-bold mb-4 text-gradient">
              BMW M4
            </h1>
            <p className="text-2xl text-gray-300 mb-6">
              The Ultimate Driving Machine
            </p>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Experience pure performance with the BMW M4. 
              A perfect fusion of power, precision, and luxury.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-3 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg" style={{ backgroundColor: BMW_BLUE }}>
                Explore Now
              </button>
              <button className="px-8 py-3 bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-semibold rounded-lg transition-all duration-300">
                Learn More
              </button>
            </div>
            <p className="text-yellow-400 mt-8 text-sm">(3D Model temporarily disabled for testing)</p>
          </motion.div>
        </div>
      </section>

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
                className="p-8 rounded-xl border border-gray-800 text-center hover:border-blue-500 transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#1a1a1a' }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Stats */}
      <section className="py-20 px-6" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-6xl font-bold mb-2" style={{ color: BMW_BLUE }}>503</div>
              <div className="text-gray-400 text-lg">Horsepower</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-6xl font-bold mb-2" style={{ color: BMW_BLUE }}>3.8s</div>
              <div className="text-gray-400 text-lg">0-60 MPH</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="text-6xl font-bold mb-2" style={{ color: BMW_BLUE }}>180</div>
              <div className="text-gray-400 text-lg">MPH Top Speed</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-12 rounded-2xl"
            style={{ 
              background: `linear-gradient(to right, rgba(28, 105, 212, 0.2), rgba(37, 99, 235, 0.2))`,
              border: '1px solid rgba(28, 105, 212, 0.3)'
            }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Experience the BMW M4?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Schedule a test drive today and feel the power of precision engineering.
            </p>
            <button className="px-10 py-4 text-white font-bold text-lg rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl" style={{ backgroundColor: BMW_BLUE }}>
              Schedule Test Drive
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
