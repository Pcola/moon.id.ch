import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const categories = (t: any) => [
  { id: 'all', name: t.products.categories.all },
  { id: 'cakes', name: t.products.categories.cakes },
  { id: 'macarons', name: t.products.categories.macarons },
  { id: 'cookies', name: t.products.categories.cookies },
  { id: 'cupcakes', name: t.products.categories.cupcakes },
  { id: 'services', name: t.products.categories.services },
];

const products = [
  {
    id: 1,
    category: 'cakes',
    name: 'Elegant Wedding Cake',
    description: 'Multi-tiered cake with delicate cream and fresh flowers.',
    price: 'from 120 CHF',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb8c2?q=80&w=2070&auto=format&fit=crop',
    details: 'Sizes: S (10-15 portions), M (20-30 portions), L (40+ portions)'
  },
  {
    id: 2,
    category: 'macarons',
    name: 'Macaron Mix',
    description: 'French macarons in various flavors (pistachio, raspberry, vanilla).',
    price: '3.50 CHF / pc',
    image: 'https://images.unsplash.com/photo-1558326567-98ae24e55996?q=80&w=1959&auto=format&fit=crop',
    details: 'Minimum order 6 pieces.'
  },
  {
    id: 3,
    category: 'cookies',
    name: 'Chocolate Cookies',
    description: 'Soft cookies with chunks of dark Belgian chocolate.',
    price: '4.00 CHF / pc',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=2064&auto=format&fit=crop',
    details: 'Baked fresh every morning.'
  },
  {
    id: 4,
    category: 'cupcakes',
    name: 'Vanilla Dream',
    description: 'Fluffy sponge with rich vanilla cream and sprinkles.',
    price: '5.50 CHF / pc',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=2080&auto=format&fit=crop',
    details: 'Color customization available.'
  },
  {
    id: 5,
    category: 'cakes',
    name: 'Birthday Cake',
    description: 'Modern design with chocolate drip effect and fruit.',
    price: 'from 85 CHF',
    image: 'https://images.unsplash.com/photo-1562233237-10d556a91802?q=80&w=1974&auto=format&fit=crop',
    details: 'Flavor of your choice.'
  },
  {
    id: 6,
    category: 'services',
    name: 'Sugar Figures',
    description: 'Hand-modeled sugar paste figures according to your template.',
    price: '+15 CHF / pc',
    image: 'https://images.unsplash.com/photo-1516054144837-997153e8d13d?q=80&w=1974&auto=format&fit=crop',
    details: 'Add-on service for cakes.'
  }
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" ref={containerRef} className="section-padding bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-0">
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-pastel-pink/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-soft-brown/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-soft-brown font-semibold uppercase tracking-[0.4em] text-[10px] mb-6 block">
              {t.products.subtitle}
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-deep-brown mb-8">
              {t.products.title}
            </h2>
            <div className="w-24 h-[1px] bg-soft-brown/30 mx-auto"></div>
          </motion.div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-24">
          {categories(t).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all relative py-2 group ${
                activeCategory === cat.id 
                  ? 'text-deep-brown' 
                  : 'text-deep-brown/30 hover:text-deep-brown'
              }`}
            >
              {cat.name}
              <motion.div 
                initial={false}
                animate={{ 
                  width: activeCategory === cat.id ? '100%' : '0%',
                  opacity: activeCategory === cat.id ? 1 : 0
                }}
                className="absolute bottom-0 left-0 h-[2px] bg-soft-brown"
              />
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-8 rounded-sm shadow-sm group-hover:shadow-2xl transition-all duration-700">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Elegant Overlay */}
                  <div className="absolute inset-0 bg-deep-brown/60 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center p-12 text-center text-cream backdrop-blur-[3px]">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center"
                    >
                      <p className="text-xs mb-8 font-serif italic tracking-wide leading-relaxed opacity-90">{product.details}</p>
                      <a href="#contact" className="btn-primary bg-cream text-deep-brown hover:bg-pastel-pink border-none">
                        {t.products.interest}
                      </a>
                    </motion.div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-serif text-3xl text-deep-brown leading-none group-hover:text-soft-brown transition-colors duration-500">
                      {product.name}
                    </h3>
                    <span className="text-soft-brown font-semibold text-xs tracking-widest uppercase whitespace-nowrap pt-2">
                      {product.price}
                    </span>
                  </div>
                  <div className="w-full h-[1px] bg-deep-brown/5"></div>
                  <p className="text-[11px] text-deep-brown/50 font-medium tracking-widest uppercase leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Custom Order Feature Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-40 relative group"
        >
          <div className="absolute inset-0 bg-pastel-pink/20 rounded-sm -rotate-1 group-hover:rotate-0 transition-transform duration-700"></div>
          <div className="relative bg-white border border-soft-brown/10 p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 shadow-xl">
            <div className="max-w-2xl text-center md:text-left">
              <h3 className="text-4xl md:text-5xl font-serif text-deep-brown mb-6">
                {t.products.customNote}
              </h3>
              <p className="text-deep-brown/50 text-sm font-light tracking-wide leading-relaxed">
                Every celebration is unique. We create bespoke designs tailored to your vision, from personalized flavors to intricate sugar art.
              </p>
            </div>
            <a 
              href="#contact" 
              className="btn-primary flex items-center gap-4 group/btn"
            >
              {t.products.writeUs}
              <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-2" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
