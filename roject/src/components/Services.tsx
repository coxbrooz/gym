
import { TrendingUp, Shield, Users, BarChart3, Sparkles, Zap } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    description: "Expert guidance to maximize your investment portfolio with strategic planning and market insights.",
    color: "from-blue-500 to-purple-600"
  },
  {
    icon: Shield,
    title: "Risk Management",
    description: "Comprehensive risk assessment and mitigation strategies to protect your investments.",
    color: "from-green-500 to-teal-600"
  },
  {
    icon: Users,
    title: "Corporate Finance",
    description: "Tailored financial solutions for businesses looking to expand and optimize operations.",
    color: "from-orange-500 to-red-600"
  },
  {
    icon: BarChart3,
    title: "Portfolio Management",
    description: "Professional management of diversified investment portfolios for optimal returns.",
    color: "from-purple-500 to-pink-600"
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Sparkles className="h-12 w-12 text-blue-600 animate-pulse" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive financial solutions designed to help you achieve your investment goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group"
            >
              <div className={`bg-gradient-to-r ${service.color} p-4 rounded-lg mb-6 w-fit mx-auto transform group-hover:rotate-12 transition-transform duration-300`}>
                <service.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
