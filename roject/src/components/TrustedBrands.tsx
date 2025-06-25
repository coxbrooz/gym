
import { Star, Award, Users, TrendingUp, Shield, Handshake } from "lucide-react";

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
  { number: "50+", label: "Trusted Partners", icon: Handshake },
  { number: "15", label: "Years Experience", icon: TrendingUp },
  { number: "98%", label: "Client Satisfaction", icon: Star },
  { number: "100%", label: "Confidentiality", icon: Shield }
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
            <span className="block text-xl md:text-2xl font-normal text-blue-600 mt-2">
              Across East Africa
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We proudly serve some of Kenya's most respected companies, helping them achieve their financial goals through our expert advisory services and unwavering commitment to excellence
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-fade-in-delay">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex justify-center mb-3">
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 items-center mb-16 animate-fade-in-delay-2">
          {trustedBrands.map((brand, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 rounded-2xl hover:bg-gradient-to-br hover:from-white hover:to-blue-50 shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 hover:border-blue-200"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Category Badge */}
              <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {brand.category}
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4 w-20 h-20 flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-w-full max-h-full object-contain transition-all duration-500 group-hover:scale-110 filter group-hover:brightness-110"
                  />
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-blue-400 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500"></div>
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-2 group-hover:text-blue-800 transition-colors duration-300">
                  {brand.name}
                </h3>
                <p className="text-xs text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {brand.description}
                </p>
              </div>
              
              {/* Hover border effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-300 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
          <div className="text-center group">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Star className="h-10 w-10 text-blue-600 animate-pulse" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg">Proven Excellence</h3>
            <p className="text-gray-600 leading-relaxed">
              Consistently delivering exceptional results for our clients across various industries with measurable impact and sustainable growth
            </p>
          </div>
          
          <div className="text-center group">
            <div className="bg-gradient-to-br from-green-100 to-green-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Users className="h-10 w-10 text-green-600 animate-pulse" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg">Client-Focused Approach</h3>
            <p className="text-gray-600 leading-relaxed">
              Building long-term partnerships based on trust, transparency, and mutual success through personalized financial solutions
            </p>
          </div>
          
          <div className="text-center group">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Award className="h-10 w-10 text-purple-600 animate-pulse" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg">Industry Recognition</h3>
            <p className="text-gray-600 leading-relaxed">
              Recognized for our expertise and commitment to financial excellence across East Africa with multiple industry awards
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">Join Our Success Story</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Ready to experience the same level of excellence? Let's discuss how we can help your business achieve its financial objectives.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
