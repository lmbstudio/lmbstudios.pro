import React from 'react';
import Hero from '../components/Hero';
import CTA from '../components/CTA';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import FAQ from '../components/FAQ';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <Stats />
      <Testimonials />
      <FAQ />
      <CTA />
      <Newsletter />
    </div>
  );
};

export default Home; 