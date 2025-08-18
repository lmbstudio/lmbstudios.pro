import React, { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { 
  MessageCircle, 
  Mail, 
  Instagram, 
  Send, 
  Copy, 
  CheckCircle, 
  AlertCircle,
  Phone,
  Building,
  Globe,
  User,
  FileText,
  X
} from 'lucide-react';

interface SupportOption {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  action: () => void;
}

const Contact: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    companyWebsite: '',
    email: '',
    phone: '',
    discordId: '',
    instagramId: '',
    reason: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  
  const contactAnimation = useScrollAnimation(0.2);

  // Anti-spam: Check localStorage for submission count
  const getSubmissionCount = () => {
    const today = new Date().toDateString();
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '{}');
    return submissions[today] || 0;
  };

  const incrementSubmissionCount = () => {
    const today = new Date().toDateString();
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '{}');
    submissions[today] = (submissions[today] || 0) + 1;
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
  };

  const canSubmit = getSubmissionCount() < 5;

  const supportOptions: SupportOption[] = [
    {
      id: 'quick',
      title: 'Quick Support',
      description: 'Fill out a form and we\'ll get back to you within 24 hours',
      icon: <MessageCircle className="w-8 h-8" />,
      color: 'from-green-400 to-blue-500',
      action: () => setSelectedOption('quick')
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp Support',
      description: 'Get instant support via WhatsApp',
      icon: <MessageCircle className="w-8 h-8" />,
      color: 'from-green-400 to-green-600',
      action: () => window.open('https://wa.me/9423083602', '_blank')
    },
    {
      id: 'instagram',
      title: 'Instagram Support',
      description: 'Follow us on Instagram for updates and support',
      icon: <Instagram className="w-8 h-8" />,
      color: 'from-pink-400 to-purple-600',
      action: () => window.open('https://instagram.com/lmbfounder', '_blank')
    },
    {
      id: 'discord',
      title: 'Discord Community',
      description: 'Join our Discord server for community support',
      icon: <MessageCircle className="w-8 h-8" />,
      color: 'from-blue-400 to-purple-600',
      action: () => window.open('https://discord.gg/TGUXdv9q9W', '_blank')
    },
    {
      id: 'email',
      title: 'Email Support',
      description: 'Send us an email directly',
      icon: <Mail className="w-8 h-8" />,
      color: 'from-blue-400 to-blue-600',
      action: () => setSelectedOption('email')
    }
  ];

  const handleQuickSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!canSubmit) {
      setSubmitError('You have reached the daily limit of 5 submissions. Please try again tomorrow.');
      return;
    }

    if (!formData.name || !formData.email || !formData.phone || !formData.reason) {
      setSubmitError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const webhookUrl = 'https://discord.com/api/webhooks/1401843252327616612/6woIihPbN_VLqNQdcaVJCYv8hcxLfKFu7adAFtinf1VZ0XNsKPl4w2P8LOhIlw7SqorB';
      
      const embed = {
        title: '🎯 New Support Request',
        color: 0x00ff00,
        fields: [
          {
            name: '👤 Name',
            value: formData.name,
            inline: true
          },
          {
            name: '📧 Email',
            value: formData.email,
            inline: true
          },
          {
            name: '📱 Phone',
            value: formData.phone,
            inline: true
          },
          {
            name: '🏢 Company Name',
            value: formData.companyName || 'Not provided',
            inline: true
          },
          {
            name: '🌐 Company Website',
            value: formData.companyWebsite || 'Not provided',
            inline: true
          },
          {
            name: '🎮 Discord ID',
            value: formData.discordId || 'Not provided',
            inline: true
          },
          {
            name: '📸 Instagram ID',
            value: formData.instagramId || 'Not provided',
            inline: true
          },
          {
            name: '❓ Reason/Query',
            value: formData.reason,
            inline: false
          }
        ],
        timestamp: new Date().toISOString(),
        footer: {
          text: 'Contact Form Submission'
        }
      };

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          embeds: [embed]
        })
      });

      if (response.ok) {
        incrementSubmissionCount();
        setSubmitSuccess(true);
        setFormData({
          name: '',
          companyName: '',
          companyWebsite: '',
          email: '',
          phone: '',
          discordId: '',
          instagramId: '',
          reason: ''
        });
        setTimeout(() => {
          setSubmitSuccess(false);
          setSelectedOption(null);
        }, 3000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      setSubmitError('Failed to send your message. Please try again or use another contact method.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('infolmbstudio@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (submitError) setSubmitError('');
  };

  return (
    <div className="min-h-screen bg-black">
      <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div ref={contactAnimation.ref} className="text-center mb-16">
            <h1 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
              contactAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
            }`}>
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Touch</span>
            </h1>
            <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
              contactAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              Choose your preferred way to contact us. We're here to help with any questions or support you need.
            </p>
          </div>

          {/* Support Options Grid */}
          <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 transition-all duration-1000 delay-500 ${
            contactAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            {supportOptions.map((option, index) => (
              <div
                key={option.id}
                className={`bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-green-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 cursor-pointer group ${
                  selectedOption === option.id ? 'border-green-500 bg-green-500/10' : ''
                }`}
                onClick={option.action}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${option.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {option.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                  {option.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {option.description}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Support Form */}
          {selectedOption === 'quick' && (
            <div className={`max-w-2xl mx-auto transition-all duration-500 ${
              contactAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Quick Support Form</h2>
                  <button
                    onClick={() => setSelectedOption(null)}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {!canSubmit && (
                  <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                    <div className="flex items-center space-x-2 text-red-400">
                      <AlertCircle className="w-5 h-5" />
                      <span className="font-semibold">Daily Limit Reached</span>
                    </div>
                    <p className="text-red-300 text-sm mt-1">
                      You have reached the daily limit of 5 submissions. Please try again tomorrow or use another contact method.
                    </p>
                  </div>
                )}

                {submitSuccess && (
                  <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
                    <div className="flex items-center space-x-2 text-green-400">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-semibold">Message Sent Successfully!</span>
                    </div>
                    <p className="text-green-300 text-sm mt-1">
                      We'll get back to you within 24 hours.
                    </p>
                  </div>
                )}

                {submitError && (
                  <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                    <div className="flex items-center space-x-2 text-red-400">
                      <AlertCircle className="w-5 h-5" />
                      <span className="font-semibold">Error</span>
                    </div>
                    <p className="text-red-300 text-sm mt-1">{submitError}</p>
                  </div>
                )}

                <form onSubmit={handleQuickSupportSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <User className="w-4 h-4 inline mr-2" />
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <Building className="w-4 h-4 inline mr-2" />
                        Company Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange('companyName', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <Globe className="w-4 h-4 inline mr-2" />
                        Company Website (Optional)
                      </label>
                      <input
                        type="url"
                        value={formData.companyWebsite}
                        onChange={(e) => handleInputChange('companyWebsite', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
                        placeholder="https://example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
                        required
                      />
                    </div>

                    <div>
                                             <label className="block text-sm font-medium text-gray-300 mb-2">
                         <MessageCircle className="w-4 h-4 inline mr-2" />
                         Discord ID (Optional)
                       </label>
                      <input
                        type="text"
                        value={formData.discordId}
                        onChange={(e) => handleInputChange('discordId', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
                        placeholder="username#1234"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <Instagram className="w-4 h-4 inline mr-2" />
                        Instagram ID (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.instagramId}
                        onChange={(e) => handleInputChange('instagramId', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
                        placeholder="@username"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <FileText className="w-4 h-4 inline mr-2" />
                      Reason for Support / Product Query *
                    </label>
                    <textarea
                      value={formData.reason}
                      onChange={(e) => handleInputChange('reason', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white resize-none"
                      placeholder="Tell us about your project, questions, or what you'd like to discuss..."
                      required
                    />
                  </div>

                  <div className="flex justify-end space-x-4">
                    <button
                      type="button"
                      onClick={() => setSelectedOption(null)}
                      className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-all duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !canSubmit}
                      className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                        isSubmitting || !canSubmit
                          ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 text-white hover:scale-105'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Email Support */}
          {selectedOption === 'email' && (
            <div className={`max-w-md mx-auto text-center transition-all duration-500 ${
              contactAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Email Support</h2>
                  <button
                    onClick={() => setSelectedOption(null)}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="mb-6">
                  <Mail className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                  <p className="text-gray-300 mb-4">
                    Send us an email at:
                  </p>
                                     <div className="bg-gray-700 rounded-lg p-4 mb-4">
                     <code className="text-green-400 font-mono text-lg">infolmbstudio@gmail.com</code>
                   </div>
                  <button
                    onClick={copyEmail}
                    className="bg-blue-500 hover:bg-blue-400 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 mx-auto"
                  >
                    {emailCopied ? (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Daily Limit Info */}
          <div className={`text-center mt-8 transition-all duration-1000 delay-700 ${
            contactAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <p className="text-gray-400 text-sm">
              Quick Support submissions: {getSubmissionCount()}/5 per day
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact; 