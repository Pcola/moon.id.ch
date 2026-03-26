import { motion } from 'motion/react';
import { Star, Quote, MessageSquare } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const reviews = [
  {
    id: 1,
    name: 'Martina S.',
    rating: 5,
    text: 'The cake from Lucia was not only beautiful to look at, but the taste was absolutely phenomenal. The guests at the wedding couldn\'t praise it enough. I recommend it with all ten!',
    date: 'February 2024',
    featured: true
  },
  {
    id: 2,
    name: 'Peter H.',
    rating: 5,
    text: 'I ordered macarons as a gift and they were perfect. Crunchy and yet moist at the same time, exactly as they should be. Communication was fast and professional.',
    date: 'January 2024',
    featured: false
  },
  {
    id: 3,
    name: 'Zuzana K.',
    rating: 5,
    text: 'The best cookies I\'ve ever eaten! Lucia has an incredible talent. It certainly wasn\'t my last order.',
    date: 'December 2023',
    featured: false
  },
  {
    id: 4,
    name: 'Elena M.',
    rating: 5,
    text: 'The cupcakes for the children\'s party were a hit. Beautiful decoration and the kids loved them. Thank you very much for making the birthday special.',
    date: 'October 2023',
    featured: false
  }
];

const Reviews = () => {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="section-padding bg-[#FFFBF7] overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-pastel-pink/5 -z-0 hidden lg:block"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-soft-brown font-semibold uppercase tracking-[0.4em] text-[10px] mb-6 block">
              {t.reviews.subtitle}
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-deep-brown mb-8">
              {t.reviews.title}
            </h2>
            <div className="w-24 h-[1px] bg-soft-brown/30 mx-auto"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Featured Review */}
          <div className="lg:col-span-7">
            {reviews.filter(r => r.featured).map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative p-12 md:p-20 bg-white shadow-2xl rounded-sm border border-soft-brown/5"
              >
                <Quote className="absolute top-12 left-12 text-pastel-pink/20" size={120} strokeWidth={0.5} />
                
                <div className="relative z-10">
                  <div className="flex mb-12">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#A68B7C" className="text-soft-brown mr-2" />
                    ))}
                  </div>

                  <p className="text-3xl md:text-4xl lg:text-5xl font-serif text-deep-brown leading-[1.2] italic mb-16">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-soft-brown/10 pt-12">
                    <div className="flex flex-col">
                      <h4 className="font-bold text-deep-brown uppercase tracking-[0.3em] text-[10px] mb-2">{review.name}</h4>
                      <p className="text-[10px] text-soft-brown uppercase tracking-widest opacity-60">{review.date}</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-pastel-pink/20 flex items-center justify-center">
                      <MessageSquare size={16} className="text-soft-brown" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Secondary Reviews Grid */}
          <div className="lg:col-span-5 space-y-12">
            {reviews.filter(r => !r.featured).map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group p-10 bg-white/50 backdrop-blur-sm border-l-2 border-soft-brown/20 hover:border-soft-brown transition-all duration-500"
              >
                <div className="flex mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={10} fill="#A68B7C" className="text-soft-brown mr-1" />
                  ))}
                </div>

                <p className="text-lg font-serif text-deep-brown/80 italic mb-8 leading-relaxed">
                  "{review.text}"
                </p>
                
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-deep-brown uppercase tracking-widest text-[9px]">{review.name}</h4>
                  <p className="text-[9px] text-soft-brown uppercase tracking-widest opacity-40">{review.date}</p>
                </div>
              </motion.div>
            ))}
            
            {/* CTA for Reviews */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="pt-8"
            >
              <a href="#contact" className="inline-flex items-center gap-4 text-soft-brown font-bold uppercase tracking-[0.3em] text-[10px] hover:text-deep-brown transition-colors group">
                Share your experience
                <div className="w-8 h-[1px] bg-soft-brown group-hover:w-12 transition-all"></div>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
