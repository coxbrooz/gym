import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, ExternalLink, Filter, Star, Calendar, User } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'All Campaigns' },
    { id: 'fmcg', name: 'FMCG Brands' },
    { id: 'events', name: 'Events' },
    { id: 'activations', name: 'Activations' },
    { id: 'roadshows', name: 'Roadshows' },
    { id: 'sampling', name: 'Sampling' }
  ];

  const projects = [
    {
      id: 1,
      title: "Bidco Fresh Sampling Campaign",
      category: "sampling",
      client: "Bidco",
      year: "2024",
      description: "Product sampling campaign for Fresh brand including mall activations and consumer engagement.",
      image: "/assets 2/fresh.png",
      tags: ["Product Sampling", "Mall Activations", "Consumer Engagement"],
      rating: 5
    },
    {
      id: 2,
      title: "Bamburi Cement Roadshow",
      category: "roadshows",
      client: "Bamburi Cement",
      year: "2024",
      description: "Mobile experience campaign across Kenya showcasing cement products to trade and consumers.",
      image: "/assets 2/CEMENT.png",
      tags: ["Mobile Experience", "Trade Engagement", "Product Awareness"],
      rating: 5
    },
    {
      id: 3,
      title: "Telkom Kenya Brand Activation",
      category: "activations",
      client: "Telkom Kenya",
      year: "2024",
      description: "Strategic brand activation campaign to increase consumer awareness and service adoption.",
      image: "/assets 2/Telkom-Kenya-Logo.png",
      tags: ["Brand Activation", "Service Awareness", "Consumer Adoption"],
      rating: 5
    },
    {
      id: 4,
      title: "Weetabix Van Campaign",
      category: "roadshows",
      client: "Weetabix",
      year: "2023",
      description: "Customized van campaign for product sampling and brand awareness in targeted locations.",
      image: "/assets 2/weetabix.png",
      tags: ["Van Campaign", "Product Sampling", "Brand Awareness"],
      rating: 5
    },
    {
      id: 5,
      title: "KTN Demand Creation",
      category: "activations",
      client: "KTN",
      year: "2024",
      description: "Demand creation campaign to increase viewership and brand engagement across Kenya.",
      image: "/assets 2/ktn-logo.png",
      tags: ["Demand Creation", "Viewership Growth", "Brand Engagement"],
      rating: 5
    },
    {
      id: 6,
      title: "Philips Product Launch",
      category: "events",
      client: "Philips",
      year: "2024",
      description: "Product launch event management including venue setup, guest management and program coordination.",
      image: "/assets 2/philips-logo.png",
      tags: ["Product Launch", "Event Management", "Guest Coordination"],
      rating: 5
    },
    {
      id: 7,
      title: "PZ Cussons Merchandising",
      category: "fmcg",
      client: "PZ Cussons",
      year: "2023",
      description: "Retail merchandising campaign to optimize product placement and increase sales.",
      image: "/assets 2/pz-cussons.png",
      tags: ["Retail Merchandising", "Product Placement", "Sales Optimization"],
      rating: 5
    },
    {
      id: 8,
      title: "Nairobi County Events",
      category: "events",
      client: "Nairobi County",
      year: "2023",
      description: "Event management for county functions including setup, guest management and program coordination.",
      image: "/assets 2/nairobi-county-logo.png",
      tags: ["Event Management", "Government Events", "Public Functions"],
      rating: 5
    },
    {
      id: 9,
      title: "Indomie Sampling Campaign",
      category: "sampling",
      client: "Indomie",
      year: "2024",
      description: "Product sampling and consumer engagement campaign across major retail outlets.",
      image: "/assets 2/indomie-client-logo.png",
      tags: ["Product Sampling", "Retail Activation", "Consumer Engagement"],
      rating: 5
    },
    {
      id: 10,
      title: "Foster's Brand Experience",
      category: "activations",
      client: "Foster Clark's",
      year: "2023",
      description: "Brand activation campaign to increase product trial and consumer awareness.",
      image: "/Assets/foster-3-uai-768x768-1.jpg",
      tags: ["Brand Activation", "Product Trial", "Consumer Awareness"],
      rating: 5
    },
    {
      id: 11,
      title: "Henkel Product Launch",
      category: "events",
      client: "Henkel",
      year: "2024",
      description: "Product launch event management with trade partners and key stakeholders.",
      image: "/assets 2/henkel-logo.png",
      tags: ["Product Launch", "Trade Engagement", "Stakeholder Management"],
      rating: 5
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Success Stories</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover how we've helped major brands elevate consumer experience through 
              innovative marketing campaigns, activations, and event management solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-orange-600 mb-2">500+</div>
              <p className="text-gray-600 font-medium">Campaigns Executed</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-orange-600 mb-2">200+</div>
              <p className="text-gray-600 font-medium">Brand Partners</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-orange-600 mb-2">99%</div>
              <p className="text-gray-600 font-medium">Campaign Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                  activeFilter === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                <Filter className="inline mr-2" size={16} />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex justify-between items-center">
                      <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                        <Eye className="text-gray-700" size={20} />
                      </button>
                      <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                        <ExternalLink className="text-gray-700" size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <div className="flex items-center">
                        <Star className="text-yellow-400 mr-1" size={14} fill="currentColor" />
                        <span className="text-sm font-semibold text-gray-700">{project.rating}.0</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">
                      {categories.find(cat => cat.id === project.category)?.name}
                    </span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="mr-1" size={14} />
                      {project.year}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center text-gray-600 mb-3">
                    <User className="mr-2" size={16} />
                    <span className="text-sm">{project.client}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg">
                    View Project Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Client Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear what our clients say about working with Imprimatur
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "David Kimani",
                company: "TechCorp Solutions",
                project: "Brand Identity",
                text: "Imprimatur completely transformed our brand. Their attention to detail and creative vision exceeded our expectations.",
                rating: 5,
                image: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=150"
              },
              {
                name: "Sarah Wanjiku",
                company: "Natural Beauty Co.",
                project: "Packaging Design",
                text: "The packaging design they created perfectly captures our brand values. Sales have increased significantly since the rebrand.",
                rating: 5,
                image: "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=150"
              },
              {
                name: "James Mwangi",
                company: "Mountain Coffee Co.",
                project: "Product Packaging",
                text: "Professional service from start to finish. The team understood our vision and delivered beyond our expectations.",
                rating: 5,
                image: "https://images.pexels.com/photos/3760069/pexels-photo-3760069.jpeg?auto=compress&cs=tinysrgb&w=150"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 object-cover rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-orange-600 text-sm">{testimonial.company}</p>
                  </div>
                </div>
                
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-gray-600 mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                
                <div className="bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full inline-block">
                  <span className="text-sm font-medium text-gray-700">Project: {testimonial.project}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Brands Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Trusted by Leading Brands
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're proud to partner with some of Kenya's most recognized brands across various industries
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {[
              { name: "Bidco", logo: "/assets 2/bidco.png" },
              { name: "Bamburi Cement", logo: "/assets 2/CEMENT.png" },
              { name: "Telkom Kenya", logo: "/assets 2/Telkom-Kenya-Logo.png" },
              { name: "Weetabix", logo: "/assets 2/weetabix.png" },
              { name: "KTN", logo: "/assets 2/ktn-logo.png" },
              { name: "Philips", logo: "/assets 2/philips-logo.png" },
              { name: "PZ Cussons", logo: "/assets 2/pz-cussons.png" },
              { name: "Nairobi County", logo: "/assets 2/nairobi-county-logo.png" },
              { name: "Indomie", logo: "/assets 2/indomie-client-logo.png" },
              { name: "Henkel", logo: "/assets 2/henkel-logo.png" },
              { name: "Fresh", logo: "/assets 2/fresh.png" },
              { name: "SuperChunky", logo: "/assets 2/super-chunky.png" }
            ].map((brand, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 group">
                <img 
                  src={brand.logo} 
                  alt={brand.name}
                  className="w-full h-16 object-contain filter grayscale group-hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join our portfolio of successful campaigns. Let's work together to create 
            meaningful consumer experiences that drive demand for your brand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/quote"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg inline-flex items-center justify-center"
            >
              Start Your Campaign
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link 
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-orange-600 transition-all inline-flex items-center justify-center"
            >
              Discuss Your Strategy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;