import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryImages } from '../mock';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const Gallery = () => {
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
    <section className="py-14 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14 lg:mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-[#C8A96B] mx-auto mb-5"
          />
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Property Gallery
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            A visual journey through our luxury properties
          </p>
        </motion.div>

        {/* Masonry Gallery Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 lg:gap-6 space-y-4 sm:space-y-5 lg:space-y-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.08, 0.4) }}
              onClick={() => setSelectedIndex(index)}
              className="group relative break-inside-avoid cursor-pointer rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-400 flex items-end p-4 sm:p-5">
                <p className="text-white text-sm sm:text-base font-medium leading-snug">
                  {image.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 bg-black/92 z-50 flex items-center justify-center p-3 sm:p-6 touch-none"
            style={{ backdropFilter: 'blur(6px)' }}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-[#C8A96B] transition-all duration-200"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Prev */}
            <button
              onClick={goPrev}
              className="absolute left-2 sm:left-5 z-10 w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-[#C8A96B] transition-all duration-200"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Image */}
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center gap-3 max-w-full"
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                className="max-w-full max-h-[78vh] sm:max-h-[85vh] object-contain rounded-xl sm:rounded-2xl shadow-2xl"
              />
              <p className="text-white/70 text-sm sm:text-base text-center px-4">
                {selectedImage.alt}
              </p>
              {/* Dot indicators */}
              <div className="flex gap-1.5 mt-1">
                {galleryImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setSelectedIndex(i); }}
                    className={`h-1.5 rounded-full transition-all duration-200 ${i === selectedIndex ? 'bg-[#C8A96B] w-4' : 'bg-white/30 hover:bg-white/60 w-1.5'}`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={goNext}
              className="absolute right-2 sm:right-5 z-10 w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-[#C8A96B] transition-all duration-200"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};