import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { amenities } from '../mock';

export const ImmersiveAmenities = () => {
  return (
    <section className="relative py-32 bg-[#F9FAFB] overflow-hidden">
      {/* Diagonal Split Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#F9FAFB]" />
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-br from-[#0B1120] to-[#111827] transform skew-x-12 origin-top-right" />
      </div>

      <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
        {/* Floating Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="max-w-2xl">
            <span className="text-[#D4AF37] text-sm uppercase tracking-widest mb-4 block">Amenities</span>
            <h2 
              className="text-6xl font-bold text-[#0B1120] mb-6 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              World-Class
              <br />
              <span className="text-[#D4AF37]">Facilities</span>
            </h2>
            <p className="text-xl text-gray-600">
              Every detail designed for an extraordinary lifestyle
            </p>
          </div>
        </motion.div>

        {/* Split Layout */}
        <div className="grid grid-cols-2 gap-16">
          {/* Left Column - Dark Cards */}
          <div className="space-y-6">
            {amenities.slice(0, 3).map((amenity, index) => {
              const IconComponent = Icons[amenity.icon];
              return (
                <motion.div
                  key={amenity.id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="group bg-gradient-to-br from-[#0B1120] to-[#111827] rounded-3xl p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-500 cursor-pointer"
                >
                  <div className="flex items-start gap-6">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-20 h-20 bg-[#D4AF37]/20 rounded-2xl flex items-center justify-center flex-shrink-0 backdrop-blur-xl border border-[#D4AF37]/30"
                    >
                      {IconComponent && <IconComponent className="w-10 h-10 text-[#D4AF37]" />}
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                        {amenity.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {amenity.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column - Light Cards */}
          <div className="space-y-6 pt-20">
            {amenities.slice(3, 6).map((amenity, index) => {
              const IconComponent = Icons[amenity.icon];
              return (
                <motion.div
                  key={amenity.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ x: -10, scale: 1.02 }}
                  className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl border border-gray-200 hover:border-[#D4AF37]/40 transition-all duration-500 cursor-pointer"
                >
                  <div className="flex items-start gap-6">
                    <motion.div
                      whileHover={{ rotate: -360 }}
                      transition={{ duration: 0.6 }}
                      className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#C19B2E] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#D4AF37]/30"
                    >
                      {IconComponent && <IconComponent className="w-10 h-10 text-white" />}
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#0B1120] mb-3 group-hover:text-[#D4AF37] transition-colors">
                        {amenity.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {amenity.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 left-10 w-32 h-32 border border-[#D4AF37]/20 rounded-full"
      />
      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-1/4 right-20 w-4 h-4 bg-[#D4AF37] rounded-full"
      />
    </section>
  );
};