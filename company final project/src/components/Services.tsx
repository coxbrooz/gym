
import { Megaphone, Users, Calendar, Truck, Package, Eye } from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Investment Management Kenya",
    description: "Professional portfolio management and investment advisory services for individual and institutional clients across Kenya and East Africa.",
    color: "from-blue-500 to-purple-600"
  },
  {
    icon: Users,
    title: "Corporate Finance Solutions",
    description: "Comprehensive corporate advisory, mergers & acquisitions, debt restructuring, and capital raising services for businesses in Kenya.",
    color: "from-green-500 to-teal-600"
  },
  {
    icon: Calendar,
    title: "Risk Management Services",
    description: "Strategic risk assessment, compliance advisory, and risk mitigation solutions to protect and grow your business investments.",
    color: "from-orange-500 to-red-600"
  },
  {
    icon: Truck,
    title: "Wealth Management Kenya",
    description: "Personalized wealth planning, estate planning, and financial advisory services for high-net-worth individuals and families.",
    color: "from-purple-500 to-pink-600"
  },
  {
    icon: Package,
    title: "Financial Advisory",
    description: "Expert financial consulting, business valuation, and strategic financial planning to optimize your financial performance.",
    color: "from-indigo-500 to-blue-600"
  },
  {
    icon: Eye,
    title: "Capital Markets Services",
    description: "Capital market advisory, IPO preparation, bond issuance, and securities trading services for companies seeking capital growth.",
    color: "from-cyan-500 to-teal-600"
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Modern animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full animate-morphing filter blur-3xl"></div>
        <div className="absolute -bottom-8 -left-4 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full animate-morphing filter blur-3xl animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-200/20 to-blue-200/20 rounded-full animate-morphing filter blur-3xl animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Megaphone className="h-16 w-16 text-blue-600 animate-float" />
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full animate-ping opacity-30"></div>
            </div>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
            What We Do
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 mx-auto mb-8 rounded-full animate-gradient-shift"></div>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
            Comprehensive marketing and experiential solutions to elevate your brand and drive consumer engagement through innovative, data-driven approaches
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative modern-card p-8 rounded-3xl transition-all duration-700 transform hover:-translate-y-6 hover:scale-105 animate-slide-in-bottom stagger-${index + 1} border border-white/20 shadow-2xl hover:shadow-3xl`}
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-blue-50/80 opacity-90 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-50/30 to-cyan-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className={`bg-gradient-to-r ${service.color} p-6 rounded-2xl mb-8 w-fit mx-auto transform group-hover:rotate-12 group-hover:scale-125 transition-all duration-700 shadow-xl animate-glass-shine`}>
                  <service.icon className="h-10 w-10 text-white group-hover:animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center group-hover:text-blue-600 transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed group-hover:text-gray-700 transition-colors duration-500 text-lg">
                  {service.description}
                </p>
                
                {/* Modern hover effect overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 rounded-b-3xl"></div>
                
                {/* Floating elements */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-700"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Modern CTA Section */}
        <div className="text-center animate-slide-in-bottom">
          <div className="relative glass-effect p-12 rounded-3xl border border-white/30 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-600/10 rounded-3xl animate-gradient-shift"></div>
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Ready to Transform Your Brand?
              </h3>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's create memorable experiences that resonate with your audience and drive meaningful engagement.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="group relative px-10 py-4 rounded-2xl text-lg font-bold transition-all duration-500 overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white animate-glass-shine hover:scale-105">
                  <span className="relative">Start Your Project</span>
                </button>
                <button className="group relative px-10 py-4 rounded-2xl text-lg font-bold transition-all duration-500 border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:scale-105">
                  <span className="relative">View Case Studies</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
