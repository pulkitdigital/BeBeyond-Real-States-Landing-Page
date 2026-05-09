import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Award, Users } from 'lucide-react';

export const EditorialAbout = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section className="relative py-32 bg-[#F9FAFB] overflow-hidden">
      {/* Asymmetric Grid Layout */}
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left Column - Large Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-7 relative"
          >
            <motion.div 
              style={{ y }}
              className="relative h-[700px] rounded-3xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80"
                alt="Luxury Architecture"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/60 to-transparent" />
            </motion.div>

            {/* Overlapping Small Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-16 -right-16 w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border-8 border-[#F9FAFB]"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600&q=80"
                alt="Interior"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute top-12 -right-8 bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-gray-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-2xl flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#0B1120]">15+</p>
                  <p className="text-sm text-gray-600">Years of Excellence</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-5 pt-20"
          >
            {/* Label */}
            <span className="text-[#D4AF37] text-sm uppercase tracking-widest mb-6 block">About Us</span>

            {/* Headline */}
            <h2 
              className="text-5xl font-bold text-[#0B1120] mb-8 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Crafting
              <br />
              Extraordinary
              <br />
              <span className="text-[#D4AF37]">Living Spaces</span>
            </h2>

            {/* Body Text */}
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed mb-12">
              <p>
                For over 15 years, we've been at the forefront of luxury real estate, 
                curating a portfolio of extraordinary properties that transcend conventional living.
              </p>
              <p>
                Each residence in our collection represents the pinnacle of architectural 
                innovation, combining timeless elegance with modern sophistication.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-12">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-[#0B1120] to-[#111827] rounded-2xl p-6 text-white"
              >
                <Users className="w-8 h-8 text-[#D4AF37] mb-4" />
                <p className="text-3xl font-bold mb-2">2,500+</p>
                <p className="text-sm text-gray-400">Satisfied Clients</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-[#D4AF37] to-[#C19B2E] rounded-2xl p-6 text-white"
              >
                <Award className="w-8 h-8 mb-4" />
                <p className="text-3xl font-bold mb-2">98%</p>
                <p className="text-sm text-white/80">Success Rate</p>
              </motion.div>
            </div>

            {/* CTA Link */}
            <motion.button
              whileHover={{ x: 10 }}
              className="group flex items-center gap-3 text-[#0B1120] hover:text-[#D4AF37] transition-colors font-medium"
            >
              <span>Discover Our Story</span>
              <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#D4AF37]/5 to-transparent" />
    </section>
  );
};