import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { galleryImages } from '../mock';

export const DynamicGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="relative py-32 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#D4AF37] text-sm uppercase tracking-widest mb-4 block">Gallery</span>
          <h2 
            className="text-6xl font-bold text-[#0B1120] mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Visual Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience luxury through our lens
          </p>
        </motion.div>

        {/* Creative Grid Layout */}
        <div className="grid grid-cols-4 grid-rows-3 gap-4 h-[800px]">
          {/* Large Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onClick={() => setSelectedImage(galleryImages[0])}
            className="col-span-2 row-span-2 group relative rounded-3xl overflow-hidden cursor-pointer"
          >
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              src={galleryImages[0].url}
              alt={galleryImages[0].alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <div className="absolute bottom-8 left-8 right-8 text-white transform translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
              <h3 className="text-2xl font-bold mb-2">{galleryImages[0].alt}</h3>
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <ZoomIn className="w-5 h-5" />
                <span className="text-sm">View Full Size</span>
              </div>
            </div>
          </motion.div>

          {/* Medium Images */}
          {galleryImages.slice(1, 4).map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index + 1) * 0.1 }}
              onClick={() => setSelectedImage(image)}
              className="col-span-1 row-span-1 group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              <motion.img
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.6 }}
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0B1120]/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          ))}

          {/* Vertical Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            onClick={() => setSelectedImage(galleryImages[4])}
            className="col-span-1 row-span-2 group relative rounded-3xl overflow-hidden cursor-pointer"
          >
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              src={galleryImages[4].url}
              alt={galleryImages[4].alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
          </motion.div>

          {/* Wide Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            onClick={() => setSelectedImage(galleryImages[5])}
            className="col-span-2 row-span-1 group relative rounded-2xl overflow-hidden cursor-pointer"
          >
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              src={galleryImages[5].url}
              alt={galleryImages[5].alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0B1120]/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
              <ZoomIn className="w-8 h-8 text-white" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-[#0B1120]/95 z-50 flex items-center justify-center p-8 backdrop-blur-xl"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-8 right-8 w-14 h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selectedImage.url}
              alt={selectedImage.alt}
              className="max-w-6xl max-h-[90vh] object-contain rounded-3xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};