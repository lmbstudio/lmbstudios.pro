import React, { useEffect, useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Palette, Rocket, CheckCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const heroAnimation = useScrollAnimation(0.1);
  const workflowAnimation = useScrollAnimation(0.3);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section ref={heroAnimation.ref} className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl transition-all duration-1000 ${
          heroAnimation.isVisible ? 'animate-pulse scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}></div>
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl transition-all duration-1000 delay-500 ${
          heroAnimation.isVisible ? 'animate-pulse scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left side - 3D Element */}
          <div className="relative">
            <div className={`transform transition-all duration-1200 ease-out ${
              isLoaded ? 'translate-x-0 opacity-100 scale-100' : '-translate-x-20 opacity-0 scale-90'
            }`}>
              <div className="relative w-80 h-80 mx-auto">
                {/* Main 3D shape */}
                <div className={`absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-[40px] transform rotate-12 shadow-2xl animate-float transition-all duration-1000 ${
                  heroAnimation.isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                }`}>
                  <div className={`absolute inset-4 bg-gradient-to-br from-green-500 to-green-700 rounded-[30px] transform -rotate-6 transition-all duration-1000 delay-300 ${
                    heroAnimation.isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                  }`}></div>
                </div>
                
                {/* Center circle with arrow */}
                <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center shadow-xl transition-all duration-1000 delay-500 ${
                  heroAnimation.isVisible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                }`}>
                  <div className={`w-8 h-8 border-2 border-white transform rotate-45 border-t-0 border-l-0 transition-all duration-1000 delay-700 ${
                    heroAnimation.isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                  }`}></div>
                </div>

                {/* Floating elements */}
                <div className={`absolute -top-8 -right-8 w-16 h-16 bg-blue-500/20 rounded-xl transform rotate-45 transition-all duration-1000 delay-800 ${
                  heroAnimation.isVisible ? 'animate-bounce scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}></div>
                <div className={`absolute -bottom-6 -left-6 w-12 h-12 bg-purple-500/20 rounded-full transition-all duration-1000 delay-1000 ${
                  heroAnimation.isVisible ? 'animate-pulse scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}></div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className={`transform transition-all duration-1200 ease-out delay-300 ${
            isLoaded ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-20 opacity-0 scale-95'
          }`}>
            <div className={`text-sm text-green-400 font-medium mb-4 tracking-wider uppercase transition-all duration-1000 delay-600 ${
              heroAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              Professional Web Solutions, Startup Growth
            </div>
            
            <h1 className={`text-6xl md:text-7xl font-bold text-white leading-tight mb-8 transition-all duration-1000 delay-800 ${
              heroAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              Elevate
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                your digital
              </span>
              <br />
              presence
            </h1>

            <div className={`grid md:grid-cols-2 gap-8 mb-12 transition-all duration-1000 delay-1000 ${
              heroAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  We support startups and businesses in their growth stages with custom websites and reliable hosting solutions.
                </p>
              </div>
              <div>
                <p className="text-gray-400 leading-relaxed">
                  100% custom web design studio: branding, strategy, website development, and premium hosting services.
                </p>
              </div>
            </div>

            <div className={`flex flex-wrap gap-4 transition-all duration-1000 delay-1200 ${
              heroAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <Link to="/shop" className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-green-500/50 shadow-lg shadow-green-500/25 animate-pulse inline-block">
                Start Your Project
              </Link>
              <Link to="/portfolio" className="border border-gray-600 hover:border-green-400 text-gray-300 hover:text-green-400 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/30 inline-block">
                View Portfolio
              </Link>
            </div>
          </div>

        </div>

        {/* Workflow Section */}
        <div ref={workflowAnimation.ref} className="mt-32">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            workflowAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Workflow</span> in 4 Simple Steps
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From concept to launch, we make the process seamless and transparent
            </p>
          </div>

          <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-1000 delay-300 ${
            workflowAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            {/* Step 1 */}
            <div className={`group relative bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-green-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 ${
              workflowAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`} style={{ transitionDelay: '400ms' }}>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  1
                </div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Consultation</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  We discuss your vision, requirements, and goals to understand your project needs
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className={`group relative bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10 ${
              workflowAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`} style={{ transitionDelay: '600ms' }}>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  2
                </div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Palette className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Design & Planning</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Our team creates stunning designs and detailed project plans tailored to your brand
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className={`group relative bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10 ${
              workflowAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`} style={{ transitionDelay: '800ms' }}>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  3
                </div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Rocket className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Development</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  We build your website with cutting-edge technology and ensure optimal performance
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className={`group relative bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-green-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 ${
              workflowAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`} style={{ transitionDelay: '1000ms' }}>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  4
                </div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Launch & Support</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  We launch your website and provide ongoing support to ensure continued success
                </p>
              </div>
            </div>
          </div>

          {/* Connecting Lines */}
          <div className="hidden lg:block relative mt-16">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-green-500/30 via-blue-500/30 to-purple-500/30 transform -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-green-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute top-1/2 left-3/4 w-2 h-2 bg-purple-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;