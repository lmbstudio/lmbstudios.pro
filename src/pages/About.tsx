import React, { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Users, Target, Award, Heart, Instagram, MessageCircle, ExternalLink } from 'lucide-react';
import { loadFounders, FounderItem } from '../utils/siteContentStorage';

const About: React.FC = () => {
  const titleAnimation = useScrollAnimation(0.2);
  const contentAnimation = useScrollAnimation(0.3);
  const foundersAnimation = useScrollAnimation(0.2);
  const [founders, setFounders] = useState<FounderItem[]>([]);

  useEffect(() => {
    const loadedFounders = loadFounders();
    if (loadedFounders.length > 0) {
      setFounders(loadedFounders);
    } else {
      // Default founders data
      setFounders([
        {
          id: '1',
          name: 'Shreyash Pandey',
          role: 'Tech Designer',
          photoUrl: '/src/assets/shreyash.jpg',
          instagramUsername: 'shrixde',
          discordUsername: 'shri.py',
          description: 'Creative visionary and design expert who transforms ideas into stunning visual experiences. Specializes in UI/UX design and brand identity creation.'
        },
        {
          id: '2',
          name: 'Abhishek Gaur',
          role: 'Tech Expert',
          photoUrl: '/src/assets/abhishek.jpg',
          instagramUsername: 'an.average.being',
          discordUsername: 'an.average.being',
          description: 'Technical mastermind and development specialist who brings complex ideas to life with cutting-edge technology and innovative solutions.'
        }
      ]);
    }
  }, []);

  const handleInstagramClick = (username: string) => {
    window.open(`https://instagram.com/${username}`, '_blank');
  };

  const handleDiscordClick = (username: string) => {
    // Copy Discord username to clipboard
    navigator.clipboard.writeText(username);
    alert(`Discord username "${username}" copied to clipboard!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div ref={titleAnimation.ref} className="text-center mb-16">
          <h1 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
            titleAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}>
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">LMB Studio</span>
          </h1>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            titleAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            We're a passionate team of developers and designers dedicated to transforming ideas into powerful digital experiences.
          </p>
        </div>

        <div ref={contentAnimation.ref} className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div className={`transition-all duration-1000 delay-500 ${
            contentAnimation.isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
          }`}>
            <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Founded with a vision to democratize web development, LMB Studio has been helping startups and businesses 
              establish their digital presence since our inception. We believe that every great idea deserves a 
              professional platform to shine.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Our journey began with a simple mission: to create websites that not only look stunning but also 
              drive real business results. Today, we're proud to have helped hundreds of clients achieve their 
              digital goals.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              We combine cutting-edge technology with timeless design principles to deliver solutions that are 
              both beautiful and functional. Every project we undertake is a testament to our commitment to 
              excellence and innovation.
            </p>
          </div>

          <div className={`transition-all duration-1000 delay-700 ${
            contentAnimation.isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
          }`}>
            <div className="bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Why Choose Us?</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Goal-Oriented Approach</h4>
                    <p className="text-gray-300 text-sm">We focus on your business objectives and create solutions that drive real results.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Dedicated Team</h4>
                    <p className="text-gray-300 text-sm">Our experienced team ensures every project receives the attention it deserves.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Quality Assurance</h4>
                    <p className="text-gray-300 text-sm">Rigorous testing and quality checks ensure your website performs flawlessly.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Passion for Excellence</h4>
                    <p className="text-gray-300 text-sm">We pour our heart into every project, treating your success as our own.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Founders Section */}
        <div ref={foundersAnimation.ref} className="mb-16">
          <div className={`text-center mb-12 transition-all duration-1000 ${
            foundersAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <h2 className="text-4xl font-bold text-white mb-4">
              Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Founders</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The brilliant minds behind LMB Studio, combining creativity and technical expertise to deliver exceptional results.
            </p>
          </div>

          <div className={`grid lg:grid-cols-2 gap-12 transition-all duration-1000 delay-300 ${
            foundersAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            {founders.map((founder, index) => (
              <div key={founder.id} className={`bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-green-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 group ${
                foundersAnimation.isVisible ? 'translate-x-0 opacity-100' : index === 0 ? 'translate-x-8 opacity-0' : '-translate-x-8 opacity-0'
              }`} style={{ transitionDelay: `${400 + index * 200}ms` }}>
                <div className="text-center mb-6">
                  <div className="relative w-40 h-40 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500"></div>
                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-green-500/30 group-hover:border-green-400 transition-all duration-500">
                      <img 
                        src={founder.photoUrl} 
                        alt={founder.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.nextElementSibling!.classList.remove('hidden');
                        }}
                      />
                      <div className="w-full h-full bg-gray-700 flex items-center justify-center hidden">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                            <Users className="w-8 h-8 text-green-400" />
                          </div>
                          <p className="text-green-400 text-sm font-medium">{founder.name.split(' ')[0]}</p>
                          <p className="text-gray-400 text-xs">Photo Loading...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                    {founder.name}
                  </h3>
                  <p className="text-green-400 font-semibold mb-4">{founder.role}</p>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {founder.description}
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={() => handleInstagramClick(founder.instagramUsername)}
                      className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30"
                      title="Follow on Instagram"
                    >
                      <Instagram className="w-5 h-5 text-white" />
                    </button>
                    <button
                      onClick={() => handleDiscordClick(founder.discordUsername)}
                      className="w-10 h-10 bg-indigo-600 hover:bg-indigo-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-indigo-500/30"
                      title="Add on Discord"
                    >
                      <MessageCircle className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className={`grid md:grid-cols-4 gap-8 text-center transition-all duration-1000 delay-1000 ${
          contentAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-green-400 mb-2">100+</div>
            <div className="text-gray-300">Projects Completed</div>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
            <div className="text-gray-300">Happy Clients</div>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-purple-400 mb-2">24/7</div>
            <div className="text-gray-300">Support Available</div>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-red-400 mb-2">99.9%</div>
            <div className="text-gray-300">Uptime Guarantee</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 