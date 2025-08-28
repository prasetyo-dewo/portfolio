import { useState, useEffect } from 'react';
import { Menu, X, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navigationItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#services' },
    { label: 'Skill', href: '#skills' },
    { label: 'Projects', href: '#portfolio' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <section
      id='hero'
      className='relative min-h-screen bg-[#A53860] overflow-hidden'
    >
      {/* Background Image with Overlay */}
      <div className='absolute inset-0'>
        <img
          src='https://api.builder.io/api/v1/image/assets/TEMP/c8ddbd49cdd9e9b12d1a65c157a85d74e4b83424?width=4276'
          alt='Background'
          className='w-full h-full object-cover mix-blend-luminosity'
        />
        <div className='absolute inset-0 bg-[#A53860] opacity-94'></div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className='absolute left-[291px] top-[395px] w-[200px] h-[241px] hidden lg:block'
      >
        <svg
          width='200'
          height='241'
          viewBox='0 0 200 241'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M95.9958 166V119.494L13 82.9958H59.506L95.9958 0V46.506L179 82.9958H132.494L95.9958 166Z'
            fill='#DA627D'
          />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
        animate={{ opacity: 1, scale: 1, rotate: 59.143 }}
        transition={{ duration: 1, delay: 0.7 }}
        className='absolute right-[240px] top-[725px] w-[200px] h-[241px] hidden lg:block'
      >
        <svg
          width='310'
          height='296'
          viewBox='0 0 310 296'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M113.62 167.549L153.543 143.696L142.307 53.7287L166.159 93.6518L256.123 82.4086L216.2 106.261L227.447 196.232L203.595 156.309L113.62 167.549Z'
            fill='#DA627D'
          />
        </svg>
      </motion.div>

      {/* Desktop Navigation */}
      {!isMobile && (
        <nav className='absolute top-8 left-1/2 transform -translate-x-1/2 z-50'>
          <div className='bg-black bg-opacity-20 backdrop-blur-xl rounded-full px-6 py-3 flex items-center space-x-6'>
            {navigationItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href.substring(1))}
                className='text-white text-base font-medium hover:text-secondary-100 transition-colors duration-300 px-2 py-1'
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}

      {/* Mobile Navigation */}
      {isMobile && (
        <>
          <nav className='relative z-50 flex justify-between items-center p-4'>
            <div className='bg-black bg-opacity-20 backdrop-blur-lg rounded-full px-6 py-3 flex justify-between items-center w-full'>
              <h1 className='text-white text-xl font-bold'>Edwin</h1>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className='text-white'
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className='absolute inset-0 z-40 bg-black bg-opacity-20 backdrop-blur-lg p-4'
              >
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className='bg-black bg-opacity-20 backdrop-blur-lg rounded-2xl p-4 mt-20'
                >
                  <div className='flex justify-between items-center mb-6'>
                    <h2 className='text-white text-xl font-bold'>Edwin</h2>
                    <button onClick={() => setIsMenuOpen(false)}>
                      <X className='text-white' size={24} />
                    </button>
                  </div>
                  <nav className='space-y-4'>
                    {navigationItems.map((item, index) => (
                      <motion.button
                        key={item.label}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                        onClick={() => scrollToSection(item.href.substring(1))}
                        className='block text-white text-base py-2 hover:text-secondary-100 transition-colors w-full text-left'
                      >
                        {item.label}
                      </motion.button>
                    ))}
                  </nav>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Main Content Container */}
      <div className='container mx-auto px-4 lg:px-8 h-full flex items-center relative z-30'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center min-h-screen py-20'>
          {/* Left Content - Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='lg:col-span-4 space-y-6 order-2 lg:order-1'
          >
            <div className='flex items-start space-x-2'>
              <div className='bg-opacity-10 rounded-full p-3 border border-[#B76080]'>
                <Mic className='text-white' size={24} />
              </div>
            </div>

            <div className='space-y-4'>
              <h2 className='text-white text-xl lg:text-2xl font-bold'>
                Hi, I'm Joko Wahyu Prasetyo Dewo
              </h2>
              <p className='text-white text-lg leading-relaxed'>
                a frontend developer passionate about creating seamless digital
                experiences that are fast, responsive, and user-friendly.
              </p>
            </div>
          </motion.div>

          {/* Center Content - Profile and Title */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className='lg:col-span-5 relative order-1 lg:order-2'
          >
            {/* Available Badge */}
            <div className='absolute -top-8 left-1/2 transform -translate-x-1/2 z-40'>
              <div className='bg-primary-400 border border-primary-300 rounded-full px-4 py-2 flex items-center space-x-2'>
                <div className='w-3 h-3 bg-pink-400 rounded-full'></div>
                <span className='text-white text-sm font-semibold'>
                  Available for Hire
                </span>
              </div>
            </div>

            {/* Junior Text */}
            <div className='absolute top-8 -left-4 transform -rotate-12 z-30 hidden lg:block'>
              <span className='text-white text-6xl lg:text-8xl font-script'>
                Junior
              </span>
            </div>

            {/* Tech Icons Stack */}
            <div className='absolute -left-8 lg:-left-16 top-1/2 transform -translate-y-1/2 space-y-4 hidden lg:flex flex-col'>
              <div className='w-16 h-16 rounded-full border border-primary-300 flex items-center justify-center bg-black bg-opacity-20'>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/eb2262b03abb844bf77a8458d4520400613e1f21?width=102'
                  alt='JavaScript'
                  className='w-8 h-8'
                />
              </div>
              <div className='w-16 h-16 rounded-full border border-primary-300 flex items-center justify-center bg-black bg-opacity-20'>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/48b7c8cde972299e1ea383d1f007bf034fc92618?width=69'
                  alt='CSS'
                  className='w-8 h-8'
                />
              </div>
              <div className='w-16 h-16 rounded-full border border-primary-300 flex items-center justify-center bg-black bg-opacity-20'>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/424d13187c1af46031d52135afed5c736762acb2?width=81'
                  alt='HTML'
                  className='w-8 h-8'
                />
              </div>
              <div className='w-16 h-16 rounded-full border border-primary-300 flex items-center justify-center bg-black bg-opacity-20'>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/ce98d9940572bdf68001241d11015808c97a64bc?width=88'
                  alt='React'
                  className='w-8 h-8'
                />
              </div>
            </div>

            {/* Profile Image */}
            <div className='relative max-w-md mx-auto'>
              <img
                src='https://api.builder.io/api/v1/image/assets/TEMP/99fde9b6a0a683508276b71523e1ece70652570a?width=1220'
                alt='Edwin Anderson'
                className='w-full h-auto object-cover'
              />
            </div>

            {/* Title Text Overlay */}
            <div className='absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center w-full'>
              <div className='space-y-0'>
                <h3 className='text-secondary-100 text-5xl md:text-7xl lg:text-[188px] font-display leading-[0.8] tracking-tight'>
                  FRONTEND
                </h3>
                <h3
                  className='text-transparent text-4xl md:text-6xl lg:text-[169px] font-display leading-[0.8] tracking-tight'
                  style={{ WebkitTextStroke: '1px #F3B64C' }}
                >
                  DEVELOPER
                </h3>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Stats and CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className='lg:col-span-3 space-y-6 order-3'
          >
            {/* Stats */}
            <div className='space-y-5'>
              <div className='space-y-1'>
                <div className='text-white text-3xl lg:text-5xl font-bold'>
                  2+
                </div>
                <div className='text-white text-sm font-semibold'>
                  Years Experience
                </div>
                <div className='w-full h-px bg-primary-300'></div>
              </div>

              <div className='space-y-1'>
                <div className='text-white text-3xl lg:text-5xl font-bold'>
                  99%
                </div>
                <div className='text-white text-sm font-semibold'>
                  Client Satisfaction
                </div>
                <div className='w-full h-px bg-primary-300'></div>
              </div>

              <div className='space-y-1'>
                <div className='text-white text-3xl lg:text-5xl font-bold'>
                  3
                </div>
                <div className='text-white text-sm font-semibold'>
                  Project Delivered
                </div>
                <div className='w-full h-px bg-primary-300'></div>
              </div>

              <div className='space-y-1'>
                <div className='text-white text-3xl lg:text-5xl font-bold'>
                  50
                </div>
                <div className='text-white text-sm font-semibold'>
                  Clients Worldwide
                </div>
              </div>

              {/* Contact Button */}
              <button
                onClick={() => scrollToSection('contact')}
                className='w-full bg-secondary-100 rounded-full py-4 px-6 flex items-center justify-between hover:bg-secondary-100/90 transition-colors duration-300'
              >
                <span className='text-neutral-950 text-base font-semibold flex-1 text-left pl-2'>
                  Contact Me
                </span>
                <div className='bg-neutral-950 rounded-full p-2'>
                  <svg
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M4.16602 9.99984H15.8327M15.8327 9.99984L9.99935 4.1665M15.8327 9.99984L9.99935 15.8332'
                      stroke='#FDFDFD'
                      strokeWidth='1.66667'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className='absolute bottom-8 left-1/2 transform -translate-x-1/2'
      >
        <button
          onClick={() => scrollToSection('services')}
          className='flex items-center space-x-2 text-white hover:text-secondary-100 transition-colors duration-300'
        >
          <span className='text-base font-semibold'>Scroll Down</span>
          <svg
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M6 9C6 7.4087 6.63214 5.88258 7.75736 4.75736C8.88258 3.63214 10.4087 3 12 3C13.5913 3 15.1174 3.63214 16.2426 4.75736C17.3679 5.88258 18 7.4087 18 9V15C18 16.5913 17.3679 18.1174 16.2426 19.2426C15.1174 20.3679 13.5913 21 12 21C10.4087 21 8.88258 20.3679 7.75736 19.2426C6.63214 18.1174 6 16.5913 6 15V9Z'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinejoin='round'
            />
            <path
              d='M12 7V11'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </button>
      </motion.div>
    </section>
  );
}
