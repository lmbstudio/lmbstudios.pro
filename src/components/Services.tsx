import React, { useEffect, useRef, useState } from 'react';
import { Code, Palette, Server, Zap, Globe, Shield } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';

const ServiceCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  delay: number;
  isVisible: boolean;
}> = ({ icon, title, description, features, delay, isVisible }) => {

  return (
    <div
      className={`bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-green-500/50 transition-all duration-700 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 group transform ease-out ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-16 opacity-0 scale-95'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`text-green-400 mb-6 transform group-hover:scale-110 transition-all duration-500 ${
        isVisible ? 'scale-100 rotate-0' : 'scale-75 rotate-12'
      }`} style={{ transitionDelay: `${delay + 200}ms` }}>
        {icon}
      </div>
      
      <h3 className={`text-2xl font-bold text-white mb-4 group-hover:text-green-400 transition-all duration-500 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
      }`} style={{ transitionDelay: `${delay + 300}ms` }}>
        {title}
      </h3>
      
      <p className={`text-gray-300 mb-6 leading-relaxed transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`} style={{ transitionDelay: `${delay + 400}ms` }}>
        {description}
      </p>
      
      <ul className={`space-y-2 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`} style={{ transitionDelay: `${delay + 500}ms` }}>
        {features.map((feature, index) => (
          <li key={index} className={`flex items-center text-gray-400 text-sm transition-all duration-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
          }`} style={{ transitionDelay: `${delay + 600 + (index * 100)}ms` }}>
            <div className={`w-1.5 h-1.5 bg-green-400 rounded-full mr-3 transition-all duration-300 ${
              isVisible ? 'scale-100' : 'scale-0'
            }`} style={{ transitionDelay: `${delay + 650 + (index * 100)}ms` }}></div>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Services: React.FC = () => {
  const titleAnimation = useScrollAnimation(0.2);
  const cardsAnimation = useStaggeredAnimation(6, 150);

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleAnimation.ref} className="text-center mb-16">
          <h2 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
            titleAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}>
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Services</span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            titleAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Complete web solutions from concept to deployment. We handle everything so you can focus on growing your business.
          </p>
        </div>

        <div ref={cardsAnimation.ref} className="grid lg:grid-cols-3 gap-8">
          <ServiceCard
            icon={<Code size={48} />}
            title="Custom Website Development"
            description="Tailored websites built with cutting-edge technology, optimized for performance and user experience."
            features={[
              "React & Modern JavaScript",
              "Responsive Design",
              "SEO Optimization",
              "Fast Loading Times",
              "Custom Animations"
            ]}
            delay={0}
            isVisible={cardsAnimation.visibleItems[0]}
          />
          
          <ServiceCard
            icon={<Palette size={48} />}
            title="Brand & UI/UX Design"
            description="Complete brand identity and user interface design that captures your vision and engages your audience."
            features={[
              "Logo & Brand Identity",
              "UI/UX Design",
              "Wireframing & Prototyping",
              "Design Systems",
              "User Research"
            ]}
            delay={150}
            isVisible={cardsAnimation.visibleItems[1]}
          />
          
          <ServiceCard
            icon={<Server size={48} />}
            title="Premium Web Hosting"
            description="Reliable, fast, and secure hosting solutions with 24/7 support and 99.9% uptime guarantee."
            features={[
              "SSD Storage",
              "SSL Certificates",
              "Daily Backups",
              "CDN Integration",
              "24/7 Support"
            ]}
            delay={300}
            isVisible={cardsAnimation.visibleItems[2]}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-12">
          <ServiceCard
            icon={<Zap size={48} />}
            title="Performance Optimization"
            description="Boost your website's speed and performance with advanced optimization techniques."
            features={[
              "Speed Optimization",
              "Image Compression",
              "Code Minification",
              "Caching Solutions",
              "Core Web Vitals"
            ]}
            delay={450}
            isVisible={cardsAnimation.visibleItems[3]}
          />
          
          <ServiceCard
            icon={<Globe size={48} />}
            title="E-commerce Solutions"
            description="Complete online store development with payment integration and inventory management."
            features={[
              "Shopping Cart Systems",
              "Payment Gateways",
              "Inventory Management",
              "Order Tracking",
              "Analytics Integration"
            ]}
            delay={600}
            isVisible={cardsAnimation.visibleItems[4]}
          />
          
          <ServiceCard
            icon={<Shield size={48} />}
            title="Security & Maintenance"
            description="Keep your website secure and up-to-date with ongoing maintenance and security monitoring."
            features={[
              "Security Monitoring",
              "Regular Updates",
              "Malware Protection",
              "Backup Solutions",
              "Performance Monitoring"
            ]}
            delay={750}
            isVisible={cardsAnimation.visibleItems[5]}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;