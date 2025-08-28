'use client';
import Image from 'next/image';

import Hero from './home/partial/Hero';
import Services from './home/partial/Services';
import Contact from './home/partial/Contact';
import Portfolio from './home/partial/Portfolio';
import Skills from './home/partial/Skills';
import Experience from './home/partial/Experience';
import Testimonials from './home/partial/Testimonials';
import Standout from './home/partial/Standout';
import FAQ from './home/partial/FAQ';
import Footer from './home/partial/Footer';

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <Skills />
      <Standout />
      <Portfolio />
      <Experience />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
