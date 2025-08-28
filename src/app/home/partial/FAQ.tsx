import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { faqData } from '@/components/constants/faq-data';

export default function FAQ() {
  return (
    <section className='bg-[#F5F5F5] py-20'>
      <div className='container mx-auto px-6 text-center'>
        <h2 className='text-3xl md:text-[40px] font-bold mb-4'>
          Let’s Clear Things Up
        </h2>
        <p className='text-gray-700 max-w-2xl mx-auto mb-12'>
          I’ve answered a few questions that usually come up when working with a
          frontend developer like me.
        </p>
      </div>

      <div className='container mx-auto px-6'>
        <Accordion type='single' collapsible className='w-full'>
          {faqData.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className='border-b border-gray-300 py-4'
            >
              <AccordionTrigger className='flex items-center justify-between w-full text-left hover:no-underline'>
                {/* Left number + question */}
                <div className='flex items-center gap-6'>
                  <span className='text-lg font-semibold text-gray-800 w-8'>
                    {faq.id}
                  </span>
                  <span className='text-lg font-semibold text-gray-900'>
                    {faq.question}
                  </span>
                </div>
              </AccordionTrigger>

              {/* Answer */}
              <AccordionContent className='pl-14 pr-10 text-gray-700 mt-2 text-base leading-relaxed'>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
