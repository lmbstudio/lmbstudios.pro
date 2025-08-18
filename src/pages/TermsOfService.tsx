import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { FileText, Scale, Handshake, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const TermsOfService: React.FC = () => {
  const termsAnimation = useScrollAnimation(0.2);

  return (
    <div className="min-h-screen bg-black">
      <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div ref={termsAnimation.ref} className="text-center mb-16">
            <div className={`flex justify-center mb-6 transition-all duration-1000 ${
              termsAnimation.isVisible ? 'scale-100 rotate-0' : 'scale-75 rotate-12'
            }`}>
              <div className={`bg-blue-500/20 p-4 rounded-full transition-all duration-500 ${
                termsAnimation.isVisible ? 'scale-100' : 'scale-0'
              }`}>
                <FileText className="w-12 h-12 text-blue-400" />
              </div>
            </div>
            
            <h1 className={`text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
              termsAnimation.isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
            }`}>
              Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Service</span>
            </h1>
            <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
              termsAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              Please read these terms carefully before using our services.
            </p>
            <p className={`text-sm text-gray-400 mt-4 transition-all duration-1000 delay-500 ${
              termsAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          <div className={`space-y-12 transition-all duration-1000 delay-700 ${
            termsAnimation.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            
            {/* Acceptance of Terms */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <CheckCircle className="w-8 h-8 text-green-400" />
                <h2 className="text-2xl font-bold text-white">Acceptance of Terms</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <p>By accessing and using LMB Studio's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
                <p>These terms apply to all visitors, users, and others who access or use our services.</p>
              </div>
            </div>

            {/* Services Description */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Services Description</h2>
              <div className="space-y-4 text-gray-300">
                <p>LMB Studio provides the following services:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Custom website design and development</li>
                  <li>E-commerce website solutions</li>
                  <li>Web hosting and domain services</li>
                  <li>UI/UX design and consultation</li>
                  <li>Website maintenance and support</li>
                  <li>Performance optimization and SEO</li>
                  <li>Technical consultation and training</li>
                </ul>
              </div>
            </div>

            {/* Payment Terms */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Scale className="w-8 h-8 text-yellow-400" />
                <h2 className="text-2xl font-bold text-white">Payment Terms</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Payment Schedule</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>50% upfront payment required to begin work</li>
                    <li>Remaining 50% due upon project completion</li>
                    <li>Hosting fees billed monthly or annually</li>
                    <li>Additional services billed as incurred</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Payment Methods</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>UPI: 9373594795@yesfam</li>
                    <li>Bank transfers</li>
                    <li>Digital wallets</li>
                    <li>Other methods as agreed upon</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Late Payments</h3>
                  <p>Late payments may result in service suspension and additional fees. We reserve the right to charge interest on overdue amounts.</p>
                </div>
              </div>
            </div>

            {/* Project Terms */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Clock className="w-8 h-8 text-blue-400" />
                <h2 className="text-2xl font-bold text-white">Project Terms</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Timeline and Deliverables</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Project timelines will be agreed upon before work begins</li>
                    <li>Delays caused by client feedback may extend timelines</li>
                    <li>Rush projects may incur additional fees</li>
                    <li>Final deliverables include source code and documentation</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Revisions</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Unlimited revisions during development phase</li>
                    <li>Major changes after approval may incur additional costs</li>
                    <li>Post-launch changes billed separately</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Client Responsibilities</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Provide timely feedback and approvals</li>
                    <li>Supply necessary content and materials</li>
                    <li>Maintain communication throughout the project</li>
                    <li>Test and approve deliverables</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Intellectual Property</h2>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Ownership</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Client owns final deliverables upon full payment</li>
                    <li>LMB Studio retains rights to portfolio display</li>
                    <li>Third-party assets subject to their respective licenses</li>
                    <li>Custom code ownership transfers to client</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Portfolio Rights</h3>
                  <p>We reserve the right to display completed work in our portfolio and marketing materials unless otherwise agreed in writing.</p>
                </div>
              </div>
            </div>

            {/* Warranty and Support */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <Handshake className="w-8 h-8 text-green-400" />
                <h2 className="text-2xl font-bold text-white">Warranty and Support</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Warranty</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>30-day warranty on all deliverables</li>
                    <li>Free bug fixes for issues caused by our code</li>
                    <li>Compatibility with specified browsers and devices</li>
                    <li>Performance optimization as agreed</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Support</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>3 months free support after launch</li>
                    <li>Extended support plans available</li>
                    <li>Emergency support for critical issues</li>
                    <li>Training and documentation provided</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <AlertTriangle className="w-8 h-8 text-red-400" />
                <h2 className="text-2xl font-bold text-white">Limitation of Liability</h2>
              </div>
              <div className="space-y-4 text-gray-300">
                <p>LMB Studio's liability is limited to the amount paid for services. We are not liable for:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Indirect, incidental, or consequential damages</li>
                  <li>Loss of profits or business opportunities</li>
                  <li>Data loss or security breaches</li>
                  <li>Third-party service interruptions</li>
                  <li>Client's failure to maintain backups</li>
                </ul>
              </div>
            </div>

            {/* Termination */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Termination</h2>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Termination by Client</h3>
                  <p>Clients may terminate services with written notice. Partial refunds may be provided for incomplete work.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Termination by LMB Studio</h3>
                  <p>We may terminate services for non-payment, breach of terms, or other reasonable causes with written notice.</p>
                </div>
              </div>
            </div>

            {/* Governing Law */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Governing Law</h2>
              <div className="space-y-4 text-gray-300">
                <p>These terms are governed by the laws of India. Any disputes will be resolved through arbitration or mediation before legal proceedings.</p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
              <div className="space-y-4 text-gray-300">
                <p>For questions about these Terms of Service, please contact us:</p>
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

export default TermsOfService; 