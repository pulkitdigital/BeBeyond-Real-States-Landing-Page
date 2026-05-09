import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import { Button } from './ui/button';

export const CinematicHero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section className="relative min-h-screen bg-[#0B1120] overflow-hidden">
      {/* Split Screen Layout */}
      <div className="absolute inset-0 flex">
        {/* Left Side - Full Height Image with Parallax */}
        <motion.div 
          style={{ y: y1, scale }}
          className="w-1/2 relative"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B1120]" />
        </motion.div>

        {/* Right Side - Content */}
        <div className="w-1/2 relative z-10" />
      </div>

      {/* Floating Content */}
      <div className="relative z-20 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 w-full">
          <div className="grid grid-cols-2 gap-16 items-center">
            {/* Left - Empty for image */}
            <div />
            
            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {/* Floating Label */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-xl border border-[#D4AF37]/30 rounded-full mb-8"
              >
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
                <span className="text-[#D4AF37] text-sm font-medium">Exclusive Collection 2026</span>
              </motion.div>

              {/* Main Headline */}
              <h1 
                className="text-7xl lg:text-8xl font-bold text-white mb-6 leading-none"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Where
                <br />
                <span className="text-[#D4AF37]">Architecture</span>
                <br />
                Meets Art
              </h1>

              {/* Subheadline */}
              <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg">
                Discover exceptional residences that redefine luxury living through 
                innovative design and unparalleled craftsmanship.
              </p>

              {/* CTA Buttons */}
              <div className="flex items-center gap-6">
                <Button className="group bg-[#D4AF37] hover:bg-[#C19B2E] text-[#0B1120] px-8 py-6 text-lg rounded-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/30">
                  Explore Collection
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                </Button>
                
                <button className="group flex items-center gap-3 text-white hover:text-[#D4AF37] transition-colors">
                  <div className="w-14 h-14 border-2 border-white/20 rounded-full flex items-center justify-center group-hover:border-[#D4AF37] transition-all">
                    <Search className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium">View Properties</span>
                </button>
              </div>

              {/* Stats - Floating */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-16 grid grid-cols-3 gap-8"
              >
                {[
                  { value: '$2.5B+', label: 'Portfolio Value' },
                  { value: '500+', label: 'Properties' },
                  { value: '98%', label: 'Satisfaction' }
                ].map((stat, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -top-2 -left-2 w-12 h-12 bg-[#D4AF37]/10 rounded-full blur-xl" />
                    <h3 className="text-3xl font-bold text-[#D4AF37] mb-1">{stat.value}</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-gray-500 text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-[#D4AF37] to-transparent"
          />
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        style={{ y: y2 }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl"
      />
    </section>
  );
};