import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Tan',
    role: 'Product Manager at Finovate',
    avatar: '@/../public/images/tesmoni-1.jpg',
    rating: 5,
    quote:
      "Working with Joko Wahyu Prasetyo Dewo was a smooth experience from start to finish. He translated our design into clean, responsive code and even suggested improvements we hadn't thought of. Highly recommended!",
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Startup Founder at TechFlow',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
    rating: 5,
    quote:
      "Joko's attention to detail and technical expertise exceeded our expectations. He delivered a pixel-perfect implementation that performed flawlessly across all devices. Truly professional work!",
  },
  {
    id: 3,
    name: 'Lisa Rodriguez',
    role: 'Design Lead at CreativeStudio',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop&crop=face',
    rating: 5,
    quote:
      'The collaboration with Joko was seamless. He understood our design vision perfectly and brought it to life with clean, maintainable code. His communication throughout the project was excellent.',
  },
  {
    id: 4,
    name: 'David Park',
    role: 'CTO at InnovateLabs',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face',
    rating: 5,
    quote:
      "Joko's technical skills and problem-solving abilities are impressive. He not only delivered what we asked for but also optimized our performance and suggested best practices that improved our overall codebase.",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className='bg-white py-16 lg:py-20 px-4'>
      <div className='container mx-auto max-w-4xl relative'>
        {/* Decorative Background Elements */}
        <div className='absolute inset-0 flex items-center justify-center pointer-events-none '>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className='relative'
          >
            <div className='w-[300px] lg:w-[400px] h-14 bg-primary-300/20 rounded-2xl'></div>
          </motion.div>
        </div>

        <div className='relative z-10 space-y-12'>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='text-center space-y-3'
          >
            <h2 className='text-neutral-950 text-3xl lg:text-4xl font-bold leading-tight'>
              What They Say About Working With Me
            </h2>
            <p className='text-neutral-950 text-base lg:text-lg max-w-2xl mx-auto'>
              Real words from clients, teammates, and mentors I've collaborated
              with on various projects.
            </p>
          </motion.div>

          {/* Testimonial Card */}
          <div className='relative'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className='bg-primary-300 rounded-3xl p-8 lg:p-12 space-y-8 shadow-xl bg-[#B76080]'
              >
                {/* Content */}
                <div className='space-y-6 text-center'>
                  {/* Stars */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className='flex justify-center gap-1 '
                  >
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, rotate: -30 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
                      >
                        <Star
                          className='text-secondary-100 fill-secondary-100'
                          size={24}
                        />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Quote */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className='text-neutral-25 text-lg lg:text-xl font-semibold leading-relaxed max-w-3xl mx-auto'
                  >
                    "{currentTestimonial.quote}"
                  </motion.p>
                </div>

                {/* Author */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className='text-center space-y-3'
                >
                  <div className='w-16 h-16 lg:w-20 lg:h-20 bg-gray-300 rounded-full mx-auto overflow-hidden shadow-lg'>
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      className='w-full h-full object-cover'
                    />
                  </div>
                  <div>
                    <h4 className='text-neutral-25 text-lg lg:text-xl font-semibold'>
                      {currentTestimonial.name}
                    </h4>
                    <p className='text-neutral-25 text-base lg:text-lg'>
                      {currentTestimonial.role}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className='flex items-center justify-center gap-4'
          >
            <motion.button
              onClick={prevTestimonial}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='p-3 border border-neutral-300 rounded-full hover:bg-neutral-100 hover:border-neutral-400 transition-all duration-300'
            >
              <ChevronLeft className='text-neutral-600' size={24} />
            </motion.button>

            <motion.button
              onClick={nextTestimonial}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='p-3 border border-neutral-300 rounded-full hover:bg-neutral-950 hover:border-neutral-950 group transition-all duration-300'
            >
              <ChevronRight
                className='text-neutral-950 group-hover:text-white'
                size={24}
              />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
