import React from 'react';
import { motion } from 'framer-motion';

const BMW_BLUE = '#1C69D4';
const BMW_DARK = '#1a1a1a';
const BMW_BLACK = '#0a0a0a';

export default function About() {
  const specifications = [
    { label: 'Engine', value: '3.0L Twin-Turbo Inline-6' },
    { label: 'Horsepower', value: '503 HP @ 6,250 RPM' },
    { label: 'Torque', value: '479 lb-ft @ 2,650 RPM' },
    { label: 'Transmission', value: '8-Speed M Steptronic' },
    { label: 'Drive Type', value: 'Rear-Wheel / M xDrive AWD' },
    { label: '0-60 mph', value: '3.8 seconds' },
    { label: 'Top Speed', value: '180 mph (limited)' },
    { label: 'Fuel Economy', value: '16 city / 23 hwy MPG' },
  ];

  const features = [
    {
      title: 'M TwinPower Turbo Engine',
      description: 'A masterpiece of engineering, delivering explosive power with impressive efficiency.',
    },
    {
      title: 'M xDrive All-Wheel Drive',
      description: 'Intelligent AWD system that optimizes traction and handling in all conditions.',
    },
    {
      title: 'Adaptive M Suspension',
      description: 'Electronically controlled dampers adjust in milliseconds for optimal comfort and performance.',
    },
    {
      title: 'Carbon Fiber Roof',
      description: 'Reduces weight and lowers the center of gravity for enhanced agility.',
    },
    {
      title: 'M Sport Brakes',
      description: 'High-performance braking system with excellent fade resistance.',
    },
    {
      title: 'Head-Up Display',
      description: 'Projects key information directly in your line of sight.',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12" style={{ backgroundColor: BMW_BLACK }}>
      {/* Header */}
      <section className="px-6 mb-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl font-bold text-white mb-6">
              About the <span className="text-gradient">BMW M4</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-4xl mx-auto leading-relaxed">
              Born from decades of motorsport heritage, the BMW M4 represents the pinnacle 
              of performance engineering. Every component is meticulously crafted to deliver 
              an unparalleled driving experience that blends raw power with refined luxury.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="px-6 mb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-12 text-center">
              Technical Specifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {specifications.map((spec, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-lg border border-gray-800 hover:border-blue-500 transition-all duration-300"
                  style={{ backgroundColor: BMW_DARK }}
                >
                  <div className="font-semibold mb-2" style={{ color: BMW_BLUE }}>{spec.label}</div>
                  <div className="text-white text-lg font-bold">{spec.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Breakdown */}
      <section className="px-6 mb-20 py-20" style={{ background: `linear-gradient(to bottom, ${BMW_BLACK}, ${BMW_DARK})` }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-12 text-center">
              Key Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-xl border border-gray-800 hover:border-blue-500 transition-all duration-300 hover:scale-105"
                  style={{ backgroundColor: BMW_DARK }}
                >
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-2xl p-12"
            style={{ 
              background: `linear-gradient(to right, rgba(28, 105, 212, 0.2), rgba(37, 99, 235, 0.2))`,
              border: '1px solid rgba(28, 105, 212, 0.3)'
            }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">The M Legacy</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Since 1972, BMW M has been synonymous with high-performance driving. The M4 continues 
              this storied tradition, combining track-proven technology with everyday usability. 
              Every M4 is hand-assembled by master technicians who sign off on their work, ensuring 
              the highest standards of quality and performance.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              From the iconic kidney grille to the quad exhaust tips, every detail of the M4 
              speaks to its racing DNA. This isn't just a car—it's a statement of pure driving passion.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
