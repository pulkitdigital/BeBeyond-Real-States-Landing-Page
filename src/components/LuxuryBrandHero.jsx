import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from './ui/button';

export const LuxuryBrandHero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);
  const yText = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const yImage = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-[#0B1120]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Cinematic Background Image */}
        <motion.div 
          style={{ scale, y: yImage }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2000&q=80)',
              filter: 'brightness(0.6) contrast(1.1)'
            }}
          />
          {/* Cinematic Vignette */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#0B1120]/30 to-[#0B1120]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/50" />
        </motion.div>

        {/* Floating Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#D4AF37]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.3, 0.2],
            x: [0, -40, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-[#D4AF37]/20 rounded-full blur-3xl"
        />

        {/* Large Overlapping Typography */}
        <motion.div 
          style={{ opacity, y: yText }}
          className="relative h-full flex items-center justify-center"
        >
          <div className="max-w-7xl mx-auto px-8 lg:px-16 text-center">
            {/* Premium Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-2xl border border-[#D4AF37]/30 rounded-full mb-12"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-[#D4AF37] rounded-full"
              />
              <span className="text-[#D4AF37] text-sm font-medium tracking-[0.3em] uppercase">Exclusive Collection</span>
            </motion.div>

            {/* Massive Cinematic Headline */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1.2 }}
              className="mb-8"
            >
              <h1 
                className="text-[10vw] lg:text-[8vw] font-bold leading-[0.9] text-white mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Where
              </h1>
              <h1 
                className="text-[12vw] lg:text-[10vw] font-bold leading-[0.9] tracking-tight"
                style={{ 
                  fontFamily: 'Playfair Display, serif',
                  background: 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 50%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundSize: '200% auto',
                  animation: 'shine 3s linear infinite'
                }}
              >
                Architecture
              </h1>
              <h1 
                className="text-[10vw] lg:text-[8vw] font-bold leading-[0.9] text-white"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Meets Art
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Curating the world's most extraordinary residences.
              <br />
              Where every detail tells a story of luxury.
            </motion.p>

            {/* Premium CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Button className="group relative overflow-hidden bg-[#D4AF37] hover:bg-[#C19B2E] text-[#0B1120] px-10 py-7 text-lg rounded-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/50">
                <span className="relative z-10 font-medium">Explore Collection</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#F4D03F] to-[#D4AF37]"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
              </Button>
              
              <button className="group flex items-center gap-3 text-white hover:text-[#D4AF37] transition-all duration-300">
                <div className="w-16 h-16 border-2 border-white/30 rounded-full flex items-center justify-center group-hover:border-[#D4AF37] group-hover:rotate-90 transition-all duration-500">
                  <ArrowDown className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">Discover More</span>
              </button>
            </motion.div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 1 }}
              className="mt-24 flex items-center justify-center gap-16"
            >
              {[
                { value: '$2.5B', label: 'Portfolio' },
                { value: '500+', label: 'Properties' },
                { value: '15Y', label: 'Excellence' }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="text-center cursor-default"
                >
                  <div className="text-4xl lg:text-5xl font-bold text-[#D4AF37] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Progress Indicator */}
        <motion.div 
          style={{ scaleY: scrollYProgress }}
          className="fixed right-8 top-1/2 transform -translate-y-1/2 w-px h-32 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent origin-top z-50"
        />
      </div>

      {/* Shine Animation */}
      <style jsx>{`
        @keyframes shine {
          to {
            background-position: 200% center;
          }
        }
      `}</style>
    </section>
  );
};