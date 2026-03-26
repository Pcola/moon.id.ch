import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, MapPin } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRef } from 'react';

const Hero = () => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative h-screen w-full overflow-hidden flex items-center bg-[#FFFBF7]"
    >
      {/* Background Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div style={{ scale }} className="w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=2074&auto=format&fit=crop" 
            alt="Elegant Pastry" 
            className="w-full h-full object-cover opacity-20 grayscale-[20%]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        {/* Decorative Shapes */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-pastel-pink/30 blur-[120px]"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-[-10%] left-[-5%] w-[30vw] h-[30vw] rounded-full bg-soft-brown/20 blur-[100px]"
        />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-soft-brown"></div>
              <span className="text-soft-brown uppercase tracking-[0.5em] text-[10px] font-semibold">
                {t.hero.subtitle}
              </span>
            </div>
            
            <h1 className="text-[12vw] lg:text-[8vw] xl:text-[7.5vw] font-serif leading-[0.85] tracking-tighter text-deep-brown mb-10">
              {t.hero.title.split(' ').map((word, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span 
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1), duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="block italic font-light text-soft-brown mt-2 text-[0.8em]"
              >
                moon.id.ch
              </motion.span>
            </h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-wrap gap-6 mt-12"
            >
              <a href="#contact" className="btn-primary">
                {t.hero.orderNow}
              </a>
              <a href="#products" className="btn-outline">
                {t.hero.ourOffer}
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column: Visual Element */}
        <div className="hidden lg:block lg:col-span-5 xl:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20"
          >
            <div className="aspect-[4/5] w-full max-w-[500px] ml-auto overflow-hidden rounded-t-full shadow-2xl border-[12px] border-white">
              <img 
                src="https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=2070&auto=format&fit=crop" 
                alt="Lucia Kajan Pastry Art" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 glass-card p-8 rounded-full flex flex-col items-center justify-center text-center w-40 h-40 border-soft-brown/20"
            >
              <MapPin size={20} className="text-soft-brown mb-2" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-deep-brown">Basel</span>
              <span className="text-[9px] text-soft-brown uppercase tracking-tighter">Switzerland</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-soft-brown rotate-90 mb-8 origin-left">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-soft-brown to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
