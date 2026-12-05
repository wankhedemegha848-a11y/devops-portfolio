import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  Terminal, Server, GitBranch, Cpu, Cloud, Shield, 
  ExternalLink, Github, Linkedin, Mail, Sun, Moon, 
  Menu, X, Layers, BookOpen, Award, Activity
} from 'lucide-react';
import './style.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const skills = [
    { name: "AWS Cloud", level: "EC2, S3, IAM, VPC, ALB, RDS, ECR", icon: <Cloud className="text-amber-500" /> },
    { name: "Docker & Compose", level: "Multi-stage Builds & Orchestration", icon: <Server className="text-blue-500" /> },
    { name: "Kubernetes", level: "Pods, Services, PV/PVC, Deployments", icon: <Layers className="text-indigo-500" /> },
    { name: "Jenkins CI/CD", level: "Declarative Pipelines & Webhooks", icon: <GitBranch className="text-red-500" /> },
    { name: "Linux & Bash", level: "Ubuntu Server Admin & Automation", icon: <Terminal className="text-emerald-500" /> },
    { name: "IaC & Web Servers", level: "Terraform & Nginx Reverse Proxy", icon: <Cpu className="text-cyan-500" /> }
  ];

  const projects = [
    {
      title: "CyberGuard 3-Tier Security Dashboard",
      category: "Full-Stack DevOps",
      description: "Real-time three-tier security dashboard built with React, Node.js, Socket.IO, and MySQL, containerized with Docker and deployed via Kubernetes & Jenkins CI/CD.",
      tags: ["Docker", "Kubernetes", "Jenkins", "React", "Node.js", "MySQL"],
      github: "https://github.com/wankhedemegha848-a11y"
    },
    {
      title: "Zay E-Commerce Automated Pipeline",
      category: "CI/CD & Nginx",
      description: "Automated deployment pipeline integrating GitHub webhooks with Jenkins and serving production builds through a containerized Nginx web server.",
      tags: ["Jenkins", "Nginx", "GitHub Webhooks", "Docker"],
      github: "https://github.com/wankhedemegha848-a11y"
    },
    {
      title: "AWS Blue-Green Deployment Architecture",
      category: "Cloud Engineering",
      description: "Zero-downtime deployment infrastructure on AWS utilizing custom VPCs, EC2 instances, Application Load Balancers, and RDS.",
      tags: ["AWS", "EC2", "ALB", "VPC", "RDS"],
      github: "https://github.com/wankhedemegha848-a11y"
    },
    {
      title: "Django Continuous Deployment Pipeline",
      category: "Automation",
      description: "End-to-end automated CI/CD workflow on AWS EC2 leveraging Docker containers, Jenkins pipelines, and GitHub webhook triggers.",
      tags: ["Django", "Docker", "Jenkins", "AWS EC2"],
      github: "https://github.com/wankhedemegha848-a11y"
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase().includes(activeTab));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 font-mono font-bold text-lg">
            <Terminal className="text-blue-600 dark:text-blue-400" />
            <span>megha.devops</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">About</a>
            <a href="#skills" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Skills</a>
            <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Projects</a>
            <a href="#education" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Education</a>
            <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Contact</a>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
          </div>

          <div className="flex items-center space-x-4 md:hidden">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-3 font-medium">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2">About</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="block py-2">Skills</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="block py-2">Projects</a>
            <a href="#education" onClick={() => setMobileMenuOpen(false)} className="block py-2">Education</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2">Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden py-20 lg:py-32 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-b from-blue-50/50 dark:from-blue-950/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-sm font-mono mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>AWS Cloud & DevOps Engineer</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto mb-6">
            Automating Infrastructure & Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Resilient Pipelines</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            Computer Science graduate specializing in AWS cloud architecture, containerized microservices with Docker & Kubernetes, and automated CI/CD workflows via Jenkins.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="#projects" className="w-full sm:w-auto px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg shadow-blue-500/25 transition">
              Explore Projects
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-3 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium transition">
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      {/* About Me */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-6">Engineering Robust Cloud Solutions</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              Hi, I'm Megha Wankhede—a Computer Science graduate and DevOps Engineer focused on modern cloud infrastructure, CI/CD automation, and zero-downtime deployments.
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              My hands-on toolkit spans AWS cloud services, Linux server administration, Docker container orchestration, Kubernetes clusters, Terraform, and Jenkins automation. I build scalable, reproducible systems from code commit to live production.
            </p>
            <div className="grid grid-cols-2 gap-4 font-mono text-sm">
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-blue-600 dark:text-blue-400 font-bold text-xl mb-1">6+</div>
                <div className="text-slate-500">Cloud & DevOps Projects</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-blue-600 dark:text-blue-400 font-bold text-xl mb-1">100%</div>
                <div className="text-slate-500">Automated CI/CD</div>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900 text-slate-200 font-mono text-sm shadow-xl border border-slate-800">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="text-xs text-slate-500 ml-2">deployment-pipeline.sh</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                <Activity className="w-3.5 h-3.5" /> LIVE ARCHITECTURE
              </span>
            </div>
            <pre className="overflow-x-auto text-emerald-400 leading-relaxed">
{`$ git push origin main
  ├──> GitHub Repository (Webhook Trigger)
  ├──> Jenkins CI/CD Pipeline
  │     ├──> Multi-stage Docker Build
  │     └──> Container Image Tagging
  └──> Docker Compose / Kubernetes
        └──> Nginx Reverse Proxy (Port 80)
              └──> AWS EC2 (Live Production)`}
            </pre>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-slate-100/50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Technical Expertise</h2>
            <p className="text-slate-600 dark:text-slate-400">Core cloud infrastructure tools and DevOps technologies I work with daily.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center mb-4">
                  {skill.icon}
                </div>
                <h3 className="font-semibold text-lg mb-1">{skill.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{skill.level}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Featured Projects</h2>
          <p className="text-slate-600 dark:text-slate-400">Real-world systems built, containerized, and deployed to cloud infrastructure.</p>
        </div>

        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {['all', 'devops', 'ci/cd', 'cloud', 'automation'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-mono capitalize transition ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-500 dark:hover:border-blue-500 transition">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                    {project.category}
                  </span>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Learning Journey */}
      <section id="education" className="py-20 bg-slate-100/50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Education & Background</h2>
            <p className="text-slate-600 dark:text-slate-400">Academic foundation and specialized technical training.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start space-x-4">
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mt-1">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">B.E. in Computer Science and Engineering</h3>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">Smt. Kashibai Navale College of Engineering, Pune (SPPU)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Graduated in 2026. Focused on core computer science fundamentals, operating systems, computer networks, and cloud architecture.</p>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start space-x-4">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mt-1">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Specialized DevOps & Cloud Engineering Training</h3>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-2">Speedup Infotech & Hands-on Cloud Labs</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Practical training covering AWS services, Linux administration, Jenkins CI/CD pipelines, Docker containerization, Terraform, and Kubernetes orchestration.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Let's Connect</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Looking for a dedicated DevOps Engineer or AWS Cloud Engineer? Let's discuss how I can help automate and scale your infrastructure.
          </p>
          <div className="flex justify-center space-x-6">
            <a 
              href="https://github.com/wankhedemegha848-a11y" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
              aria-label="GitHub Profile"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href="mailto:wankhedemegha848@gmail.com" 
              className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
              aria-label="Email Contact"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Megha Wankhede • Deployed via Jenkins, Docker & Nginx on AWS EC2.</p>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```[cite: 10]

Once committed, go back to Jenkins and click **Build Now** to run your pipeline successfully.
