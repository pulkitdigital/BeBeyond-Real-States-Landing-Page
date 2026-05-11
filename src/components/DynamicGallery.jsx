import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../mock';

export const DynamicGallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedImage = selectedIndex !== null ? galleryImages[selectedIndex] : null;

  const goPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((i) => (i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : null));
  };

  const goNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((i) => (i !== null ? (i + 1) % galleryImages.length : null));
  };

  return (
    <section id="gallery" className="relative py-16 sm:py-24 lg:py-32 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16 lg:mb-20"
        >
          <span className="text-[#D4AF37] text-xs sm:text-sm uppercase tracking-widest mb-3 sm:mb-4 block">
            Gallery
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B1120] mb-4 sm:mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Visual Journey
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Experience luxury through our lens
          </p>
        </motion.div>

        {/* Mobile: Masonry scroll list */}
        <div className="block sm:hidden columns-1 gap-4 space-y-4">
          {galleryImages.slice(0, 6).map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              onClick={() => setSelectedIndex(index)}
              className="group relative w-full rounded-2xl overflow-hidden cursor-pointer shadow-md"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/70 to-transparent opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-400 flex items-end p-4">
                <p className="text-white text-sm font-medium">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tablet: 2-column masonry */}
        <div className="hidden sm:block lg:hidden columns-2 gap-4 space-y-4">
          {galleryImages.slice(0, 6).map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              onClick={() => setSelectedIndex(index)}
              className="group relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-500"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover transition-transform duration-600 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0B1120]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                <ZoomIn className="w-7 h-7 text-white" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop: Creative fixed grid */}
        <div className="hidden lg:grid grid-cols-4 grid-rows-3 gap-4 h-[800px]">
          {/* Large Featured — col-span-2 row-span-2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onClick={() => setSelectedIndex(0)}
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

          {/* Medium Images — top right 3 */}
          {galleryImages.slice(1, 4).map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index + 1) * 0.1 }}
              onClick={() => setSelectedIndex(index + 1)}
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

          {/* Vertical — bottom left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            onClick={() => setSelectedIndex(4)}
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

          {/* Wide — bottom right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            onClick={() => setSelectedIndex(5)}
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

          {/* Bottom last cell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            onClick={() => setSelectedIndex(5)}
            className="col-span-1 row-span-1 group relative rounded-2xl overflow-hidden cursor-pointer"
          >
            <motion.img
              whileHover={{ scale: 1.15 }}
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
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 bg-[#0B1120]/95 z-50 flex items-center justify-center p-3 sm:p-8 touch-none"
            style={{ backdropFilter: 'blur(12px)' }}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-3 right-3 sm:top-8 sm:right-8 w-10 h-10 sm:w-14 sm:h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-10"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Prev */}
            <button
              onClick={goPrev}
              className="absolute left-2 sm:left-6 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white hover:text-[#D4AF37] transition-all"
              aria-label="Previous"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Image */}
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center gap-3 max-w-full"
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                className="max-w-full max-h-[78vh] sm:max-h-[85vh] object-contain rounded-2xl sm:rounded-3xl shadow-2xl"
              />
              <p className="text-white/60 text-sm sm:text-base text-center px-4">
                {selectedImage.alt}
              </p>
              {/* Dot indicators */}
              <div className="flex gap-1.5">
                {galleryImages.slice(0, 6).map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setSelectedIndex(i); }}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      i === selectedIndex
                        ? 'bg-[#D4AF37] w-4'
                        : 'bg-white/30 hover:bg-white/60 w-1.5'
                    }`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={goNext}
              className="absolute right-2 sm:right-6 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white hover:text-[#D4AF37] transition-all"
              aria-label="Next"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};