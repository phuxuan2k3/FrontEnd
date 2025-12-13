import { useState, useEffect, useRef } from "react";
import "./App.css";

const profileImage = "https://scontent.fsgn2-4.fna.fbcdn.net/v/t39.30808-6/573056958_2067913047079250_1254673068244465095_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=oKgiZ5U2NPMQ7kNvwEsBqAg&_nc_oc=AdktugKFiUk1p3TP8swmxcfxTSrrlUp1CmrPtXI9t343pO11ulDIV42YZHyMLJQNJkI&_nc_zt=23&_nc_ht=scontent.fsgn2-4.fna&_nc_gid=3Q-rSBwW0338E-Lmm9dnCw&oh=00_AflhMImj7rC8MsPLwsiFh7Sj_ktRKpgTh1aBsHNCfWrB9g&oe=694249EC";

const skills = [
  "React", "JavaScript", "TypeScript", "Node.js", "Python", "HTML/CSS",
  "Tailwind CSS", "Git", "REST APIs", "MongoDB", "PostgreSQL", "AWS"
];

const experience = [
  {
    company: "Company Name",
    role: "Senior Software Engineer",
    period: "2022 - Present",
    description: "Led development of scalable web applications using modern technologies. Collaborated with cross-functional teams to deliver high-quality software solutions."
  },
  {
    company: "Previous Company",
    role: "Software Engineer",
    period: "2020 - 2022",
    description: "Developed and maintained web applications. Implemented new features and optimized performance. Mentored junior developers."
  },
  {
    company: "Another Company",
    role: "Junior Developer",
    period: "2018 - 2020",
    description: "Built responsive web interfaces and contributed to backend development. Participated in code reviews and agile processes."
  }
];

const education = [
  {
    institution: "University Name",
    degree: "Bachelor of Science in Computer Science",
    period: "2014 - 2018",
    description: "Graduated with honors. Focused on software engineering and web development."
  }
];

const contactLinks = [
  { name: "LinkedIn", url: "#", icon: "💼" },
  { name: "GitHub", url: "#", icon: "💻" },
  { name: "Email", url: "mailto:your.email@example.com", icon: "✉️" },
  { name: "Twitter", url: "#", icon: "🐦" }
];

function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const sectionsRef = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ["hero", "about", "skills", "experience", "education", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = sectionsRef.current[section];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = sectionsRef.current[sectionId];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="luxury-profile">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-gold/20" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
              Portfolio
            </div>
            <div className="hidden md:flex gap-8">
              {["About", "Skills", "Experience", "Education", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-all duration-300 hover:text-gold ${
                    activeSection === item.toLowerCase() ? "text-gold" : "text-gray-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        ref={(el) => (sectionsRef.current.hero = el)}
        id="hero"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0A0A0A]"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto fade-in">
          <div className="mb-8 inline-block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-gold to-gold-light rounded-full blur-xl opacity-50"></div>
              <img
                src={profileImage}
                alt="Profile"
                className="relative w-48 h-48 rounded-full object-cover border-4 border-gold/30 shadow-2xl mx-auto"
              />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
            Nguyễn Phạm Phú Xuân
          </h1>
          <p className="text-2xl md:text-3xl text-gray-300 mb-6 font-light">
            Professional Title / Role
          </p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Passionate developer crafting elegant solutions with modern technologies
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => scrollToSection("contact")}
              className="luxury-button px-8 py-3 bg-gradient-to-r from-gold to-gold-light text-[#0A0A0A] font-semibold rounded-lg hover:shadow-gold-lg transition-all duration-300"
            >
              Get In Touch
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="luxury-button-outline px-8 py-3 border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold/10 transition-all duration-300"
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gold rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        ref={(el) => (sectionsRef.current.about = el)}
        id="about"
        className="py-24 px-6 relative"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-12">About Me</h2>
          <div className="luxury-card p-8 md:p-12">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Welcome to my portfolio. I am a passionate software engineer with a deep love for creating
              elegant and efficient solutions. With years of experience in modern web technologies, I specialize
              in building scalable applications that deliver exceptional user experiences.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              My approach combines technical excellence with creative problem-solving, always striving to write
              clean, maintainable code while pushing the boundaries of what's possible. I believe in continuous
              learning and staying updated with the latest industry trends and best practices.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        ref={(el) => (sectionsRef.current.skills = el)}
        id="skills"
        className="py-24 px-6 relative bg-[#0F0F0F]"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-12">Skills & Technologies</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="luxury-card skill-card p-6 text-center group cursor-pointer"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {skill === "React" && "⚛️"}
                  {skill === "JavaScript" && "📜"}
                  {skill === "TypeScript" && "📘"}
                  {skill === "Node.js" && "🟢"}
                  {skill === "Python" && "🐍"}
                  {skill === "HTML/CSS" && "🎨"}
                  {skill === "Tailwind CSS" && "💨"}
                  {skill === "Git" && "🔀"}
                  {skill === "REST APIs" && "🌐"}
                  {skill === "MongoDB" && "🍃"}
                  {skill === "PostgreSQL" && "🐘"}
                  {skill === "AWS" && "☁️"}
                  {!["React", "JavaScript", "TypeScript", "Node.js", "Python", "HTML/CSS", "Tailwind CSS", "Git", "REST APIs", "MongoDB", "PostgreSQL", "AWS"].includes(skill) && "💻"}
                </div>
                <h3 className="text-gold font-semibold group-hover:text-gold-light transition-colors">
                  {skill}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        ref={(el) => (sectionsRef.current.experience = el)}
        id="experience"
        className="py-24 px-6 relative"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-12">Work Experience</h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={index} className="luxury-card p-8 relative">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gold mb-2">{exp.role}</h3>
                    <p className="text-xl text-gray-300 mb-2">{exp.company}</p>
                  </div>
                  <span className="text-gold/80 font-medium">{exp.period}</span>
                </div>
                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
                {index < experience.length - 1 && (
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-gold/50 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        ref={(el) => (sectionsRef.current.education = el)}
        id="education"
        className="py-24 px-6 relative bg-[#0F0F0F]"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-12">Education</h2>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="luxury-card p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gold mb-2">{edu.degree}</h3>
                    <p className="text-xl text-gray-300 mb-2">{edu.institution}</p>
                  </div>
                  <span className="text-gold/80 font-medium">{edu.period}</span>
                </div>
                <p className="text-gray-400 leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        ref={(el) => (sectionsRef.current.contact = el)}
        id="contact"
        className="py-24 px-6 relative"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-12">Get In Touch</h2>
          <div className="luxury-card p-8 md:p-12">
            <p className="text-center text-lg text-gray-300 mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {contactLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target={link.url !== "#" ? "_blank" : undefined}
                  rel={link.url !== "#" ? "noopener noreferrer" : undefined}
                  className="luxury-card contact-link p-6 min-w-[120px] text-center group hover:scale-105 transition-all duration-300"
                >
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                    {link.icon}
                  </div>
                  <p className="text-gold font-semibold group-hover:text-gold-light transition-colors">
                    {link.name}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gold/20 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Personal Profile. Crafted with elegance.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
