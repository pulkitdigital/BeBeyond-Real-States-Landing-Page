import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { amenities } from '../mock';

export const ModernAmenities = () => {
  return (
    <section id="amenities" className="relative py-32 bg-gradient-to-b from-[#0B1120] to-[#111827] overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #D4AF37 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] mb-4 block">World-Class</span>
          <h2 
            className="text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Premium Amenities
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Every detail designed for an extraordinary lifestyle
          </p>
        </motion.div>

        {/* Circular/Radial Layout */}
        <div className="relative">
          {/* Center Circle */}
          {/* <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-[#D4AF37] to-[#C19B2E] rounded-full flex items-center justify-center shadow-2xl shadow-[#D4AF37]/30"
          >
            <div className="text-center">
              <Icons.Sparkles className="w-16 h-16 text-white mx-auto mb-4" />
              <p className="text-white font-bold text-xl">Luxury</p>
              <p className="text-white/80 text-sm">Lifestyle</p>
            </div>
          </motion.div> */}

          {/* Amenity Cards in Circular Pattern */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {amenities.map((amenity, index) => {
              const IconComponent = Icons[amenity.icon];
              
              return (
                <motion.div
                  key={amenity.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500"
                >
                  {/* Glow on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#C19B2E] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#D4AF37]/30 group-hover:shadow-[#D4AF37]/50 transition-all"
                    >
                      {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                      {amenity.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Decoration */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mt-20 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />
      </div>

      {/* Floating Orbs */}
      <motion.div
        animate={{ y: [0, 50, 0], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 left-10 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -50, 0], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-20 right-10 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl"
      />
    </section>
  );
};