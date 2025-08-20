import { Code, Server, Cloud } from "lucide-react";

export default function AboutSection() {
  const skills = [
    "React", "Node.js", "TypeScript", "Python", "AWS", "Docker"
  ];

  const skillCategories = [
    {
      title: "Frontend Development",
      description: "Creating responsive, interactive user interfaces with modern frameworks and libraries.",
      icon: <Code className="w-8 h-8" />,
      skill: "React/Next.js",
      level: "90%",
      percentage: "90%"
    },
    {
      title: "Backend Development",
      description: "Building robust, scalable server-side applications and APIs with modern technologies.",
      icon: <Server className="w-8 h-8" />,
      skill: "Node.js/Express",
      level: "85%",
      percentage: "85%"
    },
    {
      title: "Cloud & DevOps",
      description: "Deploying and managing applications in cloud environments with CI/CD pipelines.",
      icon: <Cloud className="w-8 h-8" />,
      skill: "AWS/Docker",
      level: "80%",
      percentage: "80%"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Passionate developer with expertise in modern web technologies and a love for creating beautiful, functional applications.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-slate-900">My Story</h3>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                With over 5 years of experience in full-stack development, I specialize in creating scalable web applications using React, Node.js, and modern cloud technologies. My journey began with a computer science degree and has evolved through various exciting projects and collaborations.
              </p>
              <p>
                I believe in writing clean, maintainable code and staying current with the latest industry trends. When I'm not coding, you can find me contributing to open-source projects or exploring new technologies that push the boundaries of web development.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span 
                  key={skill}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern developer workspace setup" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="text-blue-600 mb-4">
                {category.icon}
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-3">
                {category.title}
              </h4>
              <p className="text-slate-600 mb-4">
                {category.description}
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{category.skill}</span>
                  <span className="text-slate-500">{category.level}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: category.percentage }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
