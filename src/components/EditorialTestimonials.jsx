import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '../mock';

export const EditorialTestimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative py-16 md:py-32 bg-[#0B1120] overflow-hidden"
    >
      {/* Large Typography Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 overflow-hidden">
        <h2
          className="text-[8rem] md:text-[20rem] font-bold text-white whitespace-nowrap"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Voices
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <span className="text-[#D4AF37] text-xs sm:text-sm uppercase tracking-widest mb-3 md:mb-4 block">
            Testimonials
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 md:mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Client Stories
          </h2>
        </motion.div>

        {/* Responsive Grid: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -15 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-2xl rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500">
                {/* Quote Icon */}
                <motion.div
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-3 -right-3 md:-top-4 md:-right-4 w-12 h-12 md:w-16 md:h-16 bg-[#D4AF37] rounded-xl md:rounded-2xl flex items-center justify-center shadow-2xl shadow-[#D4AF37]/30"
                >
                  <Quote className="w-6 h-6 md:w-8 md:h-8 text-[#0B1120]" />
                </motion.div>

                {/* Stars */}
                <div className="flex gap-1 mb-4 md:mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 md:w-5 md:h-5 fill-[#D4AF37] text-[#D4AF37]"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6 md:mb-8 italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 md:gap-4 pt-4 md:pt-6 border-t border-white/10">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl object-cover shadow-lg flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-white text-base md:text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs md:text-sm text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 to-[#D4AF37]/0 group-hover:from-[#D4AF37]/10 group-hover:to-transparent rounded-2xl md:rounded-3xl transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Decorative Element */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 right-4 md:right-10 w-40 h-40 md:w-64 md:h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"
        />
      </div>
    </section>
  );
};