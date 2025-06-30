
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ready to transform your ideas into digital reality? Let's start the conversation.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-8 rounded-2xl border border-blue-500/20">
              <h3 className="text-2xl font-bold text-white mb-6">Why Choose CoxBrooz?</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400 mt-2"></div>
                  <p className="text-gray-300"><span className="text-blue-400 font-semibold">Fast Delivery:</span> Your project timeline is my priority</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-purple-400 mt-2"></div>
                  <p className="text-gray-300"><span className="text-purple-400 font-semibold">Quality Guaranteed:</span> Every project exceeds expectations</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-pink-400 mt-2"></div>
                  <p className="text-gray-300"><span className="text-pink-400 font-semibold">24/7 Support:</span> I'm here when you need me</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 mt-2"></div>
                  <p className="text-gray-300"><span className="text-green-400 font-semibold">Competitive Rates:</span> Premium quality at fair prices</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <a 
                href="mailto:coxbrooz099@gmail.com" 
                className="flex flex-col items-center space-y-4 group cursor-pointer transform transition-all duration-300 hover:scale-105 bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 hover:border-blue-500"
              >
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4 rounded-lg group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
                  <Mail className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-1">Email</p>
                  <p className="text-white font-medium group-hover:text-blue-400 transition-colors duration-300">
                    coxbrooz099@gmail.com
                  </p>
                </div>
              </a>

              <a 
                href="tel:+254743065715" 
                className="flex flex-col items-center space-y-4 group cursor-pointer transform transition-all duration-300 hover:scale-105 bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 hover:border-purple-500"
              >
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-lg group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all duration-300">
                  <Phone className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-1">Phone</p>
                  <p className="text-white font-medium group-hover:text-purple-400 transition-colors duration-300">
                    +254 743 065 715
                  </p>
                </div>
              </a>

              <a 
                href="https://maps.google.com/?q=Nairobi,Kenya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center space-y-4 group cursor-pointer transform transition-all duration-300 hover:scale-105 bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 hover:border-green-500"
              >
                <div className="bg-gradient-to-r from-green-500 to-teal-500 p-4 rounded-lg group-hover:shadow-lg group-hover:shadow-green-500/30 transition-all duration-300">
                  <MapPin className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-1">Location</p>
                  <p className="text-white font-medium group-hover:text-green-400 transition-colors duration-300">Nairobi, Kenya</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-8 rounded-2xl border border-blue-500/20 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Don't Wait - Your Competition Won't
            </h3>
            <p className="text-gray-300 text-lg mb-6">
              Every day you delay is a day your competitors get ahead. Let's turn your vision into reality, starting today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:coxbrooz099@gmail.com"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <Mail size={18} />
                <span>Email Me Now</span>
              </a>
              <a
                href="tel:+254743065715"
                className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
              >
                <Phone size={18} />
                <span>Call Direct</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
