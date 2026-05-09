import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { properties } from '../mock';

export const ArtisticShowcase = () => {
  const containerRef = useRef(null);
  useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  return (
    <section id="properties" ref={containerRef} className="relative py-32 bg-[#0B1120] overflow-hidden">
      {/* Large Typography Background */}
      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
        <h2 
          className="text-[25vw] font-bold text-white whitespace-nowrap"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          PORTFOLIO
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <div className="flex items-start justify-between">
            <div className="max-w-2xl">
              <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] mb-6 block">Featured Collection</span>
              <h2 
                className="text-6xl lg:text-7xl font-bold text-white leading-tight mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Architectural
                <br />
                <span className="text-[#D4AF37]">Masterpieces</span>
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed">
                Each property represents the pinnacle of design excellence,
                <br />
                crafted for those who appreciate art in every form.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="hidden lg:flex items-center gap-2 text-[#D4AF37] hover:text-white transition-colors group"
            >
              <span className="text-sm font-medium">View All</span>
              <div className="w-12 h-12 border border-[#D4AF37] rounded-full flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#0B1120] transition-all">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Stacked Cards with Reveal */}
        <div className="space-y-32">
          {properties.slice(0, 3).map((property, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1, delay: index * 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  isEven ? '' : 'lg:grid-flow-dense'
                }`}
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`relative group cursor-pointer ${isEven ? '' : 'lg:col-start-2'}`}
                >
                  <div className="relative h-[500px] lg:h-[600px] rounded-3xl overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent" />
                    
                    {/* Floating Badge */}
                    <div className="absolute top-8 right-8 bg-[#D4AF37] text-[#0B1120] px-6 py-3 rounded-full text-sm font-bold backdrop-blur-xl">
                      {property.type}
                    </div>

                    {/* Hover Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-[#D4AF37]/10 backdrop-blur-sm flex items-center justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1 }}
                        className="w-20 h-20 bg-white rounded-full flex items-center justify-center"
                      >
                        <ArrowUpRight className="w-10 h-10 text-[#0B1120]" />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Floating Number */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="absolute -left-8 top-8 text-[10rem] font-bold text-[#D4AF37]/10 leading-none"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {(index + 1).toString().padStart(2, '0')}
                  </motion.div>
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}
                >
                  {/* Location */}
                  <div className="flex items-center gap-2 text-[#D4AF37] mb-6">
                    <MapPin className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">{property.location}</span>
                  </div>

                  {/* Title */}
                  <h3 
                    className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {property.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xl text-gray-400 leading-relaxed mb-8">
                    An architectural masterpiece that seamlessly blends modern sophistication 
                    with timeless elegance. Every detail crafted to perfection.
                  </p>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-8 mb-10 pb-10 border-b border-white/10">
                    <div>
                      <p className="text-3xl font-bold text-white mb-2">{property.bedrooms}</p>
                      <p className="text-sm text-gray-500 uppercase tracking-wider">Bedrooms</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-white mb-2">{property.bathrooms}</p>
                      <p className="text-sm text-gray-500 uppercase tracking-wider">Bathrooms</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-white mb-2">{property.area}</p>
                      <p className="text-sm text-gray-500 uppercase tracking-wider">Area</p>
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Starting From</p>
                      <p className="text-5xl font-bold text-[#D4AF37]">{property.price}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 45 }}
                      className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#0B1120] hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all"
                    >
                      <ArrowUpRight className="w-8 h-8" />
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating Decoration */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-20 right-20 w-2 h-32 bg-gradient-to-b from-[#D4AF37] to-transparent rounded-full"
      />
    </section>
  );
};