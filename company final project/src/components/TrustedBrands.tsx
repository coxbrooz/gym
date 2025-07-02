
import { Star, Award, Users, TrendingUp, Shield, Handshake } from "lucide-react";
import styles from "./TrustedBrands.module.css";

const trustedBrands = [
  {
    name: "Bamburi Cement",
    logo: "/lovable-uploads/89227393-c6cd-4578-86d1-df24db007f83.png",
    description: "Leading cement manufacturer",
    category: "Construction"
  },
  {
    name: "BIDCO Africa",
    logo: "/lovable-uploads/4b83ede1-15d7-4438-b391-6774fd6242ba.png",
    description: "Consumer goods company",
    category: "FMCG"
  },
  {
    name: "BIDCORO",
    logo: "/lovable-uploads/53beb69c-ce82-4cc4-9cc9-93aff3b84df4.png",
    description: "Refresh and delight",
    category: "Beverages"
  },
  {
    name: "Binastore",
    logo: "/lovable-uploads/20b5f1e5-65da-4fed-a7c4-62ed6a0e2121.png",
    description: "Building solutions partner",
    category: "Retail"
  },
  {
    name: "Quality Cement",
    logo: "/lovable-uploads/8b4cf91e-7865-4be4-93f1-89475e038f7f.png",
    description: "Premium building materials",
    category: "Construction"
  },
  {
    name: "Chewy Gum",
    logo: "/lovable-uploads/6af08ea0-f4d1-4a2c-bfd2-76b4be57bc24.png",
    description: "Delicious confectionery",
    category: "Food & Beverages"
  },
  {
    name: "EACC",
    logo: "/lovable-uploads/cd57d123-0e8c-4cd3-ac26-f29eec532692.png",
    description: "Ethics & Anti-Corruption",
    category: "Government"
  },
  {
    name: "Fresh Products",
    logo: "/lovable-uploads/5bfdeab1-c4dd-4b6e-b365-920ca3b5e8f6.png",
    description: "Quality consumer goods",
    category: "FMCG"
  }
];

const stats = [
  { number: "1000+", label: "Road Shows", icon: TrendingUp },
  { number: "500+", label: "Sales Activations", icon: Handshake },
  { number: "200+", label: "Events Executed", icon: Star },
  { number: "300+", label: "Brand Activations", icon: Shield }
];

export const TrustedBrands = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 border-b overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Award className="h-12 w-12 text-blue-600 animate-float" />
              <div className="absolute -inset-2 bg-blue-100 rounded-full -z-10 animate-pulse"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Trusted by Leading Brands
            <span className="block text-xl md:text-2xl font-normal text-blue-600 mt-2 animate-pulse">
              Across East Africa & Beyond
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We proudly partner with Kenya's most dynamic companies, creating memorable experiences and driving consumer engagement through innovative marketing solutions that deliver measurable results
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-fade-in-delay">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-gray-100 hover:border-blue-300 group"
            >
              <div className="flex justify-center mb-3">
                <div className="relative">
                  <stat.icon className="h-8 w-8 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" />
                  <div className="absolute -inset-2 bg-blue-100 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300 animate-ping"></div>
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-300">{stat.number}</div>
              <div className="text-sm text-gray-600 font-medium group-hover:text-gray-800 transition-colors duration-300">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 items-center mb-16 animate-fade-in-delay-2">
          {trustedBrands.map((brand, index) => (
            <div
              key={index}
              className={`group relative glass-card p-8 rounded-3xl hover:glass-hover transition-all duration-700 transform hover:-translate-y-4 hover:scale-105 shadow-modern hover:shadow-modern-lg stagger-${index + 1}`}
            >
              {/* Category Badge */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 animate-modern-bounce">
                {brand.category}
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6 w-24 h-24 flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-w-full max-h-full object-contain transition-all duration-700 group-hover:scale-125 group-hover:rotate-3 filter group-hover:brightness-110"
                  />
                  {/* Modern glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700 animate-morphing"></div>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3 group-hover:gradient-text-cyan transition-all duration-500">
                  {brand.name}
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors duration-500 font-medium">
                  {brand.description}
                </p>
              </div>
              
              {/* Modern hover border effect */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-blue-300 group-hover:to-purple-300 transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
          <div className="text-center group hover:scale-105 transition-transform duration-300">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg hover:shadow-xl">
              <Star className="h-10 w-10 text-blue-600 group-hover:animate-spin" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-blue-600 transition-colors duration-300">Creative Excellence</h3>
            <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
              Delivering innovative marketing campaigns that capture attention, engage audiences, and drive measurable consumer action across all touchpoints
            </p>
          </div>
          
          <div className="text-center group hover:scale-105 transition-transform duration-300">
            <div className="bg-gradient-to-br from-green-100 to-green-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg hover:shadow-xl">
              <Users className="h-10 w-10 text-green-600 group-hover:animate-bounce" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-green-600 transition-colors duration-300">Brand Partnership</h3>
            <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
              Building authentic connections between brands and consumers through experiential marketing that creates lasting impressions and drives loyalty
            </p>
          </div>
          
          <div className="text-center group hover:scale-105 transition-transform duration-300">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg hover:shadow-xl">
              <Award className="h-10 w-10 text-purple-600 group-hover:animate-pulse" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-purple-600 transition-colors duration-300">Market Leadership</h3>
            <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
              Leading the experiential marketing space in East Africa with award-winning campaigns that set industry standards and inspire competitors
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-3xl">
            <h3 className="text-2xl font-bold mb-4 animate-pulse">Ready to Activate Your Brand?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join the tribe and experience marketing that moves beyond traditional boundaries. Let's create memorable experiences that drive consumer demand and build lasting brand connections.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105">
                Start Your Campaign
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105">
                View Our Work
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
