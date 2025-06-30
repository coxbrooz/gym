
import { Code, Palette, Camera, BarChart3, FileText, Headphones } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      subtitle: "Full-Stack Excellence",
      skills: ["React", "Node.js", "TypeScript", "MongoDB", "PostgreSQL", "REST APIs"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Graphics Design",
      subtitle: "Visual Storytelling",
      skills: ["Photoshop", "Illustrator", "Canva", "Brand Identity", "UI/UX Design"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Video & Photography",
      subtitle: "Content Creation",
      skills: ["DaVinci Resolve", "Premier Pro", "Lightroom", "Cap Cut", "Filmora"],
      color: "from-green-500 to-teal-500"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Data Analysis",
      subtitle: "Insights & Intelligence",
      skills: ["Excel", "Power BI", "Data Visualization", "Statistical Analysis"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Microsoft Office",
      subtitle: "Productivity Suite",
      skills: ["PowerPoint", "Excel", "Word", "Access Database", "Advanced Formulas"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Audio Editing",
      subtitle: "Sound Engineering",
      skills: ["Audacity", "Adobe Audition", "Podcast Editing", "Sound Design"],
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            My Expertise
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive skill set that covers every aspect of modern digital solutions
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${category.color} mb-4 group-hover:shadow-lg transition-shadow duration-300`}>
                {category.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">{category.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{category.subtitle}</p>
              
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}></div>
                    <span className="text-gray-300 text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-8 rounded-2xl border border-blue-500/20 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Leverage These Skills for Your Project?
            </h3>
            <p className="text-gray-300 text-lg mb-6">
              Don't let your competitors get ahead. Let's discuss how my diverse skill set can accelerate your business growth.
            </p>
            <a
              href="#contact"
              className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Your Project Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
