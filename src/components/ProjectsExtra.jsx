// src/components/ProjectsExtra.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabase";
import AOS from "aos";
import "aos/dist/aos.css";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";

const CardExtra = ({ children, className = "" }) => (
  <div className={`relative group-extra ${className}`}>
    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-10 group-hover-extra:opacity-25 transition duration-500" />
    <div className="relative bg-white/5 backdrop-blur-xl border border-white/12 rounded-2xl h-full">
      {children}
    </div>
  </div>
);

const ProjectCardExtra = ({ project }) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <CardExtra>
      <div className="p-4 flex flex-col h-full">
        {project.Img && (
          <div className="w-full aspect-[16/8] rounded-xl mb-4 border border-white/8 overflow-hidden bg-white/5">
            {!imgLoaded && (
              <div className="w-full h-full animate-pulse bg-white/5" />
            )}
            <img
              src={project.Img}
              alt={project.Title}
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-opacity duration-300 ${imgLoaded ? "opacity-100" : "opacity-0 absolute"}`}
            />
          </div>
        )}
        <h3 className="font-semibold text-white text-base mb-1">
          {project.Title}
        </h3>
        {project.Description && (
          <p className="text-gray-400 text-xs mb-3 line-clamp-2 leading-relaxed">
            {project.Description}
          </p>
        )}
        {project.TechStack?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.TechStack.slice(0, 3).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/25 text-indigo-300 text-xs"
              >
                {t}
              </span>
            ))}
            {project.TechStack.length > 3 && (
              <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs">
                +{project.TechStack.length - 3}
              </span>
            )}
          </div>
        )}
        <div className="mt-auto flex items-center justify-start gap-3 pt-2 border-t border-white/8">
          {project.Link && (
            <a
              href={project.Link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-colors text-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
          {project.Github && (
            <a
              href={project.Github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-colors text-xs"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </CardExtra>
  );
};

const SkeletonCardExtra = () => (
  <div className="relative">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-10" />
    <div className="relative bg-white/5 border border-white/12 rounded-2xl p-4 flex flex-col gap-3">
      <div className="w-full aspect-[16/8] bg-white/5 animate-pulse rounded-xl" />
      <div className="h-4 bg-white/5 animate-pulse rounded-lg w-2/3" />
      <div className="h-3 bg-white/5 animate-pulse rounded-lg w-full" />
      <div className="h-3 bg-white/5 animate-pulse rounded-lg w-4/5" />
      <div className="flex gap-1.5 mt-1">
        <div className="h-5 w-16 bg-white/5 animate-pulse rounded-full" />
        <div className="h-5 w-12 bg-white/5 animate-pulse rounded-full" />
      </div>
      <div className="flex gap-2 pt-2 border-t border-white/8 mt-auto">
        <div className="h-7 w-20 bg-white/5 animate-pulse rounded-lg" />
        <div className="h-7 w-20 bg-white/5 animate-pulse rounded-lg" />
      </div>
    </div>
  </div>
);

// 👇 البيانات الثابتة للمشاريع (9 مشاريع)
const staticProjects = [
  {
    id: 1,
    Title: "Project Simo",
    Description: "Full-featured e-commerce platform with cart, checkout, and payment integration.",
    Img: "/simo.png",
    Link: "https://example.com/ecommerce",
    Github: "https://github.com/username/ecommerce",
    TechStack: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    id: 2,
    Title: "Project 1",
    Description: "Productivity app for managing tasks, projects, and team collaboration.",
    Img: "/moad.png",
    Link: "https://example.com/taskapp",
    Github: "https://github.com/username/taskapp",
    TechStack: ["React", "Tailwind", "Supabase", "DnD"],
  },
  {
    id: 3,
    Title: "Project 2",
    Description: "Real-time weather application with 7-day forecast and interactive maps.",
    Img: "/soufien.png",
    Link: "https://example.com/weather",
    Github: "https://github.com/username/weather",
    TechStack: ["JavaScript", "OpenWeather API", "Chart.js"],
  },
  {
    id: 4,
    Title: "Project 3",
    Description: "Generate unique images from text descriptions using AI.",
    Img: "/ismail.png",
    Link: "https://example.com/ai-image",
    Github: "https://github.com/username/ai-image",
    TechStack: ["React", "OpenAI API", "Tailwind"],
  },
  {
    id: 5,
    Title: "Project 4",
    Description: "Analytics dashboard for tracking social media metrics and engagement.",
    Img: "/idriss.png",
    Link: "https://example.com/social-dashboard",
    Github: "https://github.com/username/social-dashboard",
    TechStack: ["Vue.js", "D3.js", "Firebase"],
  },
  {
    id: 6,
    Title: "Project 5",
    Description: "Modern and responsive portfolio template for developers and designers.",
    Img: "/celia.png",
    Link: "https://example.com/celia",
    Github: "https://github.com/username/celia",
    TechStack: ["React", "Tailwind", "Framer Motion"],
  },
  {
    id: 7,
    Title: "Project 6",
    Description: "Awesome project with great features and modern design.",
    Img: "/salima.png",
    Link: "https://example.com/salima",
    Github: "https://github.com/username/salima",
    TechStack: ["React", "Node.js", "MongoDB", "Tailwind"],
  },
  
  
];

const ProjectsExtra = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [useSupabase, setUseSupabase] = useState(false);

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      
      if (useSupabase) {
        try {
          const { data, error } = await supabase
            .from("projects")
            .select("*")
            .order("created_at", { ascending: false });
          
          if (error) throw error;
          if (data) setProjects(data);
        } catch (error) {
          console.error("Error fetching projects:", error.message);
          setProjects(staticProjects);
        }
      } else {
        setProjects(staticProjects);
      }
      
      setLoading(false);
    };
    
    fetchProjects();
  }, [useSupabase]);

  return (
    <div className="md:px-[10%] px-[5%] w-full py-10 bg-[#030014]" id="ExtraProjects">
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
          <span style={{
            color: '#6366f1',
            backgroundImage: 'linear-gradient(45deg, #6366f1 10%, #a855f7 93%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            More Projects
          </span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
          Here are additional projects I've worked on.
        </p>
      </div>

      <div className="container-extra mx-auto flex justify-center items-center overflow-hidden">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
            {Array.from({ length: 9 }).map((_, index) => (
              <SkeletonCardExtra key={index} />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <CardExtra>
            <div className="p-16 text-center">
              <FolderGit2 className="w-10 h-10 text-gray-700 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">
                No projects available yet.
              </p>
            </div>
          </CardExtra>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
            {projects.map((project, index) => (
              <div
                key={project.id || index}
                data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
              >
                <ProjectCardExtra project={project} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsExtra;