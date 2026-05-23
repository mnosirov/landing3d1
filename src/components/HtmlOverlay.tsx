import React, { useState } from "react";
import {
  Sparkles,
  BookOpen,
  ArrowDown,
  Cpu,
  Layers,
  Globe,
  Send,
  Github,
  ExternalLink,
  CheckCircle,
  Mail,
  User,
  MessageSquare,
  Award
} from "lucide-react";
import { ProjectItem, SkillItem, ContactData, PreloaderState } from "../types";

interface HtmlOverlayProps {
  progressState: PreloaderState;
  onEnterApp: () => void;
  activeCategory: string | null;
  setActiveCategory: (cat: string | null) => void;
  activeProjectHover: string | null;
  setActiveProjectHover: (proj: string | null) => void;
}

// Sample custom projects
const projects: ProjectItem[] = [
  {
    id: "proj_0",
    title: "Soliq Portal Dashboard",
    category: "Full-Stack Web App",
    description: "Suyuq metal interaktiv grafiklari va mikroxizmatlar arxitekturasiga ega soliq to'lovchining shaxsiy kabinet tizimi.",
    tech: ["React", "TypeScript", "D3.js", "Docker", "Node.js"],
    color: "#ff007f",
    imageSeed: "cyber_dashboard",
    url: "https://soliq.uz"
  },
  {
    id: "proj_1",
    title: "Cyber Ring Engine",
    category: "3D Animation & WebGL",
    description: "Three.js va shaderlar yordamida yaratilgan, foydalanuvchi bilan interaktiv aloqaga kirishuvchi zarrachalar halqasi.",
    tech: ["Three.js", "GLSL shaders", "GSAP ScrollTrigger"],
    color: "#8b5cf6",
    imageSeed: "particle_ring",
    url: "https://github.com"
  },
  {
    id: "proj_2",
    title: "Metaverse Bookshelf",
    category: "Creative E-Commerce",
    description: "Real vaqt rejimidagi virtual 3D kitob javoni va navigatsiya navigatsiyasi. Foydalanuvchilar kitoblarni 3D varoqlab ko'rishadi.",
    tech: ["React Three Fiber", "Web Audio API", "Tailwind CSS"],
    color: "#00f0ff",
    imageSeed: "meta_books",
    url: "https://metaverse.uz"
  }
];

// Sample skills
const skills: SkillItem[] = [
  // 3D Category
  { id: "sk1", name: "Three.js / WebGL", level: 92, category: "3D & Animation" },
  { id: "sk2", name: "GLSL Shader custom dev", level: 85, category: "3D & Animation" },
  { id: "sk3", name: "GSAP (ScrollTrigger / Morph)", level: 95, category: "3D & Animation" },
  // Core FE
  { id: "sk4", name: "React / Vite / Next.js", level: 95, category: "Core Front-end" },
  { id: "sk5", name: "TypeScript Core / Architecture", level: 90, category: "Core Front-end" },
  { id: "sk6", name: "Tailwind CSS & Web UI Layouts", level: 98, category: "Core Front-end" },
  // Design
  { id: "sk7", name: "UI/UX Modeling & Blender", level: 82, category: "Design & UX" },
  { id: "sk8", name: "Kinetic Interactive Typography", level: 90, category: "Design & UX" },
];

export default function HtmlOverlay({
  progressState,
  onEnterApp,
  activeCategory,
  setActiveCategory,
  activeProjectHover,
  setActiveProjectHover,
}: HtmlOverlayProps) {
  // Modal state for viewing active project
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Contact form submission state
  const [formData, setFormData] = useState<ContactData>({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitStatus("sending");
    // Simulate high-end backend pipeline send
    setTimeout(() => {
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitStatus("idle"), 4000);
    }, 1500);
  };

  // Helper handling smooth GSAP Scrolling anchors
  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full z-10 select-text">
      {/* =========================================================
          SECTION 0: PRELOADER (HOLOGRAPHIC TRANSITIONS SCREEN)
          ========================================================= */}
      {progressState.active && (
        <div
          id="preloader-overlay"
          className="fixed inset-0 bg-[#040407] z-50 flex flex-col justify-between items-center p-8 md:p-12 transition-opacity duration-700"
          style={{ opacity: progressState.active ? 1 : 0 }}
        >
          {/* Logo element */}
          <div className="w-full flex justify-between items-center">
            <div className="flex items-center gap-2 font-display font-medium text-sm tracking-widest text-[#00f0ff]">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>MUHAMMAD ALI</span>
            </div>
            <span className="font-mono text-xs text-gray-500">2026 UTC CLOCK ACTIVE</span>
          </div>

          {/* Loading core presentation */}
          <div className="text-center max-w-xl px-4">
            <div className="font-mono text-[9px] uppercase tracking-widest text-pink-500 mb-2">
              Kinetik Tizim Yuklanmoqda...
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight mb-4">
              RAQAMLI HIKOYALAR &
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
                TRANSFORMATSIYA
              </span>
            </h1>
            <p className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed mb-6">
              Raqamli dunyoda 3D vizuallar, gologramma zarralari va kinetik interaktiv animatsiyalar orqali haqiqiy tajribalarga ega bo'ling.
            </p>

            {/* Glowing circular progress bar */}
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-48 bg-zinc-950/80 border border-zinc-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-500 to-[#00f0ff] h-full duration-150 transition-all shadow-[0_0_12px_rgba(236,72,153,0.6)]"
                  style={{ width: `${progressState.progress}%` }}
                />
              </div>
              <span className="font-mono text-xs text-[#00f0ff] font-semibold w-8">
                {progressState.progress}%
              </span>
            </div>
          </div>

          {/* Enter program triggers when preloaded (100%) */}
          <div className="w-full max-w-xs flex justify-center pb-6">
            {progressState.loaded ? (
              <button
                id="btn-cinematic-enter"
                onClick={onEnterApp}
                className="glow-btn relative px-8 py-3.5 bg-zinc-950 border border-zinc-700 hover:border-pink-500 text-white rounded-lg text-xs font-semibold tracking-widest uppercase transition-all duration-300 w-full hover:scale-105 cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(236,72,153,0.3)] animate-float"
              >
                <BookOpen className="w-4 h-4 text-pink-500" />
                <span>KITOBLASH VA KIRISH</span>
              </button>
            ) : (
              <div className="font-mono text-[10px] text-zinc-500 tracking-wider">
                Yadro zarrachalari birlashtirilmoqda...
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
          HTML SCROLL CONTAINERS DRIVING SCROLL_TRIGGER
          ========================================================= */}
      <div id="app-scroll-container" className="w-full relative">
        {/* ==========================================
            HERO SECTION
            ========================================== */}
        <section
          id="hero"
          className="min-h-screen w-full relative flex flex-col justify-between items-center p-8 md:p-16"
        >
          {/* Header standard profile */}
          <div className="w-full flex justify-between items-center max-w-7xl">
            <div className="font-display font-medium text-zinc-200 tracking-widest text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
              <span>MUHAMMAD ALI</span>
            </div>
            
            <button
              onClick={() => navigateToSection("contact")}
              className="px-4 py-2 bg-zinc-950/60 border border-zinc-800 hover:border-pink-500/50 rounded-full text-zinc-400 hover:text-white font-sans text-xs transition-all duration-300"
            >
              Aloqa
            </button>
          </div>

          {/* Core Right/Left dual layout styled around 3D open book */}
          <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center my-auto">
            {/* Left page area (Slight placeholder for spacing left of book center) */}
            <div className="opacity-0 md:opacity-100 flex flex-col items-start gap-4">
              <span className="px-3 py-1 bg-zinc-950/80 border border-zinc-800 rounded-full text-zinc-500 font-mono text-[10px] uppercase tracking-widest flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-[#00f0ff]" />
                Interactive Depth-Map Parallax
              </span>
            </div>

            {/* Right page visual content (overlays nicely behind right side of physical book) */}
            <div className="flex flex-col items-start text-left gap-6 md:pl-10">
              <div className="font-mono text-[11px] uppercase tracking-widest text-pink-500">
                Front-End Web Developer & WebGL Expert
              </div>
              
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight">
                Hayratlanarli
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-purple-500 to-pink-500">
                  3D Tajribalar
                </span>
              </h1>

              <p className="text-zinc-400 font-sans text-sm md:text-base leading-relaxed max-w-md">
                Men foydalanuvchilar harakatlariga, scroll va sichqoncha kinetikasiga reaktiv bo'lgan yuqori faol interfeyslar va 3D raqamli hikoyalarni kodlayman.
              </p>

              {/* Glowing CTA Button */}
              <div id="btn-call-to-action" className="flex items-center gap-4 mt-2">
                <button
                  onClick={() => navigateToSection("about")}
                  className="glow-btn relative px-6 py-3 bg-zinc-950 border border-zinc-800 hover:border-[#00f0ff] text-white rounded-lg text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer"
                >
                  <span>CUBENI ISHLATISH</span>
                  <ArrowDown className="w-4 h-4 text-[#00f0ff]" />
                </button>
              </div>
            </div>
          </div>

          {/* Indicator scroll prompt */}
          <div className="flex flex-col items-center gap-1.5 opacity-60 animate-bounce cursor-pointer" onClick={() => navigateToSection("about")}>
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">Pastga siljiting</span>
            <ArrowDown className="w-4 h-4 text-pink-500" />
          </div>
        </section>


        {/* ==========================================
            ABOUT & SKILLS SECTION
            ========================================== */}
        <section
          id="about"
          className="min-h-screen w-full relative flex flex-col justify-center items-center p-8 md:p-16 bg-[#040407]/90 border-t border-zinc-900"
        >
          <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Core textual grid and interactive category hover blocks */}
            <div className="flex flex-col items-start text-left gap-6 order-2 md:order-1">
              <span className="font-mono text-xs uppercase tracking-widest text-[#00f0ff] flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Golografik Modulli Kub va Ko'nikmalar
              </span>
              
              <h2 className="font-display font-semibold text-3xl md:text-4xl text-white tracking-tight">
                Mening Texnik
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                  Ko'nikma Portfelim
                </span>
              </h2>

              <p className="text-zinc-400 font-sans text-sm leading-relaxed max-w-lg">
                Markazdagi shishasimon golografik kub sichqoncha koordinatalari orqali physics-parallax bilan moslashadi. Quyidagi bo'limlar ustiga sichqonchani olib kelish orqali kubning individual bo'g'inlarini interaktiv ravishda boshqara olasiz.
              </p>

              {/* Skills Interactive categories */}
              <div className="w-full flex flex-col gap-3 mt-2">
                
                {/* Visualizer Row 1 */}
                <div
                  onMouseEnter={() => setActiveCategory("3d")}
                  onMouseLeave={() => setActiveCategory(null)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col gap-2 ${
                    activeCategory === "3d"
                      ? "bg-zinc-900/60 border-pink-500/50 shadow-[0_0_15px_rgba(236,72,153,0.15)] translate-x-1.5"
                      : "bg-zinc-950/40 border-zinc-800/40"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-display font-medium text-sm text-zinc-100 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                      3D & Kinetik Animatsiyalar (Three.js / GLSL)
                    </span>
                    <span className="font-mono text-xs text-pink-500">Active Zoom</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {skills
                      .filter((s) => s.category === "3D & Animation")
                      .map((s) => (
                        <span key={s.id} className="px-2 py-0.5 bg-zinc-950 border border-zinc-850 rounded text-[10px] font-mono text-zinc-400">
                          {s.name} ({s.level}%)
                        </span>
                      ))}
                  </div>
                </div>

                {/* Visualizer Row 2 */}
                <div
                  onMouseEnter={() => setActiveCategory("fe")}
                  onMouseLeave={() => setActiveCategory(null)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col gap-2 ${
                    activeCategory === "fe"
                      ? "bg-zinc-900/60 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)] translate-x-1.5"
                      : "bg-zinc-950/40 border-zinc-800/40"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-display font-medium text-sm text-zinc-100 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      Kuchli Zamonaviy Front-End (React / Next.js)
                    </span>
                    <span className="font-mono text-xs text-blue-500">Active Lift</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {skills
                      .filter((s) => s.category === "Core Front-end")
                      .map((s) => (
                        <span key={s.id} className="px-2 py-0.5 bg-zinc-950 border border-zinc-850 rounded text-[10px] font-mono text-zinc-400">
                          {s.name} ({s.level}%)
                        </span>
                      ))}
                  </div>
                </div>

                {/* Visualizer Row 3 */}
                <div
                  onMouseEnter={() => setActiveCategory("design")}
                  onMouseLeave={() => setActiveCategory(null)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col gap-2 ${
                    activeCategory === "design"
                      ? "bg-zinc-900/60 border-purple-500/50 shadow-[0_0_15px_rgba(139,92,246,0.15)] translate-x-1.5"
                      : "bg-zinc-950/40 border-zinc-800/40"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-display font-medium text-sm text-zinc-100 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      Foydalanuvchi Tajribasi & Interaktiv UI elementlar
                    </span>
                    <span className="font-mono text-xs text-purple-500">Active Twist</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {skills
                      .filter((s) => s.category === "Design & UX")
                      .map((s) => (
                        <span key={s.id} className="px-2 py-0.5 bg-zinc-950 border border-zinc-850 rounded text-[10px] font-mono text-zinc-400">
                          {s.name} ({s.level}%)
                        </span>
                      ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Right side spacer for rotating 3D Modular Cube */}
            <div className="h-64 md:h-96 order-1 md:order-2 flex items-center justify-center pointer-events-none">
              <div className="bg-zinc-900/10 border border-zinc-850/20 backdrop-blur-sm p-4 rounded-2xl text-center flex flex-col gap-1.5">
                <span className="font-mono text-[9px] text-[#00f0ff] uppercase tracking-widest">3D MODULAR PERSPECTIVE</span>
                <span className="text-[10px] text-zinc-500 font-sans">Aylanish burchagini mouse koordinatasi orqali sinab ko'ring</span>
              </div>
            </div>

          </div>
        </section>


        {/* ==========================================
            PORTFOLIO / PROJECTS SECTION
            ========================================== */}
        <section
          id="projects"
          className="min-h-screen w-full relative flex flex-col justify-center items-center p-8 md:p-16 bg-[#030305]/95 border-t border-zinc-950"
        >
          <div className="w-full max-w-7xl flex flex-col gap-12">
            
            <div className="flex flex-col items-center text-center gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-pink-500 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-pink-400" />
                Interaktiv Suyuq Portallar
              </span>
              
              <h2 className="font-display font-medium text-3xl md:text-5xl text-white tracking-tight">
                Mening So'nggi Loyihalarim
              </h2>
              
              <p className="text-zinc-450 font-sans text-sm max-w-lg leading-relaxed">
                Loyihalar ustiga kursorni olib boring. Markazdagi suyuq metal portallari (simob effekti) tinchlanib, ushbu loyihalarni render qiladi.
              </p>
            </div>

            {/* Interactive Grid of 3 Projects synced to Portals */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              {projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  id={`card-${proj.id}`}
                  onMouseEnter={() => setActiveProjectHover(proj.id)}
                  onMouseLeave={() => setActiveProjectHover(null)}
                  onClick={() => setSelectedProject(proj)}
                  className={`p-6 rounded-2xl border bg-zinc-950/70 backdrop-blur-md transition-all duration-300 cursor-pointer flex flex-col justify-between group h-72 relative ${
                    activeProjectHover === proj.id
                      ? "border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.25)] translate-y-[-6px]"
                      : "border-zinc-850"
                  }`}
                >
                  {/* Subtle index glow */}
                  <div className="absolute top-4 right-6 font-mono text-3xl font-black text-zinc-900 group-hover:text-pink-900/30 transition-colors duration-300">
                    0{idx + 1}
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      {proj.category}
                    </span>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-pink-400 transition-colors duration-300">
                      {proj.title}
                    </h3>
                    <p className="text-zinc-400 font-sans text-xs leading-relaxed mt-2">
                      {proj.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 mt-4">
                    <div className="flex flex-wrap gap-1">
                      {proj.tech.map((t) => (
                        <span key={t} className="px-1.5 py-0.5 bg-zinc-900/85 border border-zinc-800 rounded font-mono text-[9px] text-zinc-400">
                          {t}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-xs text-[#00f0ff] font-semibold invisible group-hover:visible transition-all">
                      <span>Loyiha tafsilotlari</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Helper overlay advice for Portals */}
            <div className="w-full text-center mt-4">
              <span className="font-mono text-[10px] text-zinc-500 tracking-wider">
                💡 Portallar Three.js Shader Material displacement va vaqt (uTime) parametrlari bilan hisoblanmoqda.
              </span>
            </div>

          </div>
        </section>


        {/* ==========================================
            CONTACT SECTION
            ========================================== */}
        <section
          id="contact"
          className="min-h-screen w-full relative flex flex-col justify-center items-center p-8 md:p-16 border-t border-zinc-900 bg-[#020204]/98"
        >
          {/* Main Container positioned beautifully in front of Gravity Well */}
          <div className="w-full max-w-xl flex flex-col gap-8 relative z-25">
            
            <div className="flex flex-col items-center text-center gap-2">
              <span className="px-3 py-1 bg-zinc-950/80 border border-zinc-800 rounded-full text-zinc-500 font-mono text-[10px] uppercase tracking-widest flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
                Interaktiv Gravitatsiya Maydoni
              </span>
              
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight">
                Menga Xabar Qoldiring
              </h2>
              
              <p className="text-zinc-400 font-sans text-xs md:text-sm leading-relaxed max-w-md">
                Orqadagi zarralar sichqoncha harakatingizga qarab tortiladi. Men bilan bog'lanish uchun quyidagi formani to'ldiring!
              </p>
            </div>

            {/* Glowing form */}
            <form
              onSubmit={handleFormSubmit}
              className="p-6 md:p-8 rounded-2xl border border-zinc-800 bg-zinc-950/80 backdrop-blur-xl flex flex-col gap-4 shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            >
              {submitStatus === "success" ? (
                <div className="flex flex-col items-center text-center py-10 gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center animate-bounce">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">Xabaringiz Qabul Qilindi!</h3>
                  <p className="text-zinc-400 font-sans text-xs">
                    Islohatlar va takliflar uchun tashakkur, tez orada javob yuboraman.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="input-name" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                        Ismingiz *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                        <input
                          id="input-name"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="F.I.SH."
                          className="w-full pl-9 pr-4 py-2.5 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 focus:border-pink-500 rounded-lg text-xs font-sans text-white focus:outline-none transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="input-email" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                        Email Manzilingiz *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                        <input
                          id="input-email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="pochta@manzil.uz"
                          className="w-full pl-9 pr-4 py-2.5 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 focus:border-[#00f0ff] rounded-lg text-xs font-sans text-white focus:outline-none transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="input-subject" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                      Mavzu
                    </label>
                    <input
                      id="input-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Biznes taklif / Hamkorlik"
                      className="w-full px-4 py-2.5 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 focus:border-purple-500 rounded-lg text-xs font-sans text-white focus:outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="input-message" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                      Xabar Matni *
                    </label>
                    <textarea
                      id="input-message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Loyihangiz to'g'risida qisqacha ma'lumot qoldiring..."
                      className="w-full px-4 py-2.5 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 focus:border-pink-500 rounded-lg text-xs font-sans text-white focus:outline-none transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Submission Glowing Button */}
                  <button
                    id="btn-submit-message"
                    type="submit"
                    disabled={submitStatus === "sending"}
                    className="glow-btn relative px-6 py-3.5 bg-zinc-950 border border-zinc-700 hover:border-pink-500 text-white rounded-lg text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
                  >
                    <span>{submitStatus === "sending" ? "YUBORILMOQDA..." : "XABARNI YUBORISH"}</span>
                    <Send className="w-4 h-4 text-[#00f0ff]" />
                  </button>
                </>
              )}
            </form>

            {/* Custom footer signature matching beautiful Swiss style */}
            <div className="flex justify-between items-center text-zinc-500 font-mono text-[9px] px-2">
              <span>DESIGNED BY MUHAMMAD ALI</span>
              <span>2026 COGNITIVE SYSTEMS CO.</span>
            </div>

          </div>
        </section>
      </div>

      {/* =========================================================
          LUXURIOUS DRAWER MODAL FOR PROJECT DETAIL INQUIRY
          ========================================================= */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-zinc-950 border border-zinc-850 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(236,72,153,0.3)]">
            
            {/* Elegant header */}
            <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-[#07070a]/50">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#00f0ff]">
                  Loyiha Tafsilotlari Tahlili
                </span>
                <h3 className="font-display font-bold text-xl text-white">
                  {selectedProject.title}
                </h3>
              </div>
              
              <button
                onClick={() => setSelectedProject(null)}
                className="px-3 py-1 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded text-xs transition duration-200"
              >
                Yopish
              </button>
            </div>

            {/* Contents */}
            <div className="p-6 flex flex-col gap-6">
              
              <div className="flex flex-col gap-2">
                <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                  Loyiha Haqida Qisqacha
                </h4>
                <p className="text-zinc-300 font-sans text-sm leading-relaxed">
                  {selectedProject.description} Ushbu loyiha zamonaviy frontend texnologiyalari, murakkab animatsiyalar va 60fps tezlikdagi animatsiyalar yordamida ishlangan bo'lib, yuqori konversiya darajasiga va ajoyib kinetik navigatsiyaga ega.
                </p>
              </div>

              {/* Technologies list with cute icons */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-900/40 border border-zinc-850/40 rounded-xl flex flex-col gap-2">
                  <h5 className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-pink-500" />
                    Texnologiyalar
                  </h5>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="px-1.5 py-0.5 bg-zinc-950 border border-zinc-800 rounded font-mono text-[9px] text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-zinc-900/40 border border-zinc-850/40 rounded-xl flex flex-col gap-2">
                  <h5 className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#00f0ff]" />
                    Havolalar
                  </h5>
                  <div className="flex flex-col gap-1.5 mt-1">
                    {selectedProject.url && (
                      <a
                        href={selectedProject.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-mono text-[#00f0ff] hover:underline flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Loyiha Demo Sayti
                      </a>
                    )}
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-mono text-zinc-400 hover:underline flex items-center gap-1"
                    >
                      <Github className="w-3 h-3" />
                      Manba Kodu (GitHub)
                    </a>
                  </div>
                </div>
              </div>

              {/* Showcase Procedural Visual Representation */}
              <div className="p-4 bg-[#050508] border border-zinc-900 rounded-xl text-center">
                <div className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-1.5">
                  Three.js Procedural Wireframe Mockup
                </div>
                <div className="h-28 bg-[#09090e] border border-dashed border-zinc-800 rounded-lg flex flex-col items-center justify-center gap-2">
                  <span className="w-8 h-8 rounded-full border-2 border-dashed border-pink-500/60 animate-spin" />
                  <span className="font-mono text-[10px] text-zinc-400">
                    Suyuq {selectedProject.title} Simolyatsiyasi
                  </span>
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="p-4 bg-[#07070a]/50 border-t border-zinc-900 flex justify-end gap-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-[#00f0ff] text-white font-mono text-[10px] tracking-wider rounded-lg font-bold uppercase transition duration-300 hover:opacity-95"
              >
                Tushunarli
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
