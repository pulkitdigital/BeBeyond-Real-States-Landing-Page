import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { features } from '../mock';

export const CreativeFeatures = () => {
  return (
    <section className="relative py-32 bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#D4AF37] text-sm uppercase tracking-widest mb-4 block">Excellence</span>
          <h2 
            className="text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Unparalleled expertise in luxury real estate
          </p>
        </motion.div>

        {/* Creative Asymmetric Grid */}
        <div className="grid grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = Icons[feature.icon];
            
            // Different sizes and positions for asymmetry
            const isLarge = index === 0 || index === 4;
            const colSpan = isLarge ? 'col-span-2' : 'col-span-1';
            const height = isLarge ? 'h-80' : 'h-64';
            
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`${colSpan} ${height} group relative overflow-hidden rounded-3xl cursor-pointer`}
              >
                {/* Background with gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#111827] to-[#0B1120] group-hover:from-[#D4AF37]/10 group-hover:to-[#111827] transition-all duration-500" />
                
                {/* Border glow effect */}
                <div className="absolute inset-0 border border-[#D4AF37]/20 rounded-3xl group-hover:border-[#D4AF37]/60 transition-all duration-500" />
                
                {/* Decorative blur orb */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-20 -right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl"
                />

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col justify-between">
                  <div>
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 bg-[#D4AF37]/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-xl border border-[#D4AF37]/30"
                    >
                      {IconComponent && <IconComponent className="w-8 h-8 text-[#D4AF37]" />}
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Hover Arrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-[#D4AF37] font-medium opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <span className="text-sm">Learn More</span>
                    <Icons.ArrowRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating decoration */}
      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute bottom-20 left-20 w-2 h-32 bg-gradient-to-b from-[#D4AF37] to-transparent rounded-full"
      />
    </section>
  );
};