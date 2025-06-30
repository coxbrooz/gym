
import { ExternalLink, Github, Eye } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop",
      color: "from-blue-500 to-cyan-500",
      liveUrl: "https://final-company-project.vercel.app/",
      isLive: true
    },
    {
      title: "Andrews Youth Events Platform",
      description: "Complete event management system with user registration, event scheduling, and payment integration. Built with modern React architecture.",
      tech: ["React", "Vercel", "JavaScript", "CSS"],
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&h=300&fit=crop",
      color: "from-green-500 to-teal-500",
      liveUrl: "https://andrews-youth-events.vercel.app/",
      isLive: true
    },
    {
      title: "Graphics Design Portfolio",
      description: "Complete visual identity packages, logo designs, business cards, social media graphics, and marketing materials created with Photoshop, Illustrator, and Canva.",
      tech: ["Photoshop", "Illustrator", "Canva", "Brand Design"],
      category: "Graphics Design",
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=500&h=300&fit=crop",
      color: "from-purple-500 to-pink-500",
      liveUrl: "https://www.pinterest.com/coxbrooz/_created/",
      isLive: true
    },
    {
      title: "Video Editing Showcase",
      description: "Professional video editing and post-production work including corporate videos, social media content, and promotional materials using DaVinci Resolve and Premier Pro.",
      tech: ["DaVinci Resolve", "Premier Pro", "Cap Cut", "Filmora"],
      category: "Video Production",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=300&fit=crop",
      color: "from-red-500 to-orange-500",
      liveUrl: "https://www.pinterest.com/coxbrooz/_created/",
      isLive: true
    },
    {
      title: "Data Visualization Dashboard",
      description: "Interactive business intelligence dashboard built with Power BI, providing real-time insights and KPI tracking for enterprise clients.",
      tech: ["Power BI", "Excel", "Data Analysis"],
      category: "Data Analysis",
      image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=500&h=300&fit=crop",
      color: "from-orange-500 to-yellow-500"
    },
    {
      title: "SEO Optimization Projects",
      description: "Complete SEO strategy implementation including keyword research, on-page optimization, and performance tracking for various client websites.",
      tech: ["SEO", "Analytics", "Keyword Research"],
      category: "SEO & Marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <section id="portfolio" className="py-20 px-4 bg-gray-800/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Featured Projects & Work
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real results for real clients - explore my live projects and creative portfolio
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r ${project.color} rounded-full`}>
                    {project.category}
                  </span>
                </div>
                {project.isLive && (
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-1 text-xs font-semibold text-white bg-green-500 rounded-full animate-pulse">
                      LIVE
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4 leading-relaxed text-sm">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded-full border border-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-col space-y-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center space-x-2 bg-gradient-to-r ${project.color} hover:opacity-90 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl`}
                    >
                      <Eye size={16} />
                      <span className="text-sm">View Live Work</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {!project.liveUrl && (
                    <div className="flex space-x-2">
                      <button className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors text-sm">
                        <ExternalLink size={14} />
                        <span>Coming Soon</span>
                      </button>
                      <button className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors text-sm">
                        <Github size={14} />
                        <span>View Details</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-8 rounded-2xl border border-blue-500/20 mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              🚀 Ready to Transform Your Business?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              See how my diverse skill set can create exceptional results for your next project. 
              From stunning visuals to robust web applications - I deliver solutions that drive growth.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <div className="flex items-center space-x-2 text-green-400">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium">Available for Projects</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-400">
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium">Fast Turnaround</span>
              </div>
              <div className="flex items-center space-x-2 text-purple-400">
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium">Quality Guaranteed</span>
              </div>
            </div>
          </div>
          
          <a
            href="#contact"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Let's Build Something Amazing Together
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
