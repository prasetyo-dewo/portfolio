import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface MessagePopupProps {
  isOpen: boolean;
  type: 'success' | 'error';
  onClose: () => void;
  onRetry?: () => void;
}

export default function MessagePopup({
  isOpen,
  type,
  onClose,
  onRetry,
}: MessagePopupProps) {
  const isSuccess = type === 'success';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className='fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4'
            onClick={onClose}
          >
            {/* Popup Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className='relative bg-white rounded-2xl overflow-hidden shadow-2xl max-w-md w-full'
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Section */}
              <div
                className={`px-8 py-6 ${isSuccess ? 'bg-secondary-100' : 'bg-neutral-200'} relative`}
              >
                <div className='flex items-center justify-center'>
                  {/* Envelope Illustration */}
                  <div className='relative'>
                    <svg
                      width='200'
                      height='150'
                      viewBox='0 0 262 200'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                      className='drop-shadow-lg'
                    >
                      {/* Envelope Body */}
                      <rect
                        x='20'
                        y='50'
                        width='220'
                        height='130'
                        rx='12'
                        fill={isSuccess ? '#B76080' : '#E9EAEB'}
                      />

                      {/* Envelope Flap */}
                      <path
                        d='M240 50L130 120L20 50'
                        stroke={isSuccess ? '#B76080' : '#E9EAEB'}
                        strokeWidth='2'
                        fill='none'
                      />

                      {/* Paper/Letter */}
                      <rect
                        x='40'
                        y='70'
                        width='180'
                        height='100'
                        rx='8'
                        fill='white'
                      />

                      {/* Paper Lines */}
                      <line
                        x1='60'
                        y1='90'
                        x2='200'
                        y2='90'
                        stroke='#E5E7EB'
                        strokeWidth='2'
                      />
                      <line
                        x1='60'
                        y1='110'
                        x2='180'
                        y2='110'
                        stroke='#E5E7EB'
                        strokeWidth='2'
                      />
                      <line
                        x1='60'
                        y1='130'
                        x2='190'
                        y2='130'
                        stroke='#E5E7EB'
                        strokeWidth='2'
                      />
                      <line
                        x1='60'
                        y1='150'
                        x2='160'
                        y2='150'
                        stroke='#E5E7EB'
                        strokeWidth='2'
                      />

                      {/* Status Icon */}
                      <circle
                        cx='200'
                        cy='40'
                        r='20'
                        fill={isSuccess ? '#10B981' : '#EF4444'}
                      />

                      {isSuccess ? (
                        <path
                          d='M192 40L198 46L208 34'
                          stroke='white'
                          strokeWidth='3'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      ) : (
                        <>
                          <path
                            d='M192 32L208 48M208 32L192 48'
                            stroke='white'
                            strokeWidth='3'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </>
                      )}

                      {/* Decorative Elements */}
                      {isSuccess && (
                        <>
                          <circle
                            cx='50'
                            cy='30'
                            r='8'
                            fill='#F3B64C'
                            opacity='0.6'
                          />
                          <circle
                            cx='210'
                            cy='190'
                            r='6'
                            fill='#DA627D'
                            opacity='0.4'
                          />
                          <rect
                            x='30'
                            y='15'
                            width='12'
                            height='12'
                            rx='2'
                            fill='#B76080'
                            opacity='0.3'
                          />
                        </>
                      )}
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className='px-8 py-6 text-center space-y-4'>
                <h3 className='text-xl font-bold text-neutral-950'>
                  {isSuccess ? 'Got Your Message!' : 'Message Failed to Send'}
                </h3>

                <p className='text-neutral-600 leading-relaxed'>
                  {isSuccess
                    ? "Really appreciate you reaching out. I'll be in touch soon."
                    : 'Sorry about that. Please check your connection and try again.'}
                </p>

                {/* Action Button */}
                <div className='pt-4'>
                  {isSuccess ? (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onClose}
                      className='w-full bg-primary-300 text-white font-semibold py-3 px-6 rounded-full hover:bg-primary-400 transition-colors duration-300'
                    >
                      Back to Home
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        onClose();
                        onRetry?.();
                      }}
                      className='w-full bg-primary-300 text-white font-semibold py-3 px-6 rounded-full hover:bg-primary-400 transition-colors duration-300'
                    >
                      Try Again
                    </motion.button>
                  )}
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className='absolute top-4 right-4 w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all duration-200'
              >
                <X size={16} className='text-white' />
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
