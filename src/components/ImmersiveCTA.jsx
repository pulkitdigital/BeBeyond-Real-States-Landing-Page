import { motion } from 'framer-motion';
import { Sparkles, Phone, Mail } from 'lucide-react';
import { Button } from './ui/button';

export const ImmersiveCTA = () => {
  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B1120]">
      
      {/* Cinematic Background */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2000&q=80)',
            filter: 'brightness(0.4) contrast(1.2)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120]/95 via-[#0B1120]/90 to-[#0B1120]/95" />
      </motion.div>

      {/* Animated Glows */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/3 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] bg-[#D4AF37]/20 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.5, 1, 1.5], opacity: [0.15, 0.25, 0.15], rotate: [360, 180, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/3 w-[400px] sm:w-[600px] lg:w-[900px] h-[400px] sm:h-[600px] lg:h-[900px] bg-[#D4AF37]/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-32 text-center flex flex-col items-center">

        {/* Floating Icon */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
            scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-[#D4AF37]/10 backdrop-blur-2xl rounded-full mb-8 sm:mb-10 lg:mb-14 border border-[#D4AF37]/30"
        >
          <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 text-[#D4AF37]" />
        </motion.div>

        {/* Gold Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent w-full max-w-xs sm:max-w-sm md:max-w-md mb-8 sm:mb-10 lg:mb-14"
        />

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-5 sm:mb-6"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <span className="text-white">Begin Your</span>
            <br />
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F4D03F] to-[#D4AF37]"
              style={{ backgroundSize: '200% auto' }}
            >
              Luxury Journey
            </span>
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-gray-300 mb-10 sm:mb-14 lg:mb-16 max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-4xl mx-auto leading-relaxed px-2"
        >
          Schedule a private consultation and discover properties that
          transcend expectations.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex flex-col sm:flex-row gap-5 sm:gap-6 lg:gap-8 justify-center items-center mb-12 sm:mb-16 lg:mb-20 w-full"
        >
          <Button className="group relative overflow-hidden bg-[#D4AF37] hover:bg-[#C19B2E] text-[#0B1120] w-full sm:w-auto px-8 sm:px-12 lg:px-16 py-5 sm:py-6 lg:py-8 text-base sm:text-lg lg:text-xl rounded-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/50">
            <span className="relative z-10 font-medium">Schedule Consultation</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#F4D03F] to-[#D4AF37]"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.8 }}
            />
          </Button>

          <div className="flex items-center gap-4 sm:gap-5">
            <motion.a
              href="tel:+15551234567"
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white/5 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all backdrop-blur-xl"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
            </motion.a>
            <motion.a
              href="mailto:info@luxuryestate.com"
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white/5 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all backdrop-blur-xl"
              aria-label="Email us"
            >
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
            </motion.a>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 1 }}
          className="grid grid-cols-3 gap-4 sm:gap-8 lg:gap-12 w-full max-w-xs sm:max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto"
        >
          {[
            { value: '2,500+', label: 'Elite Clients' },
            { value: '$2.5B+', label: 'Portfolio Value' },
            { value: '15+', label: 'Years Excellence' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-[#D4AF37] rounded-full mx-auto mb-3 sm:mb-4" />
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#D4AF37] mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
      />
    </section>
  );
};