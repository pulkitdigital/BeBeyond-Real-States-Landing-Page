import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Users } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C8A96B]/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80"
                alt="Luxury Architecture"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-gray-100 max-w-xs"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-[#C8A96B] rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">15+</p>
                  <p className="text-sm text-gray-600">Years of Excellence</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-1 bg-[#C8A96B] mb-6"
            />
            <h2
              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Redefining Luxury Real Estate
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              For over 15 years, we've been at the forefront of luxury real estate, 
              connecting discerning clients with exceptional properties that define 
              sophistication and elegance.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Our portfolio showcases the finest residences, from contemporary 
              penthouses to sprawling villas, each carefully selected to meet the 
              highest standards of luxury living.
            </p>

            {/* Feature Points */}
            <div className="space-y-4 mb-8">
              {[
                'Exclusive portfolio of premium properties',
                'Personalized service and expert guidance',
                'Proven track record of successful transactions'
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#C8A96B] flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
              >
                <Users className="w-8 h-8 text-[#C8A96B] mb-3" />
                <p className="text-3xl font-bold text-gray-900 mb-1">2,500+</p>
                <p className="text-sm text-gray-600">Happy Clients</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
              >
                <CheckCircle2 className="w-8 h-8 text-[#C8A96B] mb-3" />
                <p className="text-3xl font-bold text-gray-900 mb-1">98%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};