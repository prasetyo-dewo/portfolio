import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// import { submitContactForm, isSupabaseConfigured } from '../lib/supabase';
import MessagePopup from './Message-Popup';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // try {
    //   const result = await submitContactForm(formData);

    //   if (result.success) {
    //     setSubmitStatus('success');
    //     setFormData({ name: '', email: '', message: '' });
    //     setShowPopup(true);
    //   } else {
    //     setSubmitStatus('error');
    //     setShowPopup(true);
    //   }
    // } catch (error) {
    //   console.error('Error submitting form:', error);
    //   setSubmitStatus('error');
    //   setShowPopup(true);
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setSubmitStatus('idle');
  };

  const handleRetry = () => {
    setSubmitStatus('idle');
  };

  return (
    <section id='contact' className='py-16 lg:py-20 px-4 bg-white'>
      <div className='container mx-auto max-w-7xl'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start'>
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='space-y-8'
          >
            {/* Header */}
            <div className='space-y-3'>
              <h2 className='text-neutral-950 text-3xl lg:text-4xl font-bold leading-tight'>
                Let's Work Together
              </h2>
              <p className='text-neutral-950 text-base lg:text-lg leading-relaxed'>
                Have a project in mind or just want to say hi? Drop me a message
                — I'd love to hear from you.
              </p>
            </div>

            {/* Portfolio Preview Images */}
            <div className='flex gap-4 lg:gap-5'>
              {[
                'https://api.builder.io/api/v1/image/assets/TEMP/fee57fcc8bbfa817c220acd1b6312052f0f52beb?width=284',
                'https://api.builder.io/api/v1/image/assets/TEMP/4ca834f418229c17d5df99b20a642e54aacbee98?width=284',
                'https://api.builder.io/api/v1/image/assets/TEMP/cab0db233367fc548630745b9943a4556515ffd8?width=284',
              ].map((src, index) => (
                <motion.img
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  src={src}
                  alt={`Portfolio preview ${index + 1}`}
                  className='w-20 h-20 lg:w-28 lg:h-28 object-cover rounded-lg shadow-md cursor-pointer'
                />
              ))}
            </div>

            {/* Contact Info */}
            <div className='space-y-4 pt-4'>
              <div className='flex items-center space-x-3'>
                <div className='w-10 h-10 bg-primary-300/10 rounded-full flex items-center justify-center'>
                  <svg
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M14.667 11.28V13.28C14.6675 13.4657 14.6294 13.6494 14.5549 13.8195C14.4804 13.9896 14.3711 14.1422 14.2338 14.2679C14.0966 14.3937 13.9343 14.4898 13.7575 14.5507C13.5808 14.6116 13.3934 14.6359 13.207 14.622C11.1564 14.3906 9.18998 13.6894 7.48699 12.582C5.9315 11.5904 4.63513 10.2941 3.64366 8.73799C2.52732 7.01947 1.82609 5.0363 1.60699 2.96799C1.59313 2.78231 1.61722 2.59565 1.67763 2.41948C1.73804 2.24331 1.83307 2.08142 1.95778 1.94403C2.08248 1.80665 2.23402 1.69687 2.40295 1.62182C2.57189 1.54677 2.75465 1.50799 2.93999 1.50799H4.93999C5.32541 1.50399 5.6988 1.63897 5.98822 1.88461C6.27765 2.13025 6.46085 2.46948 6.50699 2.83799C6.59335 3.57558 6.76762 4.30005 7.02699 4.99399C7.13621 5.26098 7.1675 5.55512 7.11695 5.83928C7.0664 6.12345 6.93614 6.38681 6.74032 6.59399L5.90699 7.42732C6.82734 8.95771 8.1757 10.3061 9.70699 11.2267L10.5403 10.3933C10.7475 10.1975 11.0109 10.0672 11.295 10.0167C11.5792 9.96613 11.8733 9.99742 12.1403 10.1067C12.8343 10.366 13.5587 10.5403 14.2963 10.6267C14.6703 10.6734 15.0137 10.8606 15.2594 11.1559C15.5051 11.4513 15.6374 11.8313 15.627 12.22L14.667 11.28Z'
                      stroke='#B76080'
                      strokeWidth='1.33'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </div>
                <span className='text-neutral-700'>
                  Ready to discuss your project
                </span>
              </div>
              <div className='flex items-center space-x-3'>
                <div className='w-10 h-10 bg-primary-300/10 rounded-full flex items-center justify-center'>
                  <svg
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M2.66699 2.66699H13.3337C14.0337 2.66699 14.667 3.30033 14.667 4.00033V12.0003C14.667 12.7003 14.0337 13.3337 13.3337 13.3337H2.66699C1.96699 13.3337 1.33366 12.7003 1.33366 12.0003V4.00033C1.33366 3.30033 1.96699 2.66699 2.66699 2.66699Z'
                      stroke='#B76080'
                      strokeWidth='1.33'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M14.667 4L8.00033 8.66667L1.33366 4'
                      stroke='#B76080'
                      strokeWidth='1.33'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </div>
                <span className='text-neutral-700'>
                  Fast response within 24 hours
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='relative'
          >
            {/* 3D Illustration */}
            <div className='absolute -top-8 -right-4 lg:-right-8 z-10'>
              <motion.img
                initial={{ opacity: 0, y: -20, rotate: -5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                src='https://api.builder.io/api/v1/image/assets/TEMP/88a8e5ed02deb26ad44cd59d7c63ce2557b3cc86?width=384'
                alt='3D Illustration'
                className='w-32 h-28 lg:w-48 lg:h-auto object-contain'
              />
            </div>

            {/* Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className='bg-white rounded-3xl shadow-xl p-6 lg:p-8 relative z-20'
            >
              <form onSubmit={handleSubmit} className='space-y-6'>
                {/* Name Field */}
                <div className='space-y-2'>
                  <label className='text-neutral-950 text-sm font-bold block'>
                    Name
                  </label>
                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder='Enter your name'
                    className='w-full h-12 px-4 border border-neutral-300 rounded-xl text-base text-neutral-700 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent transition-all duration-300'
                    required
                  />
                </div>

                {/* Email Field */}
                <div className='space-y-2'>
                  <label className='text-neutral-950 text-sm font-bold block'>
                    Email
                  </label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder='Enter your email'
                    className='w-full h-12 px-4 border border-neutral-300 rounded-xl text-base text-neutral-700 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent transition-all duration-300'
                    required
                  />
                </div>

                {/* Message Field */}
                <div className='space-y-2'>
                  <label className='text-neutral-950 text-sm font-bold block'>
                    Message
                  </label>
                  <textarea
                    name='message'
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder='Enter your message'
                    rows={5}
                    className='w-full px-4 py-3 border border-neutral-300 rounded-xl text-base text-neutral-700 placeholder-neutral-500 resize-none focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent transition-all duration-300'
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <motion.button
                  type='submit'
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className='w-full h-12 bg-primary-300 rounded-full text-white text-base font-bold hover:bg-primary-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2'
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className='animate-spin -ml-1 mr-2 h-4 w-4 text-black'
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 24 24'
                      >
                        <circle
                          className='opacity-25'
                          cx='12'
                          cy='12'
                          r='10'
                          stroke='currentColor'
                          strokeWidth='4'
                        ></circle>
                        <path
                          className='opacity-75'
                          fill='currentColor'
                          d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                        ></path>
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Let's Talk</span>
                  )}
                </motion.button>

                {/* Message Popup */}
                <MessagePopup
                  isOpen={showPopup}
                  type={submitStatus === 'success' ? 'success' : 'error'}
                  onClose={handleClosePopup}
                  onRetry={handleRetry}
                />

                {/* Demo Mode Notice */}
                {/* {!isSupabaseConfigured && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className='bg-amber-50 border border-amber-200 rounded-lg p-4 text-center'
                  >
                    <p className='text-amber-700 text-sm'>
                      🔧 <strong>Demo Mode:</strong> Form submissions are logged
                      to console. To enable real submissions, configure Supabase
                      in your .env file.
                    </p>
                  </motion.div>
                )} */}
              </form>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
