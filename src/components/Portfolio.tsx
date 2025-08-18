import React, { useState, useEffect } from 'react';
import { ExternalLink, ArrowRight, Clock, Plus, Eye } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';
import { db } from '../config/firebase';
import ProjectModal from './ProjectModal';
import { loadProjects, StoredProject } from '../utils/projectStorage';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  status: 'published' | 'draft' | 'coming-soon';
  clientName?: string;
  clientReview?: string;
  clientRating?: number;
  projectUrl?: string;
  githubUrl?: string;
  technologies: string[];
  features: string[];
  createdAt: any;
  updatedAt: any;
}

const PortfolioCard: React.FC<{
  item: Project;
  isVisible: boolean;
  delay: number;
  onViewDetails: (project: Project) => void;
}> = ({ item, isVisible, delay, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-green-500/50 transition-all duration-700 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 transform ease-out ${
        isVisible ? 'translate-y-0 opacity-100 scale-100 rotate-0' : 'translate-y-16 opacity-0 scale-95 rotate-1'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative overflow-hidden transition-all duration-500 ${
        isVisible ? 'scale-100' : 'scale-105'
      }`} style={{ transitionDelay: `${delay + 100}ms` }}>
        <img
          src={item.image}
          alt={item.title}
          className={`w-full h-64 object-cover transition-all duration-700 group-hover:scale-110 ${
            isVisible ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
          }`}
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent transition-opacity duration-500 ${
          isVisible ? 'opacity-60' : 'opacity-0'
        }`} style={{ transitionDelay: `${delay + 200}ms` }}></div>
        
        {/* Status Badge */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium transition-all duration-500 ${
          isVisible ? 'translate-x-0 translate-y-0 opacity-100 scale-100' : 'translate-x-4 -translate-y-4 opacity-0 scale-75'
        }`} style={{ transitionDelay: `${delay + 300}ms` }}>
          {item.status === 'coming-soon' ? (
            <div className="bg-yellow-500 text-black flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>Coming Soon</span>
            </div>
          ) : item.status === 'published' ? (
            <div className="bg-green-500 text-white">
              {item.category}
            </div>
          ) : (
            <div className="bg-gray-500 text-white">
              Draft
            </div>
          )}
        </div>

        {/* Hover Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center transition-all duration-300">
            <div className="text-center">
              <button 
                onClick={() => onViewDetails(item)}
                className="bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              >
                <Eye className="w-5 h-5" />
                <span>View Details</span>
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className={`p-6 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`} style={{ transitionDelay: `${delay + 200}ms` }}>
        <h3 className={`text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-all duration-500 ${
          isVisible ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
        }`} style={{ transitionDelay: `${delay + 300}ms` }}>
          {item.title}
        </h3>
        
        <p className={`text-gray-300 mb-4 leading-relaxed transition-all duration-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`} style={{ transitionDelay: `${delay + 400}ms` }}>
          {item.description}
        </p>
        
        <div className={`flex flex-wrap gap-2 mb-4 transition-all duration-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`} style={{ transitionDelay: `${delay + 500}ms` }}>
          {item.tags.slice(0, 4).map((tag, index) => (
            <span
              key={index}
              className={`text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full transition-all duration-300 ${
                isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
              }`}
              style={{ transitionDelay: `${delay + 600 + (index * 50)}ms` }}
            >
              {tag}
            </span>
          ))}
          {item.tags.length > 4 && (
            <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">
              +{item.tags.length - 4} more
            </span>
          )}
        </div>

        {/* Client Review Section */}
        {item.clientReview && item.status === 'published' && (
          <div className={`border-t border-gray-700 pt-4 mt-4 transition-all duration-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`} style={{ transitionDelay: `${delay + 600}ms` }}>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {item.clientName?.charAt(0) || 'C'}
                </span>
              </div>
              <div>
                <div className="text-white text-sm font-semibold">{item.clientName}</div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        i < (item.clientRating || 0) ? 'bg-yellow-400' : 'bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-300 text-sm italic">"{item.clientReview}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'published' | 'coming-soon'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const titleAnimation = useScrollAnimation(0.2);
  const cardsAnimation = useStaggeredAnimation(3, 200);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Load local data first for instant display
        const local = loadProjects();
        if (local.length > 0) {
          const mappedLocal: Project[] = local.map((p: StoredProject) => ({
            ...p,
            createdAt: new Date(p.createdAt),
            updatedAt: new Date(p.updatedAt)
          }));
          setProjects(mappedLocal);
        }

        // Then try Firestore to refresh if available
        const projectsRef = collection(db, 'projects');
        const q = query(projectsRef, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        
        const projectsData: Project[] = [];
        querySnapshot.forEach((docSnap) => {
          projectsData.push({ id: docSnap.id, ...docSnap.data() } as Project);
        });
        
        setProjects(projectsData);
      } catch (error) {
        console.error('Error fetching projects:', error);
        // Fallback to sample data if Firebase fails
        setProjects([
          {
            id: '1',
            title: "E-commerce Platform",
            category: "Web Application",
            description: "A modern e-commerce platform with advanced features and seamless user experience.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
            tags: ["React", "Node.js", "MongoDB", "Stripe"],
            status: 'coming-soon',
            technologies: ["React", "Node.js", "MongoDB"],
            features: ["User Authentication", "Payment Processing", "Admin Dashboard"],
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '2',
            title: "Portfolio Website",
            category: "Personal Portfolio",
            description: "A stunning portfolio website showcasing creative work and professional achievements.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
            tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
            status: 'coming-soon',
            technologies: ["Next.js", "Tailwind CSS"],
            features: ["Responsive Design", "Animations", "Contact Form"],
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    return project.status === filter;
  });

  const publishedProjects = projects.filter(p => p.status === 'published');
  const comingSoonProjects = projects.filter(p => p.status === 'coming-soon');

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div ref={titleAnimation.ref} className="text-center mb-16">
          <h2 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
            titleAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}>
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Portfolio</span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            titleAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Explore our latest projects and see how we bring ideas to life with cutting-edge technology and creative design.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className={`flex justify-center mb-12 transition-all duration-1000 delay-400 ${
          titleAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-2 border border-gray-700">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === 'all'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              All ({projects.length})
            </button>
            <button
              onClick={() => setFilter('published')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === 'published'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Published ({publishedProjects.length})
            </button>
            <button
              onClick={() => setFilter('coming-soon')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === 'coming-soon'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Coming Soon ({comingSoonProjects.length})
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
            <p className="text-gray-400 mt-4">Loading projects...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Plus className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">No Projects Yet</h3>
            <p className="text-gray-400 max-w-md mx-auto">
              We're working on some amazing projects. Check back soon or contact us to discuss your project!
            </p>
          </div>
        ) : (
          <div ref={cardsAnimation.ref} className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <PortfolioCard
                key={project.id}
                item={project}
                isVisible={cardsAnimation.visibleItems[index] || false}
                delay={index * 200}
                onViewDetails={(project) => {
                  setSelectedProject(project);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-600 ${
          titleAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss your ideas and create something amazing together. Our team is ready to bring your vision to life.
          </p>
          <button
            onClick={() => window.location.href = '/contact'}
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 flex items-center space-x-2 mx-auto"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProject(null);
        }}
      />
    </section>
  );
};

export default Portfolio;