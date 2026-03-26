import { motion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import { useRef } from 'react';

const About = () => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section id="about" ref={containerRef} className="section-padding bg-[#FFFBF7] relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.02] select-none">
        <span className="text-[30vw] font-serif italic leading-none whitespace-nowrap">Lucia Kajan</span>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 lg:gap-24 items-center relative z-10">
        
        {/* Visual Composition */}
        <div className="lg:col-span-6 relative">
          <motion.div 
            style={{ y, rotate }}
            className="relative z-10 aspect-[4/5] overflow-hidden shadow-2xl rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop" 
              alt="Lucia Kajan at work" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          {/* Overlapping Secondary Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute -bottom-16 -right-12 w-1/2 aspect-square overflow-hidden shadow-xl border-[8px] border-white z-20 hidden md:block"
          >
            <img 
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1989&auto=format&fit=crop" 
              alt="Pastry Detail" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute -top-12 -left-12 w-32 h-32 border-l border-t border-soft-brown/30"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-pastel-pink/20 blur-3xl -z-10"></div>
        </div>

        {/* Text Content */}
        <div className="lg:col-span-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-soft-brown font-semibold uppercase tracking-[0.4em] text-[10px]">{t.about.subtitle}</span>
              <div className="h-[1px] flex-grow bg-soft-brown/20"></div>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif text-deep-brown mb-12 leading-[1.1] tracking-tight">
              {t.about.title}
            </h2>
            
            <div className="space-y-10 text-deep-brown/80 font-light leading-relaxed">
              <p className="text-2xl italic font-serif text-soft-brown leading-snug">
                "{t.about.p1}"
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                <p>{t.about.p2}</p>
                <p>{t.about.p3}</p>
              </div>
            </div>
            
            <div className="mt-20 grid grid-cols-2 gap-12 border-t border-soft-brown/10 pt-12">
              <div className="flex flex-col">
                <span className="font-serif text-5xl text-deep-brown mb-2">100%</span>
                <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-soft-brown">{t.about.stat1}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-5xl text-deep-brown mb-2">Premium</span>
                <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-soft-brown">{t.about.stat2}</span>
              </div>
            </div>

            {/* Signature Placeholder */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-16"
            >
              <span className="font-serif italic text-3xl text-soft-brown/40 block">Lucia Kajan</span>
              <span className="text-[10px] uppercase tracking-widest opacity-40 mt-2 block">Founder & Pastry Chef</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
