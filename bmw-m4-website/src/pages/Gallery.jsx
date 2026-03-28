import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BMW_BLUE = '#1C69D4';
const BMW_DARK = '#1a1a1a';
const BMW_BLACK = '#0a0a0a';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  // Placeholder images - in a real project, these would be actual BMW M4 images
  const images = [
    { id: 1, category: 'exterior', title: 'Front View', url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800' },
    { id: 2, category: 'exterior', title: 'Side Profile', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800' },
    { id: 3, category: 'interior', title: 'Dashboard', url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800' },
    { id: 4, category: 'exterior', title: 'Rear View', url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800' },
    { id: 5, category: 'interior', title: 'Steering Wheel', url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800' },
    { id: 6, category: 'details', title: 'M Badge', url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800' },
    { id: 7, category: 'exterior', title: 'Night Shot', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800' },
    { id: 8, category: 'details', title: 'Wheel Design', url: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800' },
    { id: 9, category: 'interior', title: 'Seats', url: 'https://images.unsplash.com/photo-1592853625511-ad0edcc69c07?w=800' },
  ];

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'exterior', label: 'Exterior' },
    { id: 'interior', label: 'Interior' },
    { id: 'details', label: 'Details' },
  ];

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="min-h-screen pt-24 pb-12" style={{ backgroundColor: BMW_BLACK }}>
      {/* Header */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl font-bold text-white mb-6">
              <span className="text-gradient">Gallery</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Explore the stunning design and meticulous craftsmanship of the BMW M4
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center gap-4 flex-wrap">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className="px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                style={{ 
                  backgroundColor: filter === category.id ? BMW_BLUE : BMW_DARK,
                  color: filter === category.id ? 'white' : '#9ca3af'
                }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl"
                style={{ backgroundColor: BMW_DARK }}
                onClick={() => setSelectedImage(image)}
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-xl font-bold">{image.title}</h3>
                    <p className="text-gray-300 text-sm capitalize">{image.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl transition-colors"
            style={{ ':hover': { color: BMW_BLUE } }}
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <div className="max-w-6xl w-full">
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-4 text-center">
              <h3 className="text-white text-2xl font-bold">{selectedImage.title}</h3>
              <p className="text-gray-400 capitalize">{selectedImage.category}</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
