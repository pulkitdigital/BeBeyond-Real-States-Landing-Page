import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Phone } from 'lucide-react';
import { Button } from './ui/button';

export const FullscreenCTA = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B1120]">
      {/* Background Image with Parallax */}
      <motion.div 
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=80)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120]/95 via-[#0B1120]/90 to-[#0B1120]/95" />
      </motion.div>

      {/* Animated Glow Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#D4AF37]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#D4AF37]/20 rounded-full blur-3xl"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 text-center">
        {/* Floating Sparkle Icon */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="inline-flex items-center justify-center w-24 h-24 bg-[#D4AF37]/10 backdrop-blur-xl rounded-full mb-12 border border-[#D4AF37]/30"
        >
          <Sparkles className="w-12 h-12 text-[#D4AF37]" />
        </motion.div>

        {/* Gold Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 200 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-12"
        />

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold text-white mb-8 leading-none"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Begin Your
          <br />
          <span className="text-[#D4AF37]">Luxury Journey</span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-2xl text-gray-300 mb-16 max-w-3xl mx-auto leading-relaxed"
        >
          Schedule a private consultation with our luxury real estate experts 
          and discover properties that exceed your highest expectations.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
        >
          <Button className="group bg-[#D4AF37] hover:bg-[#C19B2E] text-[#0B1120] px-12 py-8 text-xl rounded-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/50">
            Schedule Consultation
            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" />
          </Button>
          
          <Button
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white px-12 py-8 text-xl rounded-full backdrop-blur-sm transition-all duration-500"
          >
            <Phone className="w-5 h-5 mr-3" />
            +1 (555) 123-4567
          </Button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-12 text-gray-400"
        >
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#D4AF37] rounded-full" />
            <span className="text-sm">2,500+ Satisfied Clients</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#D4AF37] rounded-full" />
            <span className="text-sm">$2.5B+ Portfolio Value</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#D4AF37] rounded-full" />
            <span className="text-sm">15+ Years Excellence</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
      />
    </section>
  );
};