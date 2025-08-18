import React, { useEffect, useRef, useState } from 'react';
import { Check, Star, MessageCircle, CreditCard, Zap, Globe, Palette, Server } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import WebsiteRequirementsForm from './WebsiteRequirementsForm';

interface PricingCardProps {
  title: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  popular?: boolean;
  icon: React.ReactNode;
  delay: number;
  isVisible: boolean;
  onPurchase: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  originalPrice,
  description,
  features,
  popular = false,
  icon,
  delay,
  isVisible,
  onPurchase
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border transition-all duration-700 hover:scale-105 hover:shadow-xl transform ease-out ${
        popular 
          ? 'border-green-500/50 hover:border-green-400 hover:shadow-green-500/20' 
          : 'border-gray-700 hover:border-green-500/50 hover:shadow-green-500/10'
      } ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-16 opacity-0 scale-95'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
            Most Popular
          </div>
        </div>
      )}

      <div className={`text-green-400 mb-6 transform transition-all duration-500 ${
        isHovered ? 'scale-110 rotate-3' : 'scale-100 rotate-0'
      }`}>
        {icon}
      </div>

      <h3 className={`text-2xl font-bold text-white mb-2 transition-all duration-500 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
      }`} style={{ transitionDelay: `${delay + 200}ms` }}>
        {title}
      </h3>

      <p className={`text-gray-300 mb-6 leading-relaxed transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`} style={{ transitionDelay: `${delay + 300}ms` }}>
        {description}
      </p>

      <div className={`mb-8 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`} style={{ transitionDelay: `${delay + 400}ms` }}>
        <div className="flex items-baseline">
          <span className="text-4xl font-bold text-white">₹{price}</span>
          {originalPrice && (
            <span className="text-gray-400 line-through ml-2">₹{originalPrice}</span>
          )}
          <span className="text-gray-400 ml-2">/one-time</span>
        </div>
        {originalPrice && (
          <div className="text-green-400 text-sm font-medium mt-1">
            Save ₹{originalPrice - price}
          </div>
        )}
      </div>

      <ul className={`space-y-3 mb-8 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`} style={{ transitionDelay: `${delay + 500}ms` }}>
        {features.map((feature, index) => (
          <li key={index} className={`flex items-center text-gray-300 transition-all duration-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
          }`} style={{ transitionDelay: `${delay + 600 + (index * 100)}ms` }}>
            <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      <button
        onClick={onPurchase}
        className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
          popular
            ? 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40'
            : 'bg-gray-700 hover:bg-gray-600 text-white border border-gray-600 hover:border-green-400'
        }`}
      >
        <div className="flex items-center justify-center">
          <CreditCard className="w-5 h-5 mr-2" />
          Purchase Now
        </div>
      </button>
    </div>
  );
};

const Shop: React.FC = () => {
  const titleAnimation = useScrollAnimation(0.2);
  const cardsAnimation = useStaggeredAnimation(3, 200);
  const contactAnimation = useScrollAnimation(0.3);
  const [showRequirementsForm, setShowRequirementsForm] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');

  const handlePurchase = (plan: string) => {
    setSelectedPlan(plan);
    setShowRequirementsForm(true);
  };

  const handleDiscordContact = () => {
    window.open('https://discord.gg/TGUXdv9q9W', '_blank');
  };

  const handleRequirementsSubmit = (data: any) => {
    // Handle the submitted requirements data
    console.log('Requirements submitted:', data);
    // You can add additional logic here like redirecting to payment or showing confirmation
  };

  return (
    <div>
      <section id="shop" className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div ref={titleAnimation.ref} className="text-center mb-16">
            <h2 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
              titleAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
            }`}>
              Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Plan</span>
            </h2>
            <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
              titleAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              Transparent pricing with no hidden costs. Every plan includes premium support and quality assurance.
            </p>
          </div>

          <div ref={cardsAnimation.ref} className="grid lg:grid-cols-3 gap-8 mb-16">
            <PricingCard
              title="Web Hosting"
              price={149}
              description="Perfect for personal projects and small websites. Fast, reliable hosting with essential features."
              features={[
                "1GB SSD Storage",
                "Unlimited Bandwidth",
                "Free SSL Certificate",
                "Daily Backups",
                "24/7 Support",
                "99.9% Uptime Guarantee",
                "1 Domain Included",
                "5 Email Accounts"
              ]}
              icon={<Server size={48} />}
              delay={0}
              isVisible={cardsAnimation.visibleItems[0]}
              onPurchase={() => handlePurchase("Web Hosting")}
            />

            <PricingCard
              title="Personal Portfolio"
              price={999}
              originalPrice={1499}
              description="Professional portfolio website to showcase your work and skills. Stand out from the crowd."
              features={[
                "Custom Design & Development",
                "Responsive Layout",
                "Contact Forms",
                "SEO Optimization",
                "Social Media Integration",
                "Content Management",
                "1 Month Free Hosting",
                "3 Revisions Included"
              ]}
              popular={true}
              icon={<Palette size={48} />}
              delay={200}
              isVisible={cardsAnimation.visibleItems[1]}
              onPurchase={() => handlePurchase("Personal Portfolio")}
            />

            <PricingCard
              title="Startup Project"
              price={9999}
              originalPrice={14999}
              description="Complete business website with advanced features. Perfect for startups and growing businesses."
              features={[
                "Custom Design & Development",
                "Advanced Functionality",
                "E-commerce Integration",
                "Payment Gateway Setup",
                "Analytics & Tracking",
                "Content Management System",
                "6 Months Free Hosting",
                "Unlimited Revisions",
                "Priority Support"
              ]}
              icon={<Zap size={48} />}
              delay={400}
              isVisible={cardsAnimation.visibleItems[2]}
              onPurchase={() => handlePurchase("Startup Project")}
            />
          </div>

          {/* Price Breakdown */}
          <div className={`bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 mb-16 border border-gray-700 transition-all duration-1000 ${
            titleAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                Price Breakdown
              </span>
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">₹149</div>
                <div className="text-gray-300 mb-4">Web Hosting</div>
                <div className="text-sm text-gray-400">
                  <div>• Basic hosting package</div>
                  <div>• Essential features included</div>
                  <div>• Perfect for small projects</div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">₹999</div>
                <div className="text-gray-300 mb-4">Personal Portfolio</div>
                <div className="text-sm text-gray-400">
                  <div>• Custom design & development</div>
                  <div>• Professional presentation</div>
                  <div>• 33% discount applied</div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">₹9,999</div>
                <div className="text-gray-300 mb-4">Startup Project</div>
                <div className="text-sm text-gray-400">
                  <div>• Complete business solution</div>
                  <div>• Advanced features included</div>
                  <div>• 33% discount applied</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div ref={contactAnimation.ref} className={`text-center transition-all duration-1000 ${
            contactAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <h3 className="text-3xl font-bold text-white mb-6">
              Need More Information?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Have questions about our services or want to discuss a custom project? 
              Join our Discord community or contact us directly for personalized assistance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDiscordContact}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/50 shadow-lg shadow-purple-500/25 flex items-center justify-center"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Join Discord Community
              </button>
              
              <button
                onClick={() => handlePurchase("Custom Quote")}
                className="border border-gray-600 hover:border-green-400 text-gray-300 hover:text-green-400 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/30 flex items-center justify-center"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Get Custom Quote
              </button>
            </div>
            
            <div className="mt-8 p-6 bg-gray-800/30 rounded-xl border border-gray-700">
              <div className="flex items-center justify-center text-gray-300 mb-2">
                <Star className="w-5 h-5 text-yellow-400 mr-2" />
                <span className="font-semibold">Payment Information</span>
              </div>
              <div className="text-green-400 font-mono text-lg">
                9373594795@yesfam
              </div>
              <div className="text-gray-400 text-sm mt-2">
                Send payment to this UPI ID and share the screenshot for confirmation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Website Requirements Form Modal */}
      {showRequirementsForm && (
        <WebsiteRequirementsForm
          selectedPlan={selectedPlan}
          onClose={() => setShowRequirementsForm(false)}
          onSubmit={handleRequirementsSubmit}
        />
      )}
    </div>
  );
};

export default Shop; 