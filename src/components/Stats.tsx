import React, { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Users, Code, Award, Clock } from 'lucide-react';
import { loadAchievements, AchievementItem } from '../utils/siteContentStorage';

interface Stat {
  id: number;
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  color: string;
}

const defaultStats: Stat[] = [
  { id: 1, icon: <Users className="w-8 h-8" />, value: 150, suffix: '+', label: 'Happy Clients', color: 'from-green-400 to-green-600' },
  { id: 2, icon: <Code className="w-8 h-8" />, value: 200, suffix: '+', label: 'Projects Completed', color: 'from-blue-400 to-blue-600' },
  { id: 3, icon: <Award className="w-8 h-8" />, value: 5, suffix: '', label: 'Years Experience', color: 'from-purple-400 to-purple-600' },
  { id: 4, icon: <Clock className="w-8 h-8" />, value: 99, suffix: '%', label: 'Uptime Guarantee', color: 'from-orange-400 to-orange-600' }
];

const Stats: React.FC = () => {
  const [stats, setStats] = useState<Stat[]>(defaultStats);
  const [counts, setCounts] = useState<number[]>(new Array(defaultStats.length).fill(0));
  useEffect(() => {
    // Load achievements from storage if present
    const achievements = loadAchievements();
    if (achievements.length > 0) {
      const mapped: Stat[] = achievements.slice(0, 4).map((a, idx) => ({
        id: idx + 1,
        icon: idx === 0 ? <Users className="w-8 h-8" /> : idx === 1 ? <Code className="w-8 h-8" /> : idx === 2 ? <Award className="w-8 h-8" /> : <Clock className="w-8 h-8" />,
        value: a.value,
        suffix: a.suffix || '',
        label: a.label,
        color: defaultStats[idx]?.color || 'from-green-400 to-green-600'
      }));
      setStats(mapped);
      setCounts(new Array(mapped.length).fill(0));
    }
  }, []);

  const statsAnimation = useScrollAnimation(0.2);

  // Always reflect the latest values; keep it simple and reliable
  useEffect(() => {
    setCounts(stats.map(s => s.value));
  }, [stats]);

  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div ref={statsAnimation.ref} className="text-center mb-16">
          <h2 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
            statsAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}>
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Achievements</span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            statsAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Numbers that speak for themselves. We've helped businesses grow and succeed.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`text-center transition-all duration-1000 delay-${index * 200} ${
                statsAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
              }`}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${stat.color} mb-6 shadow-lg`}>
                <div className="text-white">
                  {stat.icon}
                </div>
              </div>
              
               <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                {counts[index]}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                  {stat.suffix}
                </span>
              </div>
              
              <div className="text-gray-400 text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats; 