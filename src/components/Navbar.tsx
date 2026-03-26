import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import { Language } from '../translations';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.products, href: '#products' },
    { name: t.nav.gallery, href: '#gallery' },
    { name: t.nav.reviews, href: '#reviews' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'de', label: 'DE' },
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'it', label: 'IT' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/80 backdrop-blur-xl py-4 shadow-sm' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="text-3xl font-serif font-medium tracking-tighter text-deep-brown">
          moon.id.ch
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-medium uppercase tracking-[0.25em] hover:text-soft-brown transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-soft-brown transition-all group-hover:w-full"></span>
            </a>
          ))}
          
          <div className="flex items-center space-x-4 ml-6 border-l border-deep-brown/10 pl-6">
            <div className="flex items-center space-x-2">
              <Globe size={14} className="text-deep-brown/40" />
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`text-[10px] font-bold tracking-widest transition-colors ${
                    language === lang.code ? 'text-soft-brown' : 'text-deep-brown/40 hover:text-deep-brown'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-deep-brown focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-screen bg-cream z-50 lg:hidden flex flex-col"
          >
            <div className="p-8 flex justify-between items-center">
              <span className="text-2xl font-serif tracking-tighter">moon.id.ch</span>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-deep-brown/5 rounded-full transition-colors">
                <X size={32} strokeWidth={1} />
              </button>
            </div>
            
            <div className="flex flex-col items-center justify-center flex-grow space-y-12">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + (i * 0.1), duration: 0.5 }}
                  className="text-4xl font-serif hover:italic transition-all relative group"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-soft-brown transition-all group-hover:w-full"></span>
                </motion.a>
              ))}
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex space-x-8 pt-16 border-t border-deep-brown/5 w-2/3 justify-center"
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`text-xs font-bold tracking-[0.2em] transition-all ${
                      language === lang.code ? 'text-soft-brown scale-110' : 'text-deep-brown/30'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </motion.div>
            </div>

            <div className="p-12 text-center">
              <p className="text-[9px] uppercase tracking-[0.4em] text-deep-brown/30">Basel, Switzerland</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
