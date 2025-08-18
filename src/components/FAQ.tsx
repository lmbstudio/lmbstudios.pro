import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, Minus, HelpCircle, Phone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const FAQ: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const faqAnimation = useScrollAnimation(0.2);

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "What services does LMB Studio offer?",
      answer: "We offer comprehensive web development services including custom website design, e-commerce solutions, web hosting, UI/UX design, performance optimization, and ongoing maintenance and support.",
      category: "Services"
    },
    {
      id: 2,
      question: "How long does it take to complete a project?",
      answer: "Project timelines vary based on complexity. A simple portfolio website takes 1-2 weeks, while complex e-commerce sites can take 4-8 weeks. We'll provide a detailed timeline during our initial consultation.",
      category: "Timeline"
    },
    {
      id: 3,
      question: "Do you provide hosting services?",
      answer: "Yes! We offer reliable web hosting with 99.9% uptime guarantee, daily backups, SSL certificates, and 24/7 support. Our hosting plans start at just ₹149/month.",
      category: "Hosting"
    },
    {
      id: 4,
      question: "What payment methods do you accept?",
      answer: "We accept UPI payments (9373594795@yesfam), bank transfers, and digital wallets. We require a 50% upfront payment to begin work, with the remaining 50% upon project completion.",
      category: "Payment"
    },
    {
      id: 5,
      question: "Do you provide post-launch support?",
      answer: "Absolutely! We offer 3 months of free support after launch, including bug fixes, minor updates, and performance monitoring. Extended support plans are available for ongoing maintenance.",
      category: "Support"
    },
    {
      id: 6,
      question: "Can you work with existing websites?",
      answer: "Yes, we can redesign, optimize, or add new features to existing websites. We'll analyze your current site and provide recommendations for improvements.",
      category: "Services"
    },
    {
      id: 7,
      question: "What technologies do you use?",
      answer: "We use modern technologies including React, Next.js, Node.js, TypeScript, Tailwind CSS, and various databases. We choose the best tech stack for each project's specific needs.",
      category: "Technology"
    },
    {
      id: 8,
      question: "Do you provide SEO optimization?",
      answer: "Yes, all our websites include basic SEO optimization. We also offer comprehensive SEO services including keyword research, content optimization, and ongoing SEO management.",
      category: "SEO"
    },
    {
      id: 9,
      question: "What if I'm not satisfied with the result?",
      answer: "We offer unlimited revisions during the development phase and a 30-day money-back guarantee if you're not completely satisfied with the final result.",
      category: "Guarantee"
    },
    {
      id: 10,
      question: "How do I get started with my project?",
      answer: "Simply contact us through our contact form, WhatsApp, or Discord. We'll schedule a free consultation to discuss your project requirements and provide a detailed quote.",
      category: "Getting Started"
    }
  ];

  const slidesPerView = 3;
  const totalSlides = Math.ceil(faqData.length / slidesPerView);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
  };

  const toggleItem = (id: number) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  const getCurrentSlideItems = () => {
    const startIndex = currentSlide * slidesPerView;
    return faqData.slice(startIndex, startIndex + slidesPerView);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div ref={faqAnimation.ref} className="text-center mb-16">
          <h2 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
            faqAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}>
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Questions</span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            faqAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Find answers to common questions about our services, pricing, and process.
          </p>
        </div>

        {/* FAQ Slider */}
        <div className={`relative transition-all duration-1000 delay-500 ${
          faqAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-gray-800/80 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-gray-800/80 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* FAQ Cards Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }, (_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0 grid md:grid-cols-3 gap-6">
                  {faqData.slice(slideIndex * slidesPerView, (slideIndex + 1) * slidesPerView).map((item, index) => (
                    <div
                      key={item.id}
                      className={`bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-green-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 ${
                        expandedItems.includes(item.id) ? 'border-green-500 bg-green-500/10' : ''
                      }`}
                      style={{ 
                        animationDelay: `${index * 200}ms`,
                        transitionDelay: `${index * 100}ms`
                      }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <HelpCircle className="w-5 h-5 text-green-400" />
                          <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                            {item.category}
                          </span>
                        </div>
                        <button
                          onClick={() => toggleItem(item.id)}
                          className="w-6 h-6 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                        >
                          {expandedItems.includes(item.id) ? (
                            <Minus className="w-4 h-4 text-white" />
                          ) : (
                            <Plus className="w-4 h-4 text-white" />
                          )}
                        </button>
                      </div>

                      <h3 className="text-lg font-semibold text-white mb-3 leading-relaxed">
                        {item.question}
                      </h3>

                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        expandedItems.includes(item.id) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <p className="text-gray-300 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setIsAutoPlaying(false);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-green-500 scale-125' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Auto-play Toggle */}
          <div className="text-center mt-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                isAutoPlaying
                  ? 'bg-green-500 text-white hover:bg-green-400'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {isAutoPlaying ? 'Pause Auto-play' : 'Resume Auto-play'}
            </button>
          </div>
        </div>

        {/* Contact CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-700 ${
          faqAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <p className="text-gray-300 mb-6">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.open('https://wa.me/9423083602', '_blank')}
              className="bg-green-500 hover:bg-green-400 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/30 flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              WhatsApp Support
            </button>
            <button
              onClick={() => window.location.href = '/contact'}
              className="border border-gray-600 hover:border-green-400 text-gray-300 hover:text-green-400 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/30 flex items-center justify-center"
            >
              <HelpCircle className="w-5 h-5 mr-2" />
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ; 