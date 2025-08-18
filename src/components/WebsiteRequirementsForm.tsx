import React, { useState, useRef } from 'react';
import { 
  Upload, 
  X, 
  Palette, 
  Globe, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  Send,
  Building,
  User,
  Mail,
  Phone,
  MessageCircle,
  Instagram,
  Star
} from 'lucide-react';

interface WebsiteRequirementsFormProps {
  selectedPlan: string;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  websiteType: string;
  cmsPreference: string;
  colorTheme: string;
  designStyle: string;
  targetAudience: string;
  mainFeatures: string[];
  homepageContent: string;
  referenceWebsites: string;
  designNotes: string;
  timeline: string;
  budget: string;
  specialRequirements: string;
  referenceImages: File[];
}

const WebsiteRequirementsForm: React.FC<WebsiteRequirementsFormProps> = ({
  selectedPlan,
  onClose,
  onSubmit
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    websiteType: '',
    cmsPreference: '',
    colorTheme: '',
    designStyle: '',
    targetAudience: '',
    mainFeatures: [],
    homepageContent: '',
    referenceWebsites: '',
    designNotes: '',
    timeline: '',
    budget: '',
    specialRequirements: '',
    referenceImages: []
  });

  const websiteTypes = [
    'Personal Portfolio', 'Business Website', 'E-commerce Store', 
    'Blog/News Site', 'Educational Platform', 'Other'
  ];

  const cmsOptions = [
    'WordPress', 'Custom CMS', 'No CMS (Static Site)', 
    'Shopify (for E-commerce)', 'Other'
  ];

  const designStyles = [
    'Modern & Minimalist', 'Corporate & Professional', 'Creative & Artistic',
    'Elegant & Luxury', 'Playful & Fun', 'Tech & Futuristic', 'Other'
  ];

  const featureOptions = [
    'Contact Forms', 'Newsletter Signup', 'Blog/News Section', 'Portfolio Gallery',
    'Testimonials', 'Social Media Integration', 'Search Functionality', 'Payment Integration'
  ];

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (submitError) setSubmitError('');
  };

  const handleFeatureToggle = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      mainFeatures: prev.mainFeatures.includes(feature)
        ? prev.mainFeatures.filter(f => f !== feature)
        : [...prev.mainFeatures, feature]
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setFormData(prev => ({
      ...prev,
      referenceImages: [...prev.referenceImages, ...files]
    }));
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      referenceImages: prev.referenceImages.filter((_, i) => i !== index)
    }));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1: return !!(formData.name && formData.email && formData.phone);
      case 2: return !!(formData.websiteType && formData.cmsPreference && formData.colorTheme);
      case 3: return !!(formData.homepageContent && formData.targetAudience);
      case 4: return true;
      case 5: return !!(formData.timeline && formData.budget);
      default: return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    } else {
      setSubmitError('Please fill in all required fields before proceeding.');
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) {
      setSubmitError('Please fill in all required fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const webhookUrl = 'https://discord.com/api/webhooks/1401843252327616612/6woIihPbN_VLqNQdcaVJCYv8hcxLfKFu7adAFtinf1VZ0XNsKPl4w2P8LOhIlw7SqorB';
      
      const embed = {
        title: '🎯 New Website Requirements Submission',
        color: 0x00ff00,
        fields: [
          { name: '📦 Selected Plan', value: selectedPlan, inline: true },
          { name: '👤 Name', value: formData.name, inline: true },
          { name: '📧 Email', value: formData.email, inline: true },
          { name: '🌐 Website Type', value: formData.websiteType, inline: true },
          { name: '🎨 CMS Preference', value: formData.cmsPreference, inline: true },
          { name: '🎨 Color Theme', value: formData.colorTheme, inline: true },
          { name: '🎯 Target Audience', value: formData.targetAudience, inline: true },
          { name: '⚡ Main Features', value: formData.mainFeatures.join(', ') || 'None specified', inline: false },
          { name: '📄 Homepage Content', value: formData.homepageContent.substring(0, 100) + '...', inline: false },
          { name: '⏰ Timeline', value: formData.timeline, inline: true },
          { name: '💰 Budget', value: formData.budget, inline: true },
          { name: '📸 Reference Images', value: formData.referenceImages.length > 0 ? `${formData.referenceImages.length} images uploaded` : 'No images', inline: true }
        ],
        timestamp: new Date().toISOString(),
        footer: { text: 'Website Requirements Form Submission' }
      };

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ embeds: [embed] })
      });

      if (response.ok) {
        setSubmitSuccess(true);
        onSubmit(formData);
        setTimeout(() => onClose(), 3000);
      } else {
        throw new Error('Failed to submit requirements');
      }
    } catch (error) {
      setSubmitError('Failed to submit your requirements. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Basic Information</h3>
        <p className="text-gray-300">Let's start with your contact details</p>
      </div>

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
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Website Requirements</h3>
        <p className="text-gray-300">Tell us about your website needs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Globe className="w-4 h-4 inline mr-2" />
            Website Type *
          </label>
          <select
            value={formData.websiteType}
            onChange={(e) => handleInputChange('websiteType', e.target.value)}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
            required
          >
            <option value="">Select website type</option>
            {websiteTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <FileText className="w-4 h-4 inline mr-2" />
            CMS Preference *
          </label>
          <select
            value={formData.cmsPreference}
            onChange={(e) => handleInputChange('cmsPreference', e.target.value)}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
            required
          >
            <option value="">Select CMS preference</option>
            {cmsOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Palette className="w-4 h-4 inline mr-2" />
            Color Theme *
          </label>
          <input
            type="text"
            value={formData.colorTheme}
            onChange={(e) => handleInputChange('colorTheme', e.target.value)}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
            placeholder="e.g., Blue and white, Dark theme, etc."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Palette className="w-4 h-4 inline mr-2" />
            Design Style *
          </label>
          <select
            value={formData.designStyle}
            onChange={(e) => handleInputChange('designStyle', e.target.value)}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
            required
          >
            <option value="">Select design style</option>
            {designStyles.map(style => (
              <option key={style} value={style}>{style}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            🎯 Target Audience
          </label>
          <textarea
            value={formData.targetAudience}
            onChange={(e) => handleInputChange('targetAudience', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white resize-none"
            placeholder="Describe your target audience (age, interests, profession, etc.)"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            ⚡ Main Features Required
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {featureOptions.map(feature => (
              <label key={feature} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.mainFeatures.includes(feature)}
                  onChange={() => handleFeatureToggle(feature)}
                  className="w-4 h-4 text-green-500 bg-gray-700 border-gray-600 rounded focus:ring-green-500"
                />
                <span className="text-gray-300 text-sm">{feature}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Content & Design</h3>
        <p className="text-gray-300">Tell us about your content and design preferences</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            🏠 Homepage Content *
          </label>
          <textarea
            value={formData.homepageContent}
            onChange={(e) => handleInputChange('homepageContent', e.target.value)}
            rows={4}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white resize-none"
            placeholder="What should be on your homepage? (hero section, about summary, services overview, etc.)"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            🌐 Reference Websites
          </label>
          <textarea
            value={formData.referenceWebsites}
            onChange={(e) => handleInputChange('referenceWebsites', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white resize-none"
            placeholder="List any websites you like the design of (provide URLs)"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            📝 Design Notes
          </label>
          <textarea
            value={formData.designNotes}
            onChange={(e) => handleInputChange('designNotes', e.target.value)}
            rows={4}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white resize-none"
            placeholder="Any specific design preferences, layout ideas, or visual elements you want?"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            📸 Reference Images
          </label>
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 mx-auto"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Images</span>
            </button>
            <p className="text-gray-400 text-sm mt-2">
              Upload reference images, logos, or design inspirations
            </p>
          </div>

          {formData.referenceImages.length > 0 && (
            <div className="mt-4 space-y-2">
              {formData.referenceImages.map((file, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
                  <span className="text-gray-300 text-sm">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Timeline & Budget</h3>
        <p className="text-gray-300">Final details for your project</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            ⏰ Timeline *
          </label>
          <select
            value={formData.timeline}
            onChange={(e) => handleInputChange('timeline', e.target.value)}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
            required
          >
            <option value="">Select timeline</option>
            <option value="1-2 weeks">1-2 weeks</option>
            <option value="2-4 weeks">2-4 weeks</option>
            <option value="1-2 months">1-2 months</option>
            <option value="2-3 months">2-3 months</option>
            <option value="3+ months">3+ months</option>
            <option value="No rush">No rush</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            💰 Budget Range *
          </label>
          <select
            value={formData.budget}
            onChange={(e) => handleInputChange('budget', e.target.value)}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white"
            required
          >
            <option value="">Select budget range</option>
            <option value="₹5,000 - ₹10,000">₹5,000 - ₹10,000</option>
            <option value="₹10,000 - ₹25,000">₹10,000 - ₹25,000</option>
            <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
            <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
            <option value="₹1,00,000+">₹1,00,000+</option>
            <option value="To be discussed">To be discussed</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          🎯 Special Requirements
        </label>
        <textarea
          value={formData.specialRequirements}
          onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 text-white resize-none"
          placeholder="Any special requirements, integrations, or specific needs for your project..."
        />
      </div>

      {/* Payment Information */}
      <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
        <div className="text-center">
          <h4 className="text-lg font-bold text-white mb-4">Payment Information</h4>
          <div className="flex items-center justify-center text-gray-300 mb-2">
            <Star className="w-5 h-5 text-yellow-400 mr-2" />
            <span className="font-semibold">UPI ID for Payment</span>
          </div>
          <div className="text-green-400 font-mono text-xl mb-2">
            9373594795@yesfam
          </div>
          <div className="text-gray-400 text-sm">
            Send payment to this UPI ID and share the screenshot for confirmation
          </div>
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      default: return renderStep1();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 rounded-t-2xl p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Website Requirements Form</h2>
              <p className="text-gray-300 text-sm">Selected Plan: {selectedPlan}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Step {currentStep} of 4</span>
              <span>{Math.round((currentStep / 4) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitSuccess && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
              <div className="flex items-center space-x-2 text-green-400">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Requirements Submitted Successfully!</span>
              </div>
              <p className="text-green-300 text-sm mt-1">
                We'll review your requirements and get back to you within 24 hours.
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

          {renderStepContent()}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-700">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                currentStep === 1
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-700 hover:bg-gray-600 text-white'
              }`}
            >
              Previous
            </button>

            <div className="flex space-x-4">
              {currentStep < 4 ? (
                <button
                  onClick={nextStep}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                    isSubmitting
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 text-white hover:scale-105'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Requirements</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebsiteRequirementsForm;
