import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Contact = () => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t.contact.form.success);
  };

  return (
    <section id="contact" ref={containerRef} className="section-padding bg-[#FFFBF7] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Visual & Info */}
          <div className="lg:col-span-5 space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-soft-brown font-semibold uppercase tracking-[0.4em] text-[10px] mb-6 block">
                {t.contact.subtitle}
              </span>
              <h2 className="text-5xl md:text-7xl font-serif text-deep-brown mb-8">
                {t.contact.title}
              </h2>
              <p className="text-lg text-deep-brown/60 font-light leading-relaxed mb-12">
                {t.contact.p}
              </p>
            </motion.div>

            <motion.div 
              style={{ y }}
              className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl hidden lg:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1516054144837-997153e8d13d?q=80&w=1974&auto=format&fit=crop" 
                alt="Contact Visual" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-soft-brown/10 mix-blend-multiply"></div>
            </motion.div>

            <div className="space-y-10 pt-8">
              <div className="flex items-start gap-6 group">
                <div className="w-10 h-10 rounded-full border border-soft-brown/20 flex items-center justify-center text-soft-brown group-hover:bg-soft-brown group-hover:text-white transition-all duration-500">
                  <Phone size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.3em] text-soft-brown font-bold mb-2">{t.contact.phone}</h4>
                  <p className="text-xl font-serif text-deep-brown">+41 79 000 00 00</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-10 h-10 rounded-full border border-soft-brown/20 flex items-center justify-center text-soft-brown group-hover:bg-soft-brown group-hover:text-white transition-all duration-500">
                  <Mail size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.3em] text-soft-brown font-bold mb-2">{t.contact.email}</h4>
                  <p className="text-xl font-serif text-deep-brown">lucia@moonidch.ch</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-10 h-10 rounded-full border border-soft-brown/20 flex items-center justify-center text-soft-brown group-hover:bg-soft-brown group-hover:text-white transition-all duration-500">
                  <MapPin size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.3em] text-soft-brown font-bold mb-2">{t.contact.location}</h4>
                  <p className="text-xl font-serif text-deep-brown">{t.contact.locationDetail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="bg-white p-10 md:p-20 shadow-2xl rounded-sm border border-soft-brown/5 relative"
            >
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-pastel-pink/10 -z-0 rounded-bl-full"></div>
              
              <form onSubmit={handleSubmit} className="relative z-10 space-y-12">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <label htmlFor="name" className="text-[9px] uppercase tracking-[0.3em] text-soft-brown font-bold ml-1">{t.contact.form.name}</label>
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      className="w-full bg-transparent border-b border-soft-brown/20 py-4 focus:border-soft-brown outline-none transition-all font-light text-lg"
                      placeholder={t.contact.form.placeholderName}
                    />
                  </div>
                  <div className="space-y-4">
                    <label htmlFor="email" className="text-[9px] uppercase tracking-[0.3em] text-soft-brown font-bold ml-1">{t.contact.form.email}</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      className="w-full bg-transparent border-b border-soft-brown/20 py-4 focus:border-soft-brown outline-none transition-all font-light text-lg"
                      placeholder={t.contact.form.placeholderEmail}
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <label htmlFor="phone" className="text-[9px] uppercase tracking-[0.3em] text-soft-brown font-bold ml-1">{t.contact.form.phone}</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full bg-transparent border-b border-soft-brown/20 py-4 focus:border-soft-brown outline-none transition-all font-light text-lg"
                    placeholder={t.contact.form.placeholderPhone}
                  />
                </div>

                <div className="space-y-4">
                  <label htmlFor="message" className="text-[9px] uppercase tracking-[0.3em] text-soft-brown font-bold ml-1">{t.contact.form.message}</label>
                  <textarea 
                    id="message" 
                    required 
                    rows={5}
                    className="w-full bg-transparent border-b border-soft-brown/20 py-4 focus:border-soft-brown outline-none transition-all resize-none font-light text-lg"
                    placeholder={t.contact.form.placeholderMessage}
                  ></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit" 
                  className="btn-primary w-full flex items-center justify-center gap-4 group/btn h-16"
                >
                  {t.contact.form.send}
                  <ArrowUpRight size={18} className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                </motion.button>
              </form>
            </motion.div>

            {/* Map Integration */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 h-[400px] relative overflow-hidden rounded-sm shadow-xl group"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43048.16335198428!2d7.551829096235441!3d47.55839462855148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4791b9095608ad3f%3A0x40081f372af0160!2sBasel!5e0!3m2!1sde!2sch!4v1711467291000!5m2!1sde!2sch" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale contrast-[1.1] opacity-60 group-hover:opacity-100 transition-all duration-1000"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border border-soft-brown/10"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
