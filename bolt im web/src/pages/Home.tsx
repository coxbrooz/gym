import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Megaphone, Users, Calendar, Award, Star, Target, Zap, Heart, Play, TrendingUp, Clock, Shield } from 'lucide-react';
import LazyImage from '../components/LazyImage';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100/30 to-red-100/30"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-20 h-20 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-red-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-pink-200 rounded-full opacity-20 animate-pulse delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full text-orange-600 font-semibold mb-8 shadow-lg animate-bounce">
                <Award className="mr-2" size={20} />
                WE ARE A TRIBE - AN IMAGINATIVE TRIBE
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                ELEVATING THE
                <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent block">
                  CONSUMER EXPERIENCE
                </span>
                Through Marketing
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed">
                We leverage data insights to inform meaningful consumer products & services, 
                enabling last mile product awareness and availability to increase consumer demand.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link 
                  to="/quote"
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg inline-flex items-center justify-center group"
                >
                  Start Your Campaign
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link 
                  to="/portfolio"
                  className="border-2 border-orange-500 text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-50 transition-all inline-flex items-center justify-center group"
                >
                  <Play className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                  View Our Work
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 text-center">
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                  <div className="text-2xl font-bold text-orange-600">500+</div>
                  <div className="text-gray-600 text-sm">Road Shows</div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                  <div className="text-2xl font-bold text-orange-600">1000+</div>
                  <div className="text-gray-600 text-sm">Activations</div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                  <div className="text-2xl font-bold text-orange-600">200+</div>
                  <div className="text-gray-600 text-sm">Events</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white p-8 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <LazyImage 
                  src="/Assets/events-management-im-1024x683-1.png" 
                  alt="Professional Marketing Services - Event Management and Brand Activation"
                  className="w-full h-80 object-cover rounded-2xl"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-full shadow-lg animate-pulse">
                  <Megaphone size={24} />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center">
                  <div className="flex text-yellow-400 mr-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-gray-600 font-semibold">5.0 Rating</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">Trusted by major brands</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Marketing Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive marketing and event management solutions tailored to elevate your brand and increase consumer demand
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Megaphone,
                title: "Foot Soldier Marketing",
                description: "Consistent, cost-effective vehicle for ensuring products are available at traditional trade with retail geo-mapping.",
                color: "from-orange-500 to-red-500",
                bgColor: "from-orange-50 to-red-50",
                features: ["Retail Geo-mapping", "Champion Listing", "Trade Relationships"]
              },
              {
                icon: Target,
                title: "Demand Creation",
                description: "Drive up consumption numbers through customized solutions at points of purchase and strategic activations.",
                color: "from-blue-500 to-indigo-500",
                bgColor: "from-blue-50 to-indigo-50",
                features: ["Sampling Campaigns", "Mall Activations", "Street Activations"]
              },
              {
                icon: Calendar,
                title: "Events Management",
                description: "Unique event concepts for lasting brand impressions through corporate launches, conferences, and public concerts.",
                color: "from-emerald-500 to-teal-500",
                bgColor: "from-emerald-50 to-teal-50",
                features: ["Corporate Launches", "Product Launches", "Public Concerts"]
              },
              {
                icon: Users,
                title: "Mobile Experiences",
                description: "Roadshows and mobile experiences providing platform to engage mass market at scale and lower cost per contact.",
                color: "from-purple-500 to-pink-500",
                bgColor: "from-purple-50 to-pink-50",
                features: ["Roadshows", "Mobile Rigs", "Mass Market Engagement"]
              },
              {
                icon: Zap,
                title: "Merchandising",
                description: "Strategic brand presentation at point of purchase through retail merchandisers and branded units.",
                color: "from-yellow-500 to-orange-500",
                bgColor: "from-yellow-50 to-orange-50",
                features: ["Retail Merchandising", "Free Standing Units", "Category Management"]
              },
              {
                icon: Heart,
                title: "Visibility & POS",
                description: "Innovative POS ideas and placement to ensure brands stay ahead in the visibility game.",
                color: "from-rose-500 to-red-500",
                bgColor: "from-rose-50 to-red-50",
                features: ["POS Design", "Production", "Strategic Placement"]
              }
            ].map((service, index) => (
              <div key={index} className={`bg-gradient-to-br ${service.bgColor} p-8 rounded-2xl shadow-lg border border-opacity-20 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group`}>
                <div className={`bg-gradient-to-r ${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <service.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="text-green-500 mr-2 flex-shrink-0" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/services"
                  className="text-orange-600 font-semibold hover:text-orange-700 inline-flex items-center group-hover:translate-x-1 transition-transform"
                >
                  Learn More <ArrowRight className="ml-1" size={16} />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/services"
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
            >
              View All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose Imprimatur?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We are an imaginative tribe that enables last mile product awareness and availability 
                to increase consumer demand through data-driven insights and innovative marketing solutions.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    icon: Shield,
                    title: "Data-Driven Insights",
                    description: "We leverage data insights to inform meaningful consumer products and services."
                  },
                  {
                    icon: Clock,
                    title: "Last Mile Focus",
                    description: "Specialized in last mile product awareness and availability to increase consumer demand."
                  },
                  {
                    icon: TrendingUp,
                    title: "Proven Results",
                    description: "Track record of successful campaigns with major brands across various industries."
                  },
                  {
                    icon: Users,
                    title: "Imaginative Tribe",
                    description: "Creative team of marketing professionals dedicated to innovative solutions."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start group">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-3 mr-4 mt-1 group-hover:scale-110 transition-transform shadow-lg">
                      <item.icon className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <Link 
                  to="/about"
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
                >
                  Learn More About Us
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                    <LazyImage 
                      src="/Assets/Good-Governance-Festival-2016-01-30-799-PROFILE-1024x683-1.png" 
                      alt="Event Management - Good Governance Festival"
                      className="w-full h-32 object-cover rounded-xl mb-4"
                    />
                    <h4 className="font-semibold text-gray-900">Event Management</h4>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                    <LazyImage 
                      src="/Assets/Pictures-of-Fresh-sampling-5.png" 
                      alt="Product Sampling - Fresh Product Activation"
                      className="w-full h-32 object-cover rounded-xl mb-4"
                    />
                    <h4 className="font-semibold text-gray-900">Product Sampling</h4>
                  </div>
                </div>
                <div className="space-y-6 mt-12">
                  <div className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                    <LazyImage 
                      src="/Assets/IMG-20190512-WA0032.png" 
                      alt="Brand Activation - On-ground Marketing Campaign"
                      className="w-full h-32 object-cover rounded-xl mb-4"
                    />
                    <h4 className="font-semibold text-gray-900">Brand Activation</h4>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                    <LazyImage 
                      src="/Assets/IMG-20190513-WA0017-1024x575-1.png" 
                      alt="Marketing Support - Campaign Execution"
                      className="w-full h-32 object-cover rounded-xl mb-4"
                    />
                    <h4 className="font-semibold text-gray-900">Marketing Support</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Elevate Your Brand?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join major brands who trust Imprimatur for their marketing and event management needs. 
            Let's create meaningful consumer experiences together!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/quote"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg inline-flex items-center justify-center"
            >
              Get Campaign Quote
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link 
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-orange-600 transition-all inline-flex items-center justify-center"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;