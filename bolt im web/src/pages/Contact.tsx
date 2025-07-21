import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Calendar, Award } from 'lucide-react';
import { useApi } from '../hooks/useApi';

const Contact = () => {
  const { loading, error, submitContactForm } = useApi();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await submitContactForm(formData);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });
    } catch (err) {
      console.error('Form submission error:', err);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Get In <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ready to elevate your consumer experience? Contact our imaginative tribe today for a consultation 
              and discover how we can help increase your brand's consumer demand through innovative marketing solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <MessageCircle className="text-orange-600 mx-auto mb-4" size={40} />
              <h3 className="font-bold text-gray-900 mb-2">Quick Response</h3>
              <p className="text-gray-600">We respond to all inquiries within 2 hours during business hours</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Calendar className="text-orange-600 mx-auto mb-4" size={40} />
              <h3 className="font-bold text-gray-900 mb-2">Free Consultation</h3>
              <p className="text-gray-600">Schedule a free consultation to discuss your project needs</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Award className="text-orange-600 mx-auto mb-4" size={40} />
              <h3 className="font-bold text-gray-900 mb-2">Expert Advice</h3>
              <p className="text-gray-600">Get professional recommendations from our experienced team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Let's Create Your Campaign
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Whether you need foot soldier marketing, event management, or demand creation campaigns, 
                our tribe is here to help. Reach out to us through any of the channels below.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-4 mr-6 shadow-lg group-hover:scale-110 transition-transform">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">Call Us</h4>
                    <p className="text-gray-600 mb-1">Primary: +254 (0) 701 108911</p>
                    <p className="text-sm text-orange-600">Available Mon-Fri 8AM-5PM</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-full p-4 mr-6 shadow-lg group-hover:scale-110 transition-transform">
                    <MessageCircle className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">WhatsApp Chat</h4>
                    <p className="text-gray-600 mb-2">Get instant responses on WhatsApp</p>
                    <a
                      href="https://wa.me/254701108911?text=Hi%20Imprimatur!%20I'm%20interested%20in%20your%20marketing%20services.%20Could%20you%20please%20provide%20more%20information?"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition-colors shadow-lg"
                    >
                      <MessageCircle className="mr-2" size={16} />
                      Start WhatsApp Chat
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-4 mr-6 shadow-lg group-hover:scale-110 transition-transform">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">Email Us</h4>
                    <p className="text-gray-600 mb-1">General: info@im.co.ke</p>
                    <p className="text-sm text-orange-600">We respond within 2 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-4 mr-6 shadow-lg group-hover:scale-110 transition-transform">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">Visit Our Office</h4>
                    <p className="text-gray-600 mb-1">Hatheru Road, Lavington</p>
                    <p className="text-gray-600 mb-1">Nairobi, Kenya</p>
                    <p className="text-sm text-orange-600">Easy access location</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-4 mr-6 shadow-lg group-hover:scale-110 transition-transform">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">Business Hours</h4>
                    <p className="text-gray-600 mb-1">Monday - Friday: 8:00 AM - 5:00 PM</p>
                    <p className="text-sm text-orange-600">Campaign support available 24/7</p>
                  </div>
                </div>
              </div>
              
              {/* Google Map */}
              <div className="mt-12">
                <h4 className="font-bold text-gray-900 mb-4 text-xl">Find Us on the Map</h4>
                <div className="relative h-80 rounded-2xl shadow-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8015364487785!2d36.76847531475395!3d-1.2994068990637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1a6b7d1d5555%3A0x1234567890abcdef!2sHatheru%20Rd%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1642678901234!5m2!1sen!2ske"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Imprimatur Office Location - Hatheru Road, Lavington, Nairobi"
                    className="rounded-2xl"
                  ></iframe>
                  
                  {/* Map overlay with office info */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg max-w-xs">
                    <div className="flex items-center mb-2">
                      <MapPin className="text-orange-600 mr-2" size={20} />
                      <h5 className="font-bold text-gray-900">Imprimatur Office</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">Hatheru Road, Lavington</p>
                    <p className="text-sm text-gray-600 mb-2">Nairobi, Kenya</p>
                    <div className="flex items-center text-xs text-orange-600">
                      <Clock className="mr-1" size={14} />
                      <span>Mon-Fri: 8:00 AM - 5:00 PM</span>
                    </div>
                  </div>
                  
                  {/* Get directions button */}
                  <div className="absolute bottom-4 right-4">
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=Hatheru+Road,+Lavington,+Nairobi,+Kenya"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-700 transition-colors shadow-lg inline-flex items-center"
                    >
                      <MapPin className="mr-1" size={16} />
                      Get Directions
                    </a>
                  </div>
                </div>
                
                {/* Alternative map options */}
                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  <a
                    href="https://maps.apple.com/?q=Hatheru+Road,+Lavington,+Nairobi,+Kenya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-orange-600 text-sm underline"
                  >
                    Open in Apple Maps
                  </a>
                  <span className="text-gray-400">•</span>
                  <a
                    href="https://www.openstreetmap.org/search?query=Hatheru%20Road%2C%20Lavington%2C%20Nairobi%2C%20Kenya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-orange-600 text-sm underline"
                  >
                    View on OpenStreetMap
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-50 to-orange-50 p-8 lg:p-12 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                {isSubmitted && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6">
                    <p className="font-semibold">Thank you for contacting us!</p>
                    <p>We'll get back to you within 24 hours.</p>
                  </div>
                )}
                
                {error && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
                    <p className="font-semibold">Error:</p>
                    <p>{error}</p>
                  </div>
                )}
                
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white"
                      placeholder="+254 700 000 000"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white"
                    placeholder="Your Company Name"
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white"
                  >
                    <option value="">Select a service</option>
                    <option value="Foot Soldier Marketing">Foot Soldier Marketing</option>
                    <option value="Demand Creation">Demand Creation</option>
                    <option value="Events Management">Events Management</option>
                    <option value="Mobile Experiences">Mobile Experiences</option>
                    <option value="Merchandising">Merchandising</option>
                    <option value="Visibility & POS Items">Visibility & POS Items</option>
                    <option value="General Consultation">General Consultation</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white"
                    placeholder="Tell us about your marketing needs, campaign goals, target audience, or any specific requirements..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="mr-2" size={20} />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
                
                <p className="text-sm text-gray-600 text-center">
                  By submitting this form, you agree to our privacy policy. We'll respond within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quick answers to common questions about our services and processes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "What's your typical turnaround time?",
                answer: "Standard projects take 3-5 business days. Rush orders can be completed in 24-48 hours with express service."
              },
              {
                question: "Do you offer design services?",
                answer: "Yes! Our expert design team can create everything from logos to complete brand identities and marketing materials."
              },
              {
                question: "What file formats do you accept?",
                answer: "We accept PDF, AI, EPS, PSD, JPEG, PNG, and most common design file formats. We can also work with your existing brand guidelines."
              },
              {
                question: "Do you provide delivery services?",
                answer: "Yes, we offer delivery within Nairobi and shipping across Kenya. Express delivery options are available for urgent orders."
              },
              {
                question: "Can I see a proof before printing?",
                answer: "Absolutely! We provide digital proofs for all projects and can arrange physical proofs for large or critical orders."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept cash, bank transfers, M-Pesa, credit/debit cards, and can arrange payment terms for corporate clients."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all">
                <h4 className="font-bold text-gray-900 mb-3 text-lg">{faq.question}</h4>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/254701108911?text=Hi%20Imprimatur!%20I'm%20interested%20in%20your%20marketing%20services.%20Could%20you%20please%20provide%20more%20information?"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 animate-pulse hover:animate-none group"
          title="Chat with us on WhatsApp"
        >
          <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center animate-bounce">
            !
          </span>
        </a>
      </div>
    </div>
  );
};

export default Contact;