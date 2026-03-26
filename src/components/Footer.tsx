import { Instagram, Facebook, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep-brown text-cream pt-32 pb-12 px-8 overflow-hidden relative">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pastel-pink/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-12 mb-32">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-5">
            <h2 className="text-5xl md:text-6xl font-serif font-medium mb-10 tracking-tighter">moon.id.ch</h2>
            <p className="text-cream/40 max-w-md mb-12 leading-relaxed font-light text-lg italic font-serif">
              "{t.footer.desc}"
            </p>
            <div className="flex space-x-8">
              <a href="https://www.instagram.com/moon.id.ch/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-cream/30 hover:text-pastel-pink transition-all">
                <Instagram size={16} strokeWidth={1} />
                <span>Instagram</span>
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1" />
              </a>
              <a href="#" className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-cream/30 hover:text-pastel-pink transition-all">
                <Facebook size={16} strokeWidth={1} />
                <span>Facebook</span>
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 lg:ml-auto">
            <h4 className="text-[9px] uppercase tracking-[0.4em] font-bold text-cream/20 mb-10">{t.footer.quickLinks}</h4>
            <ul className="space-y-6">
              {[
                { name: t.nav.home, href: '#home' },
                { name: t.nav.about, href: '#about' },
                { name: t.nav.products, href: '#products' },
                { name: t.nav.gallery, href: '#gallery' },
                { name: t.nav.contact, href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm font-light tracking-widest hover:text-soft-brown transition-all block group">
                    <span className="inline-block transition-transform group-hover:translate-x-2">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-4 lg:ml-auto">
            <h4 className="text-[9px] uppercase tracking-[0.4em] font-bold text-cream/20 mb-10">{t.nav.contact}</h4>
            <div className="space-y-8">
              <a href="tel:+41790000000" className="flex items-center gap-6 group">
                <div className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-cream/30 group-hover:border-soft-brown group-hover:text-soft-brown transition-all">
                  <Phone size={14} strokeWidth={1} />
                </div>
                <span className="text-lg font-serif text-cream/60 group-hover:text-cream transition-colors">+41 79 000 00 00</span>
              </a>
              
              <a href="mailto:lucia@moonidch.ch" className="flex items-center gap-6 group">
                <div className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-cream/30 group-hover:border-soft-brown group-hover:text-soft-brown transition-all">
                  <Mail size={14} strokeWidth={1} />
                </div>
                <span className="text-lg font-serif text-cream/60 group-hover:text-cream transition-colors">lucia@moonidch.ch</span>
              </a>

              <div className="pt-8 border-t border-cream/5">
                <p className="text-[9px] uppercase tracking-[0.4em] text-cream/20 mb-2">Location</p>
                <p className="text-2xl font-serif text-cream/80">Basel, Switzerland</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-cream/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] uppercase tracking-[0.3em] text-cream/20">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p>© {currentYear} moon.id.ch (Lucia Kajan)</p>
            <span className="hidden md:block w-1 h-1 bg-cream/10 rounded-full"></span>
            <p>{t.footer.rights}</p>
          </div>
          <div className="flex gap-12">
            <a href="#" className="hover:text-cream transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-cream transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
