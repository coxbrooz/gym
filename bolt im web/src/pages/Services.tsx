import { Link } from 'react-router-dom';
import { Megaphone, Target, Calendar, Users, Zap, Eye, CheckCircle, ArrowRight, Star, Award, Clock, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Megaphone,
      title: "Foot Soldier Marketing",
      description: "Consistent, cost-effective vehicle for ensuring products are consistently available at traditional trade with retail geo-mapping.",
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-50 to-red-50",
      features: [
        "Retail Geo-mapping using IM App",
        "Champion Listing for New Brands",
        "Trade Level Relationship Building",
        "Distribution Streamlining",
        "Real-time Opportunity Identification",
        "Traditional Trade Management"
      ],
      image: "/Assets/IM LOGO.PNG"
    },
    {
      icon: Target,
      title: "Demand Creation",
      description: "Drive up consumption numbers through customized solutions at points of purchase including sampling and activations.",
      color: "from-blue-500 to-indigo-500",
      bgColor: "from-blue-50 to-indigo-50",
      features: [
        "Sampling Campaigns",
        "Mall Activations",
        "In-bar Activations",
        "Salon Activations",
        "HoReCa Activations",
        "Street & Fuel Station Activations"
      ],
      image: "/Assets/Pictures-of-Fresh-sampling-5.png"
    },
    {
      icon: Calendar,
      title: "Events Management",
      description: "Unique event concepts to drive recall and leave lasting impressions through corporate launches and public concerts.",
      color: "from-emerald-500 to-teal-500",
      bgColor: "from-emerald-50 to-teal-50",
      features: [
        "Corporate Launches",
        "Product Launches",
        "Staff Launches",
        "Conferences Management",
        "Public Concerts",
        "Event Program Management"
      ],
      image: "/Assets/events-management-im-1024x683-1.png"
    },
    {
      icon: Users,
      title: "Mobile Experiences",
      description: "Originally Kenyan experiential marketing concept providing platform to engage mass market at scale with lower cost per contact.",
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50",
      features: [
        "Roadshow Management",
        "Fully Equipped Rigs",
        "Customized Rigs for Special Audiences",
        "Van-based Experiences",
        "Mass Market Engagement",
        "Vibrant Team Delivery"
      ],
      image: "/Assets/weetabix-van-uai-1405x937-1.png"
    },
    {
      icon: Zap,
      title: "Merchandising",
      description: "Strategic brand presentation at point of purchase through retail merchandisers and category management solutions.",
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      features: [
        "On-ground Retail Merchandisers",
        "Branded Free Standing Units",
        "Total Category Management",
        "Point of Purchase Optimization",
        "Brand Presentation Strategy",
        "Competitive Advantage Creation"
      ],
      image: "/Assets/IMG-20190512-WA0032.png"
    },
    {
      icon: Eye,
      title: "Visibility & POS Items",
      description: "Innovative POS ideas ensuring brands stay ahead through unique visibility solutions and strategic placement.",
      color: "from-rose-500 to-red-500",
      bgColor: "from-rose-50 to-red-50",
      features: [
        "POS Item Idealization",
        "Production Management",
        "Strategic Placement",
        "County Council Liaison",
        "Innovative POS Ideas",
        "Brand Visibility Enhancement"
      ],
      image: "/Assets/IMG-20190513-WA0017-1024x575-1.png"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Marketing Solutions</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive marketing and event management solutions designed to elevate consumer experience 
              and increase demand through innovative, data-driven strategies.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Award, label: "Data-Driven Results", color: "text-orange-600" },
              { icon: Clock, label: "Real-Time Solutions", color: "text-blue-600" },
              { icon: Shield, label: "Proven Strategies", color: "text-emerald-600" },
              { icon: Star, label: "Expert Tribe", color: "text-purple-600" }
            ].map((item, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                <item.icon className={`${item.color} mx-auto mb-3`} size={32} />
                <p className="font-semibold text-gray-900">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className={`bg-gradient-to-br ${service.bgColor} p-8 rounded-2xl shadow-lg border border-opacity-20 hover:shadow-2xl transition-all duration-300`}>
                    <div className={`bg-gradient-to-r ${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                      <service.icon className="text-white" size={32} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed text-lg">{service.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-gray-600">
                          <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={18} />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link 
                        to="/quote"
                        className={`bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all transform hover:scale-105 inline-flex items-center justify-center`}
                      >
                        Get Quote
                        <ArrowRight className="ml-2" size={18} />
                      </Link>
                      <Link 
                        to="/contact"
                        className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:border-orange-500 hover:text-orange-600 transition-all inline-flex items-center justify-center"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="relative">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                    <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                      <div className="flex items-center">
                        <div className="flex text-yellow-400 mr-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} size={16} fill="currentColor" />
                          ))}
                        </div>
                        <span className="text-gray-700 font-semibold">5.0 Rating</span>
                      </div>
                      <p className="text-gray-600 text-sm mt-1">Trusted by 1000+ clients</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Marketing Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strategic, innovative, and results-driven - here's how we elevate your brand experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Strategy & Planning",
                description: "We analyze your brand, target audience, and objectives to develop comprehensive marketing strategies.",
                icon: Target
              },
              {
                step: "02",
                title: "Campaign Development",
                description: "Our team creates innovative campaign concepts and provides detailed execution plans.",
                icon: Calendar
              },
              {
                step: "03",
                title: "Activation & Execution",
                description: "We deploy our field teams and mobile rigs to execute campaigns with precision and energy.",
                icon: Zap
              },
              {
                step: "04",
                title: "Results & Optimization",
                description: "Real-time monitoring, performance analysis, and continuous optimization for maximum impact.",
                icon: CheckCircle
              }
            ].map((process, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <process.icon className="text-white" size={28} />
                </div>
                <div className="text-3xl font-bold text-orange-600 mb-2">{process.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600 leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Elevate Your Brand?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Let's discuss your marketing needs and create meaningful consumer experiences together. 
            Get a campaign quote today and join major brands who trust Imprimatur.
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

export default Services;