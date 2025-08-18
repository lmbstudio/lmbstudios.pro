import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, Rocket, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';

const CTA: React.FC = () => {
  const ctaAnimation = useScrollAnimation(0.2);

  return (
    <section className="py-24 bg-gradient-to-r from-green-600 via-green-500 to-blue-500 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl transition-all duration-1000 ${
          ctaAnimation.isVisible ? 'animate-pulse scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}></div>
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl transition-all duration-1000 delay-500 ${
          ctaAnimation.isVisible ? 'animate-pulse scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}></div>
      </div>

      <div ref={ctaAnimation.ref} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className={`transform transition-all duration-1000 ${
          ctaAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-16 opacity-0 scale-95'
        }`}>
          <div className={`flex justify-center mb-6 transition-all duration-1000 delay-200 ${
            ctaAnimation.isVisible ? 'scale-100 rotate-0' : 'scale-75 rotate-12'
          }`}>
            <div className={`bg-white/20 p-3 rounded-full transition-all duration-500 ${
              ctaAnimation.isVisible ? 'scale-100' : 'scale-0'
            }`} style={{ transitionDelay: '300ms' }}>
              <Rocket className="w-12 h-12 text-white" />
            </div>
          </div>

          <h2 className={`text-5xl md:text-6xl font-bold text-white mb-6 transition-all duration-1000 delay-400 ${
            ctaAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            Ready to Transform Your
            <br />
            <span className="text-yellow-300">Digital Vision?</span>
          </h2>
          
          <p className={`text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-600 ${
            ctaAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Join hundreds of successful startups and businesses who trust LMB Studio for their web presence. 
            Let's bring your vision to life with cutting-edge design and reliable hosting.
          </p>

          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-1000 delay-800 ${
            ctaAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <Link to="/contact" className={`bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-white/30 shadow-lg shadow-white/20 flex items-center justify-center ${
              ctaAnimation.isVisible ? 'scale-100' : 'scale-90'
            }`} style={{ transitionDelay: '900ms' }}>
              <span className="mr-2">Contact Us</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <button 
              onClick={() => {
                const message = "Hi! I'd like to schedule a call to discuss my project.";
                const whatsappUrl = `https://wa.me/919373594795?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className={`border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-full font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-white/30 ${
                ctaAnimation.isVisible ? 'scale-100' : 'scale-90'
              }`} style={{ transitionDelay: '1000ms' }}
            >
              Schedule a Call
            </button>
          </div>

          <div className={`flex flex-wrap justify-center gap-8 text-white/80 transition-all duration-1000 delay-1000 ${
            ctaAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <div className={`flex items-center transition-all duration-500 ${
              ctaAnimation.isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
            }`} style={{ transitionDelay: '1100ms' }}>
              <Star className="w-5 h-5 text-yellow-300 mr-2" />
              <span>Free Consultation</span>
            </div>
            <div className={`flex items-center transition-all duration-500 ${
              ctaAnimation.isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
            }`} style={{ transitionDelay: '1200ms' }}>
              <Star className="w-5 h-5 text-yellow-300 mr-2" />
              <span>30-Day Money Back</span>
            </div>
            <div className={`flex items-center transition-all duration-500 ${
              ctaAnimation.isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
            }`} style={{ transitionDelay: '1300ms' }}>
              <Star className="w-5 h-5 text-yellow-300 mr-2" />
              <span>Unlimited Revisions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;