
const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-gray-800/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Your Next Tech Game-Changer
            </h3>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm <span className="text-blue-400 font-semibold">CoxBrooz</span>, a versatile tech professional who doesn't just code – I create digital experiences that drive results. With expertise spanning from full-stack development to creative design, I'm the Swiss Army knife every modern business needs.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              <span className="text-purple-400 font-semibold">Why choose me?</span> I bridge the gap between technical excellence and creative vision. Whether you need a robust web application, stunning visual content, or data insights that drive decision-making, I deliver solutions that don't just meet expectations – they exceed them.
            </p>

            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6 rounded-lg border border-blue-500/20">
              <h4 className="text-xl font-semibold text-blue-400 mb-3">What Sets Me Apart</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Full-stack development with modern frameworks</li>
                <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Creative design that converts visitors to customers</li>
                <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Data analysis that reveals hidden opportunities</li>
                <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> SEO expertise that drives organic growth</li>
              </ul>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-8 rounded-2xl border border-blue-500/30 backdrop-blur-sm">
              <h4 className="text-2xl font-bold text-white mb-6 text-center">Ready to Transform Your Business?</h4>
              
              <div className="space-y-4">
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <h5 className="font-semibold text-blue-400 mb-2">For Startups</h5>
                  <p className="text-gray-300 text-sm">Turn your vision into a market-ready digital product</p>
                </div>
                
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <h5 className="font-semibold text-purple-400 mb-2">For Enterprises</h5>
                  <p className="text-gray-300 text-sm">Scale your operations with robust, data-driven solutions</p>
                </div>
                
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <h5 className="font-semibold text-pink-400 mb-2">For Agencies</h5>
                  <p className="text-gray-300 text-sm">Expand your service offerings with a reliable tech partner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
