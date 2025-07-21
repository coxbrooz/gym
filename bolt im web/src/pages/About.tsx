import { Link } from 'react-router-dom';
import { Award, Users, Target, Heart, CheckCircle, Star, ArrowRight, Clock, Shield, TrendingUp, Zap } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              About <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Imprimatur</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              WE ARE A TRIBE - AN IMAGINATIVE TRIBE. We exist to enable last mile product awareness 
              and availability to increase consumer demand through innovative marketing solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="/Assets/dpl-CROWD-uai-768x768-1.png" 
                alt="Imprimatur Team"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We are an imaginative tribe dedicated to elevating the consumer experience by 
                leveraging data insights to inform meaningful consumer products and services. 
                Our mission is to enable last mile product awareness and availability to 
                increase consumer demand.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Through innovative marketing solutions including foot soldier marketing, demand creation, 
                events management, merchandising, mobile experiences, and strategic visibility campaigns, 
                we help brands connect with consumers at every touchpoint.
              </p>
              <Link 
                to="/contact"
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
              >
                Work With Us
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl shadow-lg">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                WE EXIST TO ENABLE LAST MILE PRODUCT AWARENESS AND AVAILABILITY TO INCREASE CONSUMER DEMAND. 
                We achieve this through innovative marketing solutions and strategic brand activations.
              </p>
            </div>
            
            <div className="text-center bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                ELEVATING THE CONSUMER EXPERIENCE BY LEVERAGING DATA INSIGHTS TO INFORM 
                MEANINGFUL CONSUMER PRODUCTS & SERVICES across all market segments.
              </p>
            </div>
            
            <div className="text-center bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl shadow-lg">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Heart className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">We Are Tribe</h3>
              <p className="text-gray-600 leading-relaxed">
                Innovation, creativity, data-driven insights, and consumer-focused solutions are at the heart of 
                everything we do. We believe in building meaningful relationships that drive demand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Imprimatur?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what makes us Kenya's most trusted marketing and event management partner
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Data-Driven Insights",
                description: "We leverage data insights to inform meaningful consumer products and services for better campaign outcomes.",
                color: "from-orange-500 to-red-500"
              },
              {
                icon: Clock,
                title: "Real-Time Solutions",
                description: "Our efficient processes ensure real-time opportunity identification and utilization in the market.",
                color: "from-blue-500 to-indigo-500"
              },
              {
                icon: Users,
                title: "Imaginative Tribe",
                description: "Our creative team of marketing professionals brings innovative solutions to every campaign challenge.",
                color: "from-emerald-500 to-teal-500"
              },
              {
                icon: TrendingUp,
                title: "Proven Track Record",
                description: "We have successfully executed campaigns for major brands across various industries in Kenya.",
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: Zap,
                title: "Last Mile Focus",
                description: "Specialized expertise in last mile product awareness and availability to increase consumer demand.",
                color: "from-yellow-500 to-orange-500"
              },
              {
                icon: Heart,
                title: "Consumer-Centric",
                description: "Every campaign is designed to elevate the consumer experience and create meaningful brand connections.",
                color: "from-rose-500 to-red-500"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 group">
                <div className={`bg-gradient-to-r ${item.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that speak to our commitment to excellence and successful campaign execution
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Campaigns Executed", icon: Users },
              { number: "200+", label: "Brand Partners", icon: Award },
              { number: "99%", label: "Success Rate", icon: Star },
              { number: "24/7", label: "Support Available", icon: Clock }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <stat.icon className="text-white" size={28} />
                </div>
                <div className="text-4xl font-bold text-orange-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet The Tribe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The creative minds behind every successful campaign - our imaginative tribe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Cyrus Gitahi",
                role: "TRIBE ELDER",
                image: "/Assets/Cyrus-Elder.png",
                description: "Leading our tribe with vision and expertise in marketing strategy and brand development."
              },
              {
                name: "Monica Chege",
                role: "ELDER",
                image: "Assets/image 13.png",
                description: "Strategic leadership in event management and client relationship development."
              },
              {
                name: "Fridah Kibathi",
                role: "BLACKSMITH",
                image: "Assets/fridah image.webp",
                description: "Crafting innovative solutions and forging strong partnerships with precision."
              },
              {
                name: "Jemima Mwaura",
                role: "NURTURER",
                image: "/Assets/JEMIMA-MWAURA-NURTURER_auto_x2.png",
                description: "Nurturing client relationships and ensuring campaign success through dedicated support."
              },
              {
                name: "Elizabeth Nduta",
                role: "HUNTER",
                image: "/Assets/ELIZABETH-NDUTA-HUNTER_auto_x2.png",
                description: "Hunting for new opportunities and driving business development initiatives."
              },
              {
                name: "Qabale Hussein",
                role: "POTTER",
                image: "/Assets/QABALE-HUSSEIN-POTTER-1-scaled.png",
                description: "Molding creative concepts and shaping innovative marketing solutions."
              }
            ].map((member, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center group">
                <div className="relative mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-32 h-32 object-cover rounded-full mx-auto shadow-lg group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-orange-500 to-red-500 w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-orange-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.description}</p>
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
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "David Kimani",
                company: "FMCG Brand Manager",
                rating: 5,
                text: "Imprimatur's foot soldier marketing approach helped us achieve 40% increase in product availability at traditional trade. Their data-driven insights are exceptional."
              },
              {
                name: "Mary Njeri",
                company: "Event Coordinator",
                rating: 5,
                text: "The team's event management capabilities are outstanding. They handled our product launch flawlessly, from concept to execution."
              },
              {
                name: "Peter Ochieng",
                company: "Marketing Director",
                rating: 5,
                text: "Their mobile experience campaigns reached our target audience effectively. The tribe truly understands consumer behavior and engagement."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-orange-600 text-sm">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Join Our Tribe?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Partner with our imaginative tribe and experience how we elevate consumer experience 
            through innovative marketing solutions and event management.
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
              Contact Our Tribe
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;