import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

export const CTA = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Dark Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#111827] via-[#1a1f2e] to-[#111827]" />

      {/* Animated Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-[#C8A96B]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.15, 0.25, 0.15]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C8A96B]/20 rounded-full blur-3xl"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Sparkle Icon */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="inline-flex items-center justify-center w-20 h-20 bg-[#C8A96B]/20 rounded-full mb-8"
        >
          <Sparkles className="w-10 h-10 text-[#C8A96B]" />
        </motion.div>

        {/* Gold Accent Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 120 }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-transparent via-[#C8A96B] to-transparent mx-auto mb-8"
        />

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Find Your Dream
          <br />
          <span className="text-[#C8A96B]">Property Today</span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
        >
          Schedule a private tour or consultation with our luxury real estate 
          experts and discover the property that matches your vision.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button className="bg-[#C8A96B] hover:bg-[#B89955] text-white px-10 py-7 text-lg rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-[#C8A96B]/50 hover:scale-105 group">
            Schedule a Tour
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white px-10 py-7 text-lg rounded-full backdrop-blur-sm transition-all duration-300"
          >
            Contact Us
          </Button>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex items-center justify-center gap-8 text-gray-400 text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#C8A96B] rounded-full" />
            <span>Trusted by 2,500+ Clients</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#C8A96B] rounded-full" />
            <span>$2.5B+ in Property Value</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};