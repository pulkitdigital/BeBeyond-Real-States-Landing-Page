import { motion } from 'framer-motion';
import { Search, MapPin, Home } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { stats } from '../mock';

export const ClassicHero = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-[#0B1120]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=2000&q=80)',
            filter: 'brightness(0.5)'
          }}
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/70 via-[#0B1120]/50 to-[#0B1120]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/40 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 py-32 text-center">
          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 
              className="text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Luxury Living
            </h1>
            <h1 
              className="text-6xl lg:text-7xl font-bold text-[#D4AF37] mb-8 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Redefined
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl lg:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
          >
            Discover premium residences designed for extraordinary lifestyles.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button className="bg-[#D4AF37] hover:bg-[#C19B2E] text-[#0B1120] px-10 py-7 text-lg rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/50 hover:scale-105">
              Explore Properties
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white/70 text-white hover:bg-white hover:text-[#0B1120] px-10 py-7 text-lg rounded-full transition-all duration-300 backdrop-blur-sm"
            >
              Schedule a Tour
            </Button>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-4xl mx-auto bg-[#1a1f2e]/80 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Location"
                  className="pl-12 bg-white/90 border-0 h-14 rounded-2xl text-gray-900 placeholder:text-gray-500"
                />
              </div>
              <div className="relative">
                <Home className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Property Type"
                  className="pl-12 bg-white/90 border-0 h-14 rounded-2xl text-gray-900 placeholder:text-gray-500"
                />
              </div>
              <Button className="bg-[#D4AF37] hover:bg-[#C19B2E] text-[#0B1120] h-14 rounded-2xl transition-all duration-300 hover:shadow-lg text-base font-semibold">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section at Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="relative z-10 pb-12"
      >
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-[#1a1f2e]/60 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center"
              >
                <h3 className="text-4xl lg:text-5xl font-bold text-[#D4AF37] mb-2">
                  {stat.value}
                </h3>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl"
      />
    </section>
  );
};