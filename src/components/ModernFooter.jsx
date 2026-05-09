import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const FacebookIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const ModernFooter = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: ['About Us', 'Our Team', 'Careers', 'Press']
    },
    {
      title: 'Properties',
      links: ['Featured', 'Villas', 'Penthouses', 'Apartments']
    },
    {
      title: 'Resources',
      links: ['Blog', 'Market Reports', 'Investment', 'FAQs']
    },
    {
      title: 'Legal',
      links: ['Privacy', 'Terms', 'Cookies', 'Disclaimer']
    }
  ];

  const socialLinks = [
    { icon: FacebookIcon, href: '#' },
    { icon: InstagramIcon, href: '#' },
    { icon: TwitterIcon, href: '#' },
    { icon: LinkedinIcon, href: '#' }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#0B1120] via-[#111827] to-[#0B1120] text-white overflow-hidden">
      {/* Decorative Top Border */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
        {/* Main Footer Content */}
        <div className="py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Brand Section */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2
                  className="text-4xl font-bold mb-6"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  <span className="text-white">LUXURY</span>
                  <span className="text-[#D4AF37]">ESTATE</span>
                </h2>
                <p className="text-gray-400 mb-8 leading-relaxed text-lg max-w-md">
                  Curating exceptional properties that define the pinnacle
                  of luxury living and architectural excellence.
                </p>

                {/* Contact Info */}
                <div className="space-y-4 mb-8">
                  <a href="tel:+15551234567" className="flex items-center gap-3 text-gray-400 hover:text-[#D4AF37] transition-colors group">
                    <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-all">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span>+1 (555) 123-4567</span>
                  </a>
                  <a href="mailto:info@luxuryestate.com" className="flex items-center gap-3 text-gray-400 hover:text-[#D4AF37] transition-colors group">
                    <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-all">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span>info@luxuryestate.com</span>
                  </a>
                  <div className="flex items-center gap-3 text-gray-400">
                    <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span>123 Luxury Ave, Dubai</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-3">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <motion.a
                        key={index}
                        href={social.href}
                        whileHover={{ scale: 1.1, y: -3 }}
                        className="w-12 h-12 bg-white/5 hover:bg-[#D4AF37] rounded-full flex items-center justify-center transition-all duration-300"
                      >
                        <IconComponent />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Links Sections */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-8">
              {footerSections.map((section, sectionIndex) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: sectionIndex * 0.1 }}
                >
                  <h3 className="text-[#D4AF37] font-bold mb-6 text-sm uppercase tracking-wider">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                        >
                          <span>{link}</span>
                          <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-500 text-sm"
            >
              <p>
                © {currentYear} LuxuryEstate. All rights reserved. | Created by{' '}
                <a
                  href="https://www.bebeyond.digital/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:text-[#C19B2E] transition-colors font-medium"
                >
                  BeBeyond
                </a>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-6 text-sm text-gray-500"
            >
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Cookies</a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};