import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { features } from '../mock';

export const PremiumFeatures = () => {
  return (
    <section id="features" className="relative py-32 bg-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-20"
        >
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] mb-4 block">Excellence</span>
          <h2
            className="text-5xl lg:text-6xl font-bold text-[#0B1120] mb-6 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Why Choose
            <br />
            <span className="text-[#D4AF37]">Our Properties</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Experience unparalleled service and exceptional properties
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = Icons[feature.icon];
            const isLarge = index === 0 || index === 4;
            const isTall = index === 1 || index === 5;
            const colSpan = isLarge ? 'lg:col-span-2' : 'lg:col-span-1';
            const rowSpan = isTall ? 'lg:row-span-2' : '';

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`${colSpan} ${rowSpan} group relative bg-gradient-to-br from-[#0B1120] to-[#1E3A5F] rounded-3xl p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden`}
              >
                {/* Hover Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-3xl"
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.8 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-[#D4AF37]/20 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                  >
                    {IconComponent && (
                      <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-[#D4AF37]" />
                    )}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
                    {feature.description}
                  </p>

                  {/* Decorative Number */}
                  <div
                    className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 text-6xl sm:text-7xl font-bold text-white/5 leading-none select-none"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {(index + 1).toString().padStart(2, '0')}
                  </div>
                </div>

                {/* Corner Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Decorative Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-20 left-10 w-40 h-40 border-2 border-[#D4AF37]/20 rounded-full"
      />
    </section>
  );
};