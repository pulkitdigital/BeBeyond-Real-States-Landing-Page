import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { properties } from '../mock';

export const HorizontalProperties = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  return (
    <section ref={containerRef} className="relative py-32 bg-[#0B1120] overflow-hidden">
      {/* Section Header - Fixed */}
      <div className="max-w-7xl mx-auto px-8 lg:px-16 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between"
        >
          <div>
            <span className="text-[#D4AF37] text-sm uppercase tracking-widest mb-4 block">Featured Collection</span>
            <h2 
              className="text-6xl font-bold text-white leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Architectural
              <br />
              Masterpieces
            </h2>
          </div>
          <button className="group flex items-center gap-3 text-white hover:text-[#D4AF37] transition-colors">
            <span className="text-sm">View All</span>
            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:border-[#D4AF37] transition-all group-hover:scale-110">
              <ArrowRight className="w-5 h-5" />
            </div>
          </button>
        </motion.div>
      </div>

      {/* Horizontal Scrolling Container */}
      <div className="relative h-[600px]">
        <motion.div 
          style={{ x }}
          className="flex gap-8 absolute left-0"
        >
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -10 }}
              className="group relative w-[500px] h-[600px] flex-shrink-0 rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Property Image */}
              <motion.img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/40 to-transparent" />

              {/* Glassmorphism Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500"
                >
                  <div className="flex items-center gap-2 text-[#D4AF37] text-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-white/70 text-sm">
                    <div>
                      <span className="block text-white font-bold">{property.bedrooms}</span>
                      <span className="text-xs">Bedrooms</span>
                    </div>
                    <div>
                      <span className="block text-white font-bold">{property.bathrooms}</span>
                      <span className="text-xs">Bathrooms</span>
                    </div>
                    <div>
                      <span className="block text-white font-bold">{property.area}</span>
                      <span className="text-xs">Area</span>
                    </div>
                  </div>
                </motion.div>

                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{property.title}</h3>
                    <p className="text-3xl font-bold text-[#D4AF37]">{property.price}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: -45 }}
                    className="w-14 h-14 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#0B1120] hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all"
                  >
                    <ArrowRight className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              {/* Property Type Badge */}
              <div className="absolute top-6 right-6 bg-[#D4AF37] text-[#0B1120] px-4 py-2 rounded-full text-sm font-bold">
                {property.type}
              </div>
            </motion.div>
          ))}

          {/* View More Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="w-[500px] h-[600px] flex-shrink-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border-2 border-dashed border-[#D4AF37]/30 rounded-3xl flex items-center justify-center cursor-pointer group"
          >
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.2, rotate: 90 }}
                className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <ArrowRight className="w-10 h-10 text-[#0B1120]" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-2">Explore More</h3>
              <p className="text-gray-400">View all properties</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative blur */}
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
    </section>
  );
};