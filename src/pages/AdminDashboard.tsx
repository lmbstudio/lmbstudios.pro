import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../config/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, getDocs, query, orderBy } from 'firebase/firestore';
import { Plus, Edit, Trash2, Eye, EyeOff, Save, X, Upload, Star, LogOut } from 'lucide-react';
import { loadProjects, saveProjects, StoredProject } from '../utils/projectStorage';
import { v4 as uuidv4 } from 'uuid';
import { loadAchievements, saveAchievements, loadTestimonials, saveTestimonials, AchievementItem, TestimonialItem, loadFounders, saveFounders, FounderItem, loadEmployees, saveEmployees, EmployeeItem } from '../utils/siteContentStorage';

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

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    image: '',
    tags: '',
    status: 'draft' as 'published' | 'draft' | 'coming-soon',
    clientName: '',
    clientReview: '',
    clientRating: 5,
    projectUrl: '',
    githubUrl: '',
    technologies: '',
    features: ''
  });

  // Achievements state
  const [achievements, setAchievements] = useState<AchievementItem[]>([]);
  const [newAchievement, setNewAchievement] = useState({ label: '', value: 0, suffix: '' });
  const [editingAchievementId, setEditingAchievementId] = useState<string | null>(null);

  // Testimonials state
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [newTestimonial, setNewTestimonial] = useState<TestimonialItem>({ id: '', name: '', role: '', company: '', content: '', rating: 5, avatar: '' });
  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);

  // Founders state
  const [founders, setFounders] = useState<FounderItem[]>([]);
  const [newFounder, setNewFounder] = useState<FounderItem>({ id: '', name: '', role: '', photoUrl: '', instagramUsername: '', discordUsername: '', description: '' });
  const [editingFounderId, setEditingFounderId] = useState<string | null>(null);

  // Employees state
  const [employees, setEmployees] = useState<EmployeeItem[]>([]);
  const [newEmployee, setNewEmployee] = useState<EmployeeItem>({ id: '', name: '', role: '', photoUrl: '', description: '' });
  const [editingEmployeeId, setEditingEmployeeId] = useState<string | null>(null);

  useEffect(() => {
    // Check if admin is logged in
    const adminLoggedIn = localStorage.getItem('adminLoggedIn');
    const loginTime = localStorage.getItem('adminLoginTime');
    
    if (adminLoggedIn === 'true' && loginTime) {
      // Check if login is not expired (24 hours)
      const now = Date.now();
      const loginTimestamp = parseInt(loginTime);
      const hoursSinceLogin = (now - loginTimestamp) / (1000 * 60 * 60);
      
      if (hoursSinceLogin < 24) {
        setIsAuthenticated(true);
        fetchProjects();
        // Load achievements and testimonials from storage
        setAchievements(loadAchievements());
        setTestimonials(loadTestimonials());
        setFounders(loadFounders());
        setEmployees(loadEmployees());
      } else {
        // Login expired
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminLoginTime');
        navigate('/admin/login');
      }
    } else {
      navigate('/admin/login');
    }
    
    setLoading(false);
  }, [navigate]);

  const fetchProjects = async () => {
    // First load from local storage for immediate UX
    const locallyStoredProjects = loadProjects();
    if (locallyStoredProjects.length > 0) {
      const mappedLocal: Project[] = locallyStoredProjects.map(p => ({
        ...p,
        createdAt: new Date(p.createdAt),
        updatedAt: new Date(p.updatedAt)
      }));
      setProjects(mappedLocal);
    }

    // Then try Firestore to refresh if available
    try {
      const projectsRef = collection(db, 'projects');
      const q = query(projectsRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const projectsData: Project[] = [];
      querySnapshot.forEach((docSnap) => {
        projectsData.push({ id: docSnap.id, ...docSnap.data() } as Project);
      });
      
      setProjects(projectsData);
      // Persist latest snapshot to local storage
      const toStore: StoredProject[] = projectsData.map(p => ({
        ...p,
        createdAt: (p.createdAt instanceof Date ? p.createdAt : new Date()).toISOString(),
        updatedAt: (p.updatedAt instanceof Date ? p.updatedAt : new Date()).toISOString()
      }));
      saveProjects(toStore);
    } catch (error) {
      // Silently keep local data
      console.error('Error fetching projects from Firestore, using local storage if available:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const now = new Date();
      const projectData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        technologies: formData.technologies.split(',').map(tech => tech.trim()).filter(tech => tech),
        features: formData.features.split(',').map(feature => feature.trim()).filter(feature => feature),
        clientRating: Number(formData.clientRating),
        createdAt: editingProject ? editingProject.createdAt : now,
        updatedAt: now
      } as Project;

      // Update local storage first for reliability
      const existingLocal = loadProjects();
      let projectId = editingProject ? editingProject.id : uuidv4();
      const storedProject: StoredProject = {
        ...(projectData as any),
        id: projectId,
        createdAt: (projectData.createdAt instanceof Date ? projectData.createdAt : now).toISOString(),
        updatedAt: now.toISOString()
      };
      let nextLocal: StoredProject[];
      if (editingProject) {
        nextLocal = existingLocal.map(p => p.id === projectId ? storedProject : p);
      } else {
        nextLocal = [storedProject, ...existingLocal];
      }
      saveProjects(nextLocal);

      // Try to sync with Firestore if available
      try {
        if (editingProject) {
          await updateDoc(doc(db, 'projects', projectId), projectData as any);
        } else {
          const ref = await addDoc(collection(db, 'projects'), projectData as any);
          // Replace temp id with Firestore id in local storage
          projectId = ref.id;
          saveProjects([
            { ...storedProject, id: ref.id },
            ...existingLocal
          ]);
        }
      } catch (firestoreError) {
        // Ignore Firestore errors; local storage already updated
        console.error('Firestore sync failed; kept local changes:', firestoreError);
      }

      setFormData({
        title: '',
        category: '',
        description: '',
        image: '',
        tags: '',
        status: 'draft',
        clientName: '',
        clientReview: '',
        clientRating: 5,
        projectUrl: '',
        githubUrl: '',
        technologies: '',
        features: ''
      });
      
      setIsAddingProject(false);
      setEditingProject(null);
      fetchProjects();
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      category: project.category,
      description: project.description,
      image: project.image,
      tags: project.tags.join(', '),
      status: project.status,
      clientName: project.clientName || '',
      clientReview: project.clientReview || '',
      clientRating: project.clientRating || 5,
      projectUrl: project.projectUrl || '',
      githubUrl: project.githubUrl || '',
      technologies: project.technologies.join(', '),
      features: project.features.join(', ')
    });
    setIsAddingProject(true);
  };

  const handleDelete = async (projectId: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      // Update local storage immediately
      const existingLocal = loadProjects();
      const nextLocal = existingLocal.filter(p => p.id !== projectId);
      saveProjects(nextLocal);

      // Try deleting from Firestore (best effort)
      try {
        await deleteDoc(doc(db, 'projects', projectId));
      } catch (error) {
        console.error('Error deleting project from Firestore, removed locally:', error);
      }

      fetchProjects();
    }
  };

  const handleCancel = () => {
    setIsAddingProject(false);
    setEditingProject(null);
    setFormData({
      title: '',
      category: '',
      description: '',
      image: '',
      tags: '',
      status: 'draft',
      clientName: '',
      clientReview: '',
      clientRating: 5,
      projectUrl: '',
      githubUrl: '',
      technologies: '',
      features: ''
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminLoginTime');
    navigate('/admin/login');
  };

  // Achievement handlers
  const handleSaveAchievement = () => {
    const id = editingAchievementId || uuidv4();
    const next: AchievementItem = { id, label: newAchievement.label.trim(), value: Number(newAchievement.value), suffix: newAchievement.suffix || '' };
    const updated = editingAchievementId
      ? achievements.map(a => a.id === id ? next : a)
      : [next, ...achievements];
    setAchievements(updated);
    saveAchievements(updated);
    setNewAchievement({ label: '', value: 0, suffix: '' });
    setEditingAchievementId(null);
  };

  const handleEditAchievement = (id: string) => {
    const a = achievements.find(x => x.id === id);
    if (!a) return;
    setEditingAchievementId(id);
    setNewAchievement({ label: a.label, value: a.value, suffix: a.suffix || '' });
  };

  const handleDeleteAchievement = (id: string) => {
    const updated = achievements.filter(a => a.id !== id);
    setAchievements(updated);
    saveAchievements(updated);
  };

  // Testimonial handlers
  const handleSaveTestimonial = () => {
    const id = editingTestimonialId || uuidv4();
    const next: TestimonialItem = { ...newTestimonial, id, rating: Number(newTestimonial.rating) };
    const updated = editingTestimonialId
      ? testimonials.map(t => t.id === id ? next : t)
      : [next, ...testimonials];
    setTestimonials(updated);
    saveTestimonials(updated);
    setNewTestimonial({ id: '', name: '', role: '', company: '', content: '', rating: 5, avatar: '' });
    setEditingTestimonialId(null);
  };

  const handleEditTestimonial = (id: string) => {
    const t = testimonials.find(x => x.id === id);
    if (!t) return;
    setEditingTestimonialId(id);
    setNewTestimonial(t);
  };

  const handleDeleteTestimonial = (id: string) => {
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonials(updated);
    saveTestimonials(updated);
  };

  // Founder handlers
  const handleSaveFounder = () => {
    const id = editingFounderId || uuidv4();
    const next: FounderItem = { ...newFounder, id };
    const updated = editingFounderId
      ? founders.map(f => f.id === id ? next : f)
      : [next, ...founders];
    setFounders(updated);
    saveFounders(updated);
    setNewFounder({ id: '', name: '', role: '', photoUrl: '', instagramUsername: '', discordUsername: '', description: '' });
    setEditingFounderId(null);
  };

  const handleEditFounder = (id: string) => {
    const f = founders.find(x => x.id === id);
    if (!f) return;
    setEditingFounderId(id);
    setNewFounder(f);
  };

  const handleDeleteFounder = (id: string) => {
    const updated = founders.filter(f => f.id !== id);
    setFounders(updated);
    saveFounders(updated);
  };

  // Employee handlers
  const handleSaveEmployee = () => {
    const id = editingEmployeeId || uuidv4();
    const next: EmployeeItem = { ...newEmployee, id };
    const updated = editingEmployeeId
      ? employees.map(e => e.id === id ? next : e)
      : [next, ...employees];
    setEmployees(updated);
    saveEmployees(updated);
    setNewEmployee({ id: '', name: '', role: '', photoUrl: '', description: '' });
    setEditingEmployeeId(null);
  };

  const handleEditEmployee = (id: string) => {
    const e = employees.find(x => x.id === id);
    if (!e) return;
    setEditingEmployeeId(id);
    setNewEmployee(e);
  };

  const handleDeleteEmployee = (id: string) => {
    const updated = employees.filter(e => e.id !== id);
    setEmployees(updated);
    saveEmployees(updated);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 pt-28">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsAddingProject(true)}
              className="bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Project</span>
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-400 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Project Form */}
        {isAddingProject && (
          <div className="bg-gray-900 rounded-xl p-6 mb-8 border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Project Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                  >
                    <option value="draft">Draft</option>
                    <option value="coming-soon">Coming Soon</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Image URL</label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({...formData, tags: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Technologies (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.technologies}
                    onChange={(e) => setFormData({...formData, technologies: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Project URL</label>
                  <input
                    type="url"
                    value={formData.projectUrl}
                    onChange={(e) => setFormData({...formData, projectUrl: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">GitHub URL</label>
                  <input
                    type="url"
                    value={formData.githubUrl}
                    onChange={(e) => setFormData({...formData, githubUrl: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Client Name</label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Client Rating</label>
                  <select
                    value={formData.clientRating}
                    onChange={(e) => setFormData({...formData, clientRating: Number(e.target.value)})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                  >
                    {[1, 2, 3, 4, 5].map(rating => (
                      <option key={rating} value={rating}>{rating} Star{rating > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Client Review</label>
                <textarea
                  value={formData.clientReview}
                  onChange={(e) => setFormData({...formData, clientReview: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                  placeholder="Client testimonial..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Features (comma-separated)</label>
                <textarea
                  value={formData.features}
                  onChange={(e) => setFormData({...formData, features: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                  placeholder="User Authentication, Payment Processing, Admin Dashboard"
                />
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-500 hover:bg-green-400 text-white rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>{editingProject ? 'Update Project' : 'Add Project'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Projects List */}
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
          <h2 className="text-2xl font-bold mb-6">Projects ({projects.length})</h2>
          
          {projects.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-400">No projects yet. Add your first project!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h3 className="text-xl font-bold text-white">{project.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          project.status === 'published' ? 'bg-green-500 text-white' :
                          project.status === 'coming-soon' ? 'bg-yellow-500 text-black' :
                          'bg-gray-500 text-white'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <p className="text-gray-300 mb-2">{project.category}</p>
                      <p className="text-gray-400 text-sm mb-3">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tags.slice(0, 3).map((tag, index) => (
                          <span key={index} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">
                            +{project.tags.length - 3} more
                          </span>
                        )}
                      </div>

                      {project.clientReview && (
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <span>{project.clientName}</span>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < (project.clientRating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-600'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => handleEdit(project)}
                        className="p-2 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-all duration-300"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 bg-red-500 hover:bg-red-400 text-white rounded-lg transition-all duration-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Achievements Editor */}
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 mt-8">
          <h2 className="text-2xl font-bold mb-6">Achievements ({achievements.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <input type="text" placeholder="Label" value={newAchievement.label} onChange={(e) => setNewAchievement({ ...newAchievement, label: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="number" placeholder="Value" value={newAchievement.value} onChange={(e) => setNewAchievement({ ...newAchievement, value: Number(e.target.value) })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="text" placeholder="Suffix (+, %, etc)" value={newAchievement.suffix} onChange={(e) => setNewAchievement({ ...newAchievement, suffix: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <button onClick={handleSaveAchievement} className="px-6 py-3 bg-green-500 hover:bg-green-400 text-white rounded-lg font-semibold transition-all duration-300">{editingAchievementId ? 'Update' : 'Add'}</button>
          </div>
          <div className="space-y-3">
            {achievements.map(a => (
              <div key={a.id} className="flex items-center justify-between bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="text-gray-300">{a.label}: <span className="text-white font-semibold">{a.value}{a.suffix || ''}</span></div>
                <div className="space-x-2">
                  <button onClick={() => handleEditAchievement(a.id)} className="px-3 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded">Edit</button>
                  <button onClick={() => handleDeleteAchievement(a.id)} className="px-3 py-2 bg-red-500 hover:bg-red-400 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Editor */}
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 mt-8">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews ({testimonials.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input type="text" placeholder="Name" value={newTestimonial.name} onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="text" placeholder="Role" value={newTestimonial.role} onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="text" placeholder="Company" value={newTestimonial.company} onChange={(e) => setNewTestimonial({ ...newTestimonial, company: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="url" placeholder="Avatar URL" value={newTestimonial.avatar} onChange={(e) => setNewTestimonial({ ...newTestimonial, avatar: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 md:col-span-2" />
            <select value={newTestimonial.rating} onChange={(e) => setNewTestimonial({ ...newTestimonial, rating: Number(e.target.value) })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500">
              {[1,2,3,4,5].map(r => <option key={r} value={r}>{r} Star{r>1?'s':''}</option>)}
            </select>
            <textarea placeholder="Review content" value={newTestimonial.content} onChange={(e) => setNewTestimonial({ ...newTestimonial, content: e.target.value })} rows={3} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 md:col-span-3" />
            <div className="md:col-span-3">
              <button onClick={handleSaveTestimonial} className="px-6 py-3 bg-green-500 hover:bg-green-400 text-white rounded-lg font-semibold transition-all duration-300">{editingTestimonialId ? 'Update Review' : 'Add Review'}</button>
            </div>
          </div>
          <div className="space-y-3">
            {testimonials.map(t => (
              <div key={t.id} className="flex items-start justify-between bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="text-gray-300">
                  <div className="font-semibold text-white">{t.name} — {t.role} at {t.company} ({t.rating}/5)</div>
                  <div className="text-sm">{t.content}</div>
                </div>
                <div className="space-x-2 ml-4">
                  <button onClick={() => handleEditTestimonial(t.id)} className="px-3 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded">Edit</button>
                  <button onClick={() => handleDeleteTestimonial(t.id)} className="px-3 py-2 bg-red-500 hover:bg-red-400 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Founders Editor */}
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 mt-8">
          <h2 className="text-2xl font-bold mb-6">Founders</h2>
          
          {/* Shreyash Editor */}
          <div className="mb-8 p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold mb-4 text-green-400">Shreyash Pandey</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Role" value={founders.find(f => f.name.includes('Shreyash'))?.role || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Shreyash') ? { ...f, role: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500" />
              <input type="url" placeholder="Photo URL" value={founders.find(f => f.name.includes('Shreyash'))?.photoUrl || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Shreyash') ? { ...f, photoUrl: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500" />
              <input type="text" placeholder="Instagram Username" value={founders.find(f => f.name.includes('Shreyash'))?.instagramUsername || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Shreyash') ? { ...f, instagramUsername: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500" />
              <input type="text" placeholder="Discord Username" value={founders.find(f => f.name.includes('Shreyash'))?.discordUsername || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Shreyash') ? { ...f, discordUsername: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500" />
              <textarea placeholder="Description" value={founders.find(f => f.name.includes('Shreyash'))?.description || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Shreyash') ? { ...f, description: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} rows={3} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 md:col-span-2" />
            </div>
          </div>

          {/* Abhishek Editor */}
          <div className="mb-8 p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold mb-4 text-blue-400">Abhishek Gaur</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Role" value={founders.find(f => f.name.includes('Abhishek'))?.role || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Abhishek') ? { ...f, role: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500" />
              <input type="url" placeholder="Photo URL" value={founders.find(f => f.name.includes('Abhishek'))?.photoUrl || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Abhishek') ? { ...f, photoUrl: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500" />
              <input type="text" placeholder="Instagram Username" value={founders.find(f => f.name.includes('Abhishek'))?.instagramUsername || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Abhishek') ? { ...f, instagramUsername: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500" />
              <input type="text" placeholder="Discord Username" value={founders.find(f => f.name.includes('Abhishek'))?.discordUsername || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Abhishek') ? { ...f, discordUsername: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500" />
              <textarea placeholder="Description" value={founders.find(f => f.name.includes('Abhishek'))?.description || ''} onChange={(e) => {
                const updated = founders.map(f => f.name.includes('Abhishek') ? { ...f, description: e.target.value } : f);
                setFounders(updated);
                saveFounders(updated);
              }} rows={3} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 md:col-span-2" />
            </div>
          </div>
        </div>

        {/* Employees Editor */}
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 mt-8">
          <h2 className="text-2xl font-bold mb-6">Employees ({employees.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder="Name" value={newEmployee.name} onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="text" placeholder="Role" value={newEmployee.role} onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="url" placeholder="Photo URL" value={newEmployee.photoUrl} onChange={(e) => setNewEmployee({ ...newEmployee, photoUrl: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="text" placeholder="Instagram Username (optional)" value={newEmployee.instagramUsername || ''} onChange={(e) => setNewEmployee({ ...newEmployee, instagramUsername: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <input type="text" placeholder="Discord Username (optional)" value={newEmployee.discordUsername || ''} onChange={(e) => setNewEmployee({ ...newEmployee, discordUsername: e.target.value })} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <textarea placeholder="Description" value={newEmployee.description} onChange={(e) => setNewEmployee({ ...newEmployee, description: e.target.value })} rows={3} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500" />
            <div className="md:col-span-2">
              <button onClick={handleSaveEmployee} className="px-6 py-3 bg-green-500 hover:bg-green-400 text-white rounded-lg font-semibold transition-all duration-300">{editingEmployeeId ? 'Update Employee' : 'Add Employee'}</button>
            </div>
          </div>
          <div className="space-y-3">
            {employees.map(e => (
              <div key={e.id} className="flex items-start justify-between bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="flex items-center space-x-4">
                  <img src={e.photoUrl} alt={e.name} className="w-16 h-16 rounded-full object-cover border-2 border-gray-600" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  <div className="text-gray-300">
                    <div className="font-semibold text-white">{e.name} — {e.role}</div>
                    {e.instagramUsername && <div className="text-sm">@{e.instagramUsername}</div>}
                    {e.discordUsername && <div className="text-sm">Discord: {e.discordUsername}</div>}
                    <div className="text-sm">{e.description}</div>
                  </div>
                </div>
                <div className="space-x-2 ml-4">
                  <button onClick={() => handleEditEmployee(e.id)} className="px-3 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded">Edit</button>
                  <button onClick={() => handleDeleteEmployee(e.id)} className="px-3 py-2 bg-red-500 hover:bg-red-400 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 