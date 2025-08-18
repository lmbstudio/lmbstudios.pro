import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Shield, Eye, Lock, Database, Users, Globe } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  const privacyAnimation = useScrollAnimation(0.2);

  return (
    <div className="min-h-screen bg-black">
      <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div ref={privacyAnimation.ref} className="text-center mb-16">
            <div className={`flex justify-center mb-6 transition-all duration-1000 ${
              privacyAnimation.isVisible ? 'scale-100 rotate-0' : 'scale-75 rotate-12'
            }`}>
              <div className={`bg-green-500/20 p-4 rounded-full transition-all duration-500 ${
                privacyAnimation.isVisible ? 'scale-100' : 'scale-0'
              }`}>
                <Shield className="w-12 h-12 text-green-400" />
              </div>
            </div>
            
            <h1 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
              privacyAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
            }`}>
              Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Policy</span>
            </h1>
            <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
              privacyAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className={`text-sm text-gray-400 mt-4 transition-all duration-1000 delay-500 ${
              privacyAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          <div className={`space-y-12 transition-all duration-1000 delay-700 ${
            privacyAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            
            {/* Information We Collect */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Database className="w-8 h-8 text-green-400" />
                <h2 className="text-2xl font-bold text-white">Information We Collect</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Personal Information</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Name and contact information (email, phone number)</li>
                    <li>Company name and website (if provided)</li>
                    <li>Project requirements and specifications</li>
                    <li>Communication history and support requests</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Technical Information</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>IP address and browser information</li>
                    <li>Website usage data and analytics</li>
                    <li>Device information and cookies</li>
                    <li>Server logs and error reports</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Use Information */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Eye className="w-8 h-8 text-blue-400" />
                <h2 className="text-2xl font-bold text-white">How We Use Your Information</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>To provide and improve our web development services</li>
                  <li>To communicate with you about your projects</li>
                  <li>To send important updates and notifications</li>
                  <li>To provide customer support and technical assistance</li>
                  <li>To process payments and maintain financial records</li>
                  <li>To analyze website performance and user experience</li>
                  <li>To comply with legal obligations and regulations</li>
                </ul>
              </div>
            </div>

            {/* Information Sharing */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Users className="w-8 h-8 text-purple-400" />
                <h2 className="text-2xl font-bold text-white">Information Sharing</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Service Providers:</strong> With trusted third-party services for hosting, payment processing, and analytics</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
                  <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</li>
                  <li><strong>Consent:</strong> With your explicit permission for specific purposes</li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Lock className="w-8 h-8 text-red-400" />
                <h2 className="text-2xl font-bold text-white">Data Security</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <p>We implement industry-standard security measures to protect your information:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>SSL encryption for all data transmission</li>
                  <li>Secure servers with regular security updates</li>
                  <li>Access controls and authentication systems</li>
                  <li>Regular security audits and monitoring</li>
                  <li>Employee training on data protection</li>
                  <li>Backup and disaster recovery procedures</li>
                </ul>
              </div>
            </div>

            {/* Cookies and Tracking */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Globe className="w-8 h-8 text-yellow-400" />
                <h2 className="text-2xl font-bold text-white">Cookies and Tracking</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <p>We use cookies and similar technologies to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Remember your preferences and settings</li>
                  <li>Analyze website traffic and performance</li>
                  <li>Provide personalized content and recommendations</li>
                  <li>Improve user experience and functionality</li>
                </ul>
                <p className="mt-4">You can control cookie settings through your browser preferences. However, disabling cookies may affect website functionality.</p>
              </div>
            </div>

            {/* Your Rights */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Your Rights</h2>
              <div className="space-y-4 text-gray-300">
                <p>You have the following rights regarding your personal information:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                  <li><strong>Portability:</strong> Receive your data in a portable format</li>
                  <li><strong>Objection:</strong> Object to certain processing activities</li>
                  <li><strong>Withdrawal:</strong> Withdraw consent at any time</li>
                </ul>
                <p className="mt-4">To exercise these rights, contact us at <span className="text-green-400">infolmbstudio@gmail.com</span></p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Us</h2>
              <div className="space-y-4 text-gray-300">
                <p>If you have any questions about this Privacy Policy, please contact us:</p>
                <div className="space-y-2">
                  <p><strong>Email:</strong> <span className="text-green-400">infolmbstudio@gmail.com</span></p>
                  <p><strong>Phone:</strong> +91 9373594795</p>
                  <p><strong>WhatsApp:</strong> +91 9423083602</p>
                  <p><strong>Discord:</strong> Join our community for support</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy; 