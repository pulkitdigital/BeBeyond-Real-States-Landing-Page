import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, TrendingUp, Users, CheckCircle2 } from 'lucide-react';

export const CinematicStory = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section id="about" ref={containerRef} className="relative py-32 bg-[#F9FAFB] overflow-hidden">
      {/* Floating Large Numbers */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 right-10 text-[20rem] font-bold text-[#D4AF37]/5 leading-none pointer-events-none"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        15
      </motion.div>

      <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
        {/* Floating Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: Layered Images */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="lg:col-span-7 relative"
          >
            {/* Main Large Image */}
            <motion.div 
              style={{ scale, y: y2 }}
              className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80"
                alt="Architecture"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/60 to-transparent" />
            </motion.div>

            {/* Floating Small Image - Top Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="absolute -top-12 -right-12 w-64 h-64 rounded-3xl overflow-hidden shadow-2xl border-8 border-[#F9FAFB]"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600&q=80"
                alt="Detail"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Stats Card - Bottom Left */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl border border-gray-100 max-w-xs"
            >
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#C19B2E] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/30">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <div>
                  <p className="text-5xl font-bold text-[#0B1120] mb-1">15+</p>
                  <p className="text-sm text-gray-600 font-medium">Years of<br />Excellence</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] via-[#F4D03F] to-transparent origin-left"
            />
          </motion.div>

          {/* Right: Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="lg:col-span-5 pt-12 lg:pt-24"
          >
            {/* Label */}
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] mb-8 block">Our Story</span>

            {/* Large Headline */}
            <h2 
              className="text-6xl lg:text-7xl font-bold text-[#0B1120] leading-tight mb-8"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Defining
              <br />
              <span className="text-[#D4AF37]">Luxury</span>
              <br />
              Living
            </h2>

            {/* Body Copy */}
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed mb-12">
              <p>
                For over 15 years, we've curated a portfolio of extraordinary 
                properties that transcend conventional real estate.
              </p>
              <p>
                Each residence represents architectural innovation, timeless 
                elegance, and uncompromising quality.
              </p>
            </div>

            {/* Feature Points */}
            <div className="space-y-4 mb-12">
              {[
                'Exclusive architectural masterpieces',
                'White-glove concierge service',
                'Proven investment excellence'
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Premium Stats */}
            <div className="grid grid-cols-2 gap-6">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-[#0B1120] to-[#111827] rounded-3xl p-8 text-white"
              >
                <Users className="w-10 h-10 text-[#D4AF37] mb-4" />
                <p className="text-4xl font-bold mb-2">2,500+</p>
                <p className="text-sm text-gray-400">Elite Clientele</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-[#D4AF37] to-[#C19B2E] rounded-3xl p-8 text-white shadow-xl shadow-[#D4AF37]/20"
              >
                <TrendingUp className="w-10 h-10 mb-4" />
                <p className="text-4xl font-bold mb-2">98%</p>
                <p className="text-sm text-white/80">Satisfaction</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 left-10 w-48 h-48 border border-[#D4AF37]/10 rounded-full"
      />
    </section>
  );
};