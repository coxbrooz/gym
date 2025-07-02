
export const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-white via-slate-50 to-blue-50 relative overflow-hidden">
      {/* Modern background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full animate-morphing filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-cyan-200/20 to-blue-200/20 rounded-full animate-morphing filter blur-3xl animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-slide-in-left">
            <div className="flex items-center mb-8 group">
              <div className="relative">
                <img 
                  src="/lovable-uploads/IM LOGO.PNG" 
                  alt="Imprimatur Logo" 
                  className="h-20 w-auto mr-6 transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping"></div>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight">About Imprimatur</h2>
            </div>
            
            <div className="mb-8 animate-slide-in-bottom">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WE ARE A TRIBE.</h3>
              <p className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">AN IMAGINATIVE TRIBE</p>
            </div>

            <div className="mb-8 modern-card p-6 rounded-2xl">
              <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></span>
                Our Vision
              </h4>
              <p className="text-lg text-gray-600 leading-relaxed">
                ELEVATING THE CONSUMER EXPERIENCE BY LEVERAGING DATA INSIGHTS TO INFORM MEANINGFUL CONSUMER PRODUCTS & SERVICES.
              </p>
            </div>

            <div className="mb-10 modern-card p-6 rounded-2xl">
              <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                <span className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mr-3"></span>
                Our Mission
              </h4>
              <p className="text-lg text-gray-600 leading-relaxed">
                WE EXIST TO ENABLE LAST MILE PRODUCT AWARENESS AND AVAILABILITY TO INCREASE CONSUMER DEMAND.
              </p>
            </div>
            
            {/* What We Do Section */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">What We Do</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group">
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">Foot Soldier Marketing</h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Consistent, cost-effective solutions for product availability at traditional trade, retail geo-mapping, and champion listing for new brands.</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-green-50 p-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group">
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">Demand Creation</h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Customized solutions including sampling, mall activation, in-bar activation, salon activation, and street activation to drive consumption.</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-purple-50 p-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group">
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">Events & Experiences</h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Corporate launches, product launches, conferences, and public concerts managed from conceptualization to execution.</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-orange-50 p-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group">
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">Mobile Experiences</h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Roadshows and mobile marketing with fully equipped rigs to engage mass markets at scale and lower cost per contact.</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-pink-50 p-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group">
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors duration-300">Merchandising</h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Point-of-purchase optimization through retail merchandisers, branded units, and category management to maximize brand visibility.</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-teal-50 p-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group">
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors duration-300">Visibility & POS</h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Innovative POS solutions from idealization to production and placement, ensuring brands stay ahead in the competitive landscape.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center group hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:animate-pulse">1000+</div>
                <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Road Shows</div>
              </div>
              <div className="text-center group hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:animate-pulse">500+</div>
                <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Sales Activations</div>
              </div>
              <div className="text-center group hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:animate-pulse">200+</div>
                <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Events</div>
              </div>
              <div className="text-center group hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:animate-pulse">300+</div>
                <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Activations</div>
              </div>
            </div>
          </div>
          <div className="animate-slide-in-right">
            <div className="relative group">
              <img
                src="https://i0.wp.com/imprimatur.co.ke/wp-content/uploads/2025/03/campaign-creators-RSc6D7bO0fA-unsplash.jpg?resize=1500%2C961&ssl=1"
                alt="Creative marketing team at work"
                className="rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl animate-float opacity-80"></div>
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl animate-float opacity-60 animation-delay-2000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
