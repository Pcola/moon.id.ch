import { motion } from 'motion/react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const instagramPosts = [
  { id: 1, image: 'https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=2070&auto=format&fit=crop', likes: 245, comments: 12, size: 'large' },
  { id: 2, image: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?q=80&w=2192&auto=format&fit=crop', likes: 189, comments: 8, size: 'small' },
  { id: 3, image: 'https://images.unsplash.com/photo-1514517604298-cf80e0fb7f1e?q=80&w=1974&auto=format&fit=crop', likes: 312, comments: 24, size: 'small' },
  { id: 4, image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=2036&auto=format&fit=crop', likes: 156, comments: 5, size: 'small' },
  { id: 5, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop', likes: 278, comments: 15, size: 'medium' },
  { id: 6, image: 'https://images.unsplash.com/photo-1557925923-33b27f891f88?q=80&w=1974&auto=format&fit=crop', likes: 421, comments: 32, size: 'medium' },
  { id: 7, image: 'https://images.unsplash.com/photo-1516054144837-997153e8d13d?q=80&w=1974&auto=format&fit=crop', likes: 334, comments: 18, size: 'small' },
  { id: 8, image: 'https://images.unsplash.com/photo-1535254973040-607b474cb8c2?q=80&w=2070&auto=format&fit=crop', likes: 512, comments: 45, size: 'small' },
];

const InstagramFeed = () => {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="section-padding bg-[#FFFBF7] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-soft-brown font-semibold uppercase tracking-[0.4em] text-[10px] mb-6 block">
              {t.instagram.subtitle}
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-deep-brown mb-8">
              {t.instagram.title}
            </h2>
            <div className="w-24 h-[1px] bg-soft-brown/30 mx-auto mb-12"></div>
            
            <motion.a 
              whileHover={{ scale: 1.05 }}
              href="https://www.instagram.com/moon.id.ch/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-soft-brown font-bold uppercase tracking-[0.3em] text-[10px] border border-soft-brown/20 px-8 py-4 hover:bg-soft-brown hover:text-white transition-all duration-500"
            >
              <Instagram size={14} />
              Follow @moon.id.ch
            </motion.a>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href="https://www.instagram.com/moon.id.ch/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-sm shadow-sm ${
                post.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                post.size === 'medium' ? 'md:col-span-2' : ''
              }`}
            >
              <div className="aspect-square w-full h-full">
                <img 
                  src={post.image} 
                  alt={`Instagram post ${post.id}`} 
                  className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Refined Hover Overlay */}
              <div className="absolute inset-0 bg-deep-brown/60 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center gap-6 text-cream backdrop-blur-[2px]">
                <div className="flex items-center gap-8">
                  <div className="flex flex-col items-center gap-2">
                    <Heart size={20} fill="currentColor" className="text-pastel-pink" />
                    <span className="text-[10px] font-bold tracking-widest">{post.likes}</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <MessageCircle size={20} fill="currentColor" />
                    <span className="text-[10px] font-bold tracking-widest">{post.comments}</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                  <ExternalLink size={16} className="text-cream/50" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
