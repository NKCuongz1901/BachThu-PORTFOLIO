import React, { useState } from "react";
import {
  Search,
  MessageSquare,
  Calendar,
  FileText,
  Sparkles,
  Cpu,
  TrendingUp,
  Users,
  Globe,
  Layers,
  Award,
  ChevronRight,
  ArrowRight,
  Mail,
  Linkedin,
  FileDown,
  Info,
  Sliders,
  CheckCircle,
  HelpCircle,
} from "lucide-react";
import { PORTFOLIO_DATA, Project } from "./data";
import { ImagePlaceholder } from "./components/ImagePlaceholder";
import { ImageEditorStudio } from "./components/ImageEditorStudio";
import { PortfolioModal } from "./components/PortfolioModal";
import { PortfolioChatbot } from "./components/PortfolioChatbot";

export default function App() {
  // Global state for edited image mapping (key: placeholderId, value: base64Data)
  const [customImages, setCustomImages] = useState<Record<string, string>>({
    "hero-portrait": "/image/porfolio.png",
    "card-thumb-viet-thuong-music": "/image/viet-thuong-endorsed-brands.png",
    "modal-hero-viet-thuong-music": "/image/viet-thuong-thumb.png",
    "modal-event-viet-thuong-music-0": "/image/viet-thuong-endorsed-brands.png",
    "modal-event-viet-thuong-music-1": "/image/viet-thuong-youth-segment.png",
    "modal-social-viet-thuong-music-0": "/image/viet-thuong-swot.png",
    "modal-social-viet-thuong-music-1": "/image/viet-thuong-market-size.png",
    "modal-social-viet-thuong-music-2":
      "/image/viet-thuong-consumer-trends.png",
    "card-thumb-loreal": "/image/loreal-15th-anniversary.png",
    "modal-hero-loreal": "/image/loreal-15th-anniversary.png",
    "modal-event-loreal-0": "/image/loreal-sov-ranking.png",
    "card-thumb-vinamilk": "/image/vinamilk-proposal-thumb.png",
    "modal-hero-vinamilk": "/image/vinamilk-content-direction.png",
    "freelance-nha-tot-img-0": "/image/nha-tot-asset.png",
    "freelance-nha-tot-img-1": "/image/nha-tot-social-guidelines.png",
    "freelance-koichi-studio-img-0": "/image/koichi-studio-asset.png",
    "freelance-koichi-studio-img-1":
      "/image/koichi-studio-audience-strategy.png",
    "freelance-acnes-rohto-img-0": "/image/acnes-threads-content.png",
  });

  // State for targeting placeholders inside the Image Editor Studio
  const [activePlaceholderId, setActivePlaceholderId] = useState<string | null>(
    "hero-portrait",
  );
  const [activePlaceholderLabel, setActivePlaceholderLabel] = useState<
    string | null
  >("Insert Professional Portrait");

  // State for selected project details modal
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Global handler for clicking any image placeholder
  const handlePlaceholderClick = (id: string, label: string) => {
    setActivePlaceholderId(id);
    setActivePlaceholderLabel(label);

    // Smooth scroll to Editor Studio section
    const editorSection = document.getElementById("editor-studio-section");
    if (editorSection) {
      editorSection.scrollIntoView({ behavior: "smooth", block: "center" });

      // Add temporary highlight glow to editor section
      editorSection.classList.add("ring-1", "ring-neutral-400", "scale-[1.01]");
      setTimeout(() => {
        editorSection.classList.remove(
          "ring-1",
          "ring-neutral-400",
          "scale-[1.01]",
        );
      }, 1000);
    }
  };

  // Applying base64 edited image back to the portfolio state
  const handleApplyImage = (id: string, base64Data: string) => {
    setCustomImages((prev) => ({
      ...prev,
      [id]: base64Data,
    }));
  };

  // Map icons for "What I Do" list
  const getIconForWhatIDo = (title: string) => {
    switch (title) {
      case "Consumer Research":
        return <Search className="w-4 h-4 text-white" />;
      case "Communication Strategy":
        return <MessageSquare className="w-4 h-4 text-white" />;
      case "Campaign Planning":
        return <Calendar className="w-4 h-4 text-white" />;
      case "Content Strategy":
        return <FileText className="w-4 h-4 text-white" />;
      case "Brand Activation":
        return <Sparkles className="w-4 h-4 text-white" />;
      case "Digital Campaign":
        return <Cpu className="w-4 h-4 text-white" />;
      case "Performance Optimization":
        return <TrendingUp className="w-4 h-4 text-white" />;
      case "Partnership Strategy":
        return <Users className="w-4 h-4 text-white" />;
      case "Community Growth":
        return <Globe className="w-4 h-4 text-white" />;
      case "Integrated Marketing":
      default:
        return <Layers className="w-4 h-4 text-white" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#F5F5F5] selection:bg-white selection:text-black">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-30 bg-[#121212]/80 backdrop-blur-md border-b border-neutral-900/60 py-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-mono uppercase tracking-widest text-neutral-400 font-bold hover:text-white transition-colors duration-300">
              BẠCH THƯ
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-neutral-600" />
            <span className="hidden sm:inline-block text-[10px] font-mono tracking-wider text-neutral-500 uppercase">
              MARKETING PORTFOLIO
            </span>
          </div>

          <nav className="flex items-center gap-6">
            <a
              href="#about"
              className="text-xs font-mono uppercase text-neutral-400 hover:text-white transition-colors duration-300 tracking-wider"
            >
              Who I Am
            </a>
            <a
              href="#work"
              className="text-xs font-mono uppercase text-neutral-400 hover:text-white transition-colors duration-300 tracking-wider"
            >
              Work
            </a>
            <a
              href="#freelance"
              className="text-xs font-mono uppercase text-neutral-400 hover:text-white transition-colors duration-300 tracking-wider"
            >
              Projects
            </a>
            <a
              href="#editor-studio-section"
              className="text-xs font-mono uppercase text-white bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full hover:bg-neutral-800 transition-all duration-300 tracking-wider"
            >
              Studio
            </a>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-24 md:space-y-36">
        {/* 1. HERO SECTION (2 Columns Desktop, 1 Mobile) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              {/* <span className="text-xs font-mono tracking-widest uppercase text-neutral-500">
                CREATIVE & MARKETING PORTFOLIO
              </span> */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                <span className="text-[100px]">HOME.</span>
                <br /> I connect Business Objectives - Human Insight - Creative
                Ideas into campaigns people actually remember.
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-sans text-xs font-bold rounded-full hover:bg-neutral-200 transition-all duration-300 uppercase tracking-widest hover:translate-x-1"
              >
                View My Work ↓
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white font-sans text-xs font-bold rounded-full transition-all duration-300 uppercase tracking-widest"
              >
                Let's Discuss
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              {/* Luxury Frame design */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-neutral-800 via-neutral-900 to-neutral-800 opacity-50 blur-lg" />
              <ImagePlaceholder
                id="hero-portrait"
                label="Insert Professional Portrait"
                aspectRatio="portrait"
                customImage={customImages["hero-portrait"]}
                onClick={handlePlaceholderClick}
                className="rounded-2xl border border-neutral-800/80 p-1 bg-neutral-950/60"
              />
            </div>
          </div>
        </section>

        {/* 2. WHO I AM & PHILOSOPHY */}
        <section id="about" className="space-y-16 scroll-mt-24">
          {/* Section Divider Header */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              01 / WHO I AM
            </span>
            <div className="h-[1px] flex-1 bg-neutral-900" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                Planner who turns Consumer Behaviour into Business Growth. ↓
              </h2>

              <div className="space-y-2">
                <p className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                  What defines me?:
                </p>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.whoIAm.attributes.map((attr, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:border-neutral-700 transition-colors cursor-default"
                    >
                      {attr}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-neutral-950/40 border border-neutral-900 rounded-2xl p-6 md:p-8 space-y-6">
              <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                MY PLANNING PHILOSOPHY
              </h3>
              <p className="text-base sm:text-lg text-neutral-300 font-sans leading-relaxed">
                "I enjoy solving business problems more than creating
                advertisements. For me, every campaign starts with understanding
                people before creating communication. That's why planning
                naturally became my career."
              </p>
            </div>
          </div>

          {/* Planning Strategic Process */}
          <div className="space-y-8 pt-8">
            <div className="space-y-1">
              <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                THE STRATEGIC MATRIX
              </p>
              <h3 className="text-xl font-bold text-white tracking-tight">
                My Methodology
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {PORTFOLIO_DATA.whoIAm.process.map((p, index) => (
                <div
                  key={index}
                  className="bg-neutral-950/60 border border-neutral-900/60 rounded-xl p-5 hover:border-neutral-800 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono text-neutral-600 font-bold group-hover:text-neutral-400">
                      0{index + 1}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase">
                      STEP
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white tracking-tight mb-2 flex items-center gap-1">
                    {p.step}{" "}
                    <ChevronRight className="w-3 h-3 text-neutral-600 group-hover:translate-x-1 transition-transform" />
                  </h4>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WHAT I DO */}
        <section className="space-y-16">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              02 / EXPERTISE
            </span>
            <div className="h-[1px] flex-1 bg-neutral-900" />
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                TACTICAL MATRIX
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                What I Do
              </h2>
            </div>

            {/* Grid Layout of Minimal Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PORTFOLIO_DATA.whatIDo.map((item, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl border border-neutral-900 bg-neutral-950/20 hover:bg-neutral-950/70 hover:border-neutral-800 transition-all duration-300 space-y-4 flex flex-col justify-between"
                >
                  <div className="p-2.5 w-fit rounded bg-neutral-900 border border-neutral-800">
                    {getIconForWhatIDo(item.title)}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-neutral-500 leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SELECTED WORK (Interactive Cards) */}
        <section id="work" className="space-y-16 scroll-mt-24">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              03 / CASE STUDY
            </span>
            <div className="h-[1px] flex-1 bg-neutral-900" />
          </div>

          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                  SELECTED WORK
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Enterprise Campaigns
                </h2>
              </div>
              <p className="text-xs text-neutral-400 font-mono italic max-w-sm">
                *Click any campaign card to explore strategy splits
              </p>
            </div>

            {/* Brand Campaign Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PORTFOLIO_DATA.selectedWork.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group relative bg-neutral-950/50 border border-neutral-900/80 hover:border-neutral-700/80 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 flex flex-col h-full"
                >
                  {/* Visual Placeholder for Card */}
                  <div className="relative">
                    <ImagePlaceholder
                      id={`card-thumb-${project.id}`}
                      label={`${project.brand} KV`}
                      aspectRatio="video"
                      customImage={customImages[`card-thumb-${project.id}`]}
                      onClick={(id, label) => handlePlaceholderClick(id, label)}
                      className="rounded-t-2xl border-b border-neutral-900"
                    />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-neutral-800 text-[9px] font-mono tracking-widest text-neutral-300">
                      CASE ARCHIVE
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">
                          {project.role}
                        </span>
                        <span className="text-[10px] font-mono text-neutral-600 font-semibold">
                          {project.brand}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-neutral-200 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed font-sans">
                        {project.challenge}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-neutral-900/80 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-neutral-400 group-hover:text-white transition-colors">
                      <span>Explore Strategy split</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FREELANCE & SIDE PROJECTS */}
        <section id="freelance" className="space-y-16 scroll-mt-24">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              04 / SIDE PROJECTS
            </span>
            <div className="h-[1px] flex-1 bg-neutral-900" />
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-2xl  font-mono text-neutral-500 uppercase tracking-widest font-bold">
                FREELANCE PROJECTS
              </p>
              {/* <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Independent Activations
              </h2> */}
            </div>

            {/* Grid Layout of side projects */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {PORTFOLIO_DATA.freelanceProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-neutral-950/30 border border-neutral-900 rounded-2xl p-6 md:p-8 space-y-6 hover:border-neutral-800 transition-all duration-300"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                        INDEPENDENT PROJECT
                      </span>
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {proj.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {proj.challenge && (
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
                          Challenge
                        </span>
                        <p className="text-xs text-neutral-400 leading-relaxed font-sans mt-1">
                          {proj.challenge}
                        </p>
                      </div>
                    )}
                    {proj.role && (
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
                          My Role
                        </span>
                        <p className="text-xs text-neutral-300 leading-relaxed font-sans mt-1">
                          {proj.role}
                        </p>
                      </div>
                    )}
                    <div>
                      {proj.role && (
                        <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
                          Strategic Approach
                        </span>
                      )}
                      <p
                        className={`text-xs text-neutral-400 leading-relaxed font-sans${proj.role ? " mt-1" : ""}`}
                      >
                        {proj.description}
                      </p>
                    </div>
                  </div>

                  {/* Outcome with numbers highlighted */}
                  <div className="bg-neutral-900/60 border border-neutral-800/80 rounded-xl p-4">
                    <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
                      Campaign Outcome
                    </span>
                    <p className="text-xs text-white font-medium mt-1 leading-relaxed font-mono">
                      {/* Splitting numbers and highlighting them */}
                      {proj.outcome}
                    </p>
                  </div>

                  {/* 2-3 Prominent Placeholders */}

                  <div className="space-y-2">
                    <p className="text-[9px] font-mono uppercase text-neutral-500 tracking-widest">
                      Independent Assets & BTS
                    </p>
                    {proj.link ? (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group/link"
                      >
                        <div className="grid grid-cols-3 gap-2">
                          {proj.images.map((imgLabel, idx) => (
                            <ImagePlaceholder
                              key={idx}
                              id={`freelance-${proj.id}-img-${idx}`}
                              label={imgLabel}
                              aspectRatio="square"
                              customImage={
                                customImages[`freelance-${proj.id}-img-${idx}`]
                              }
                              onClick={() => {}}
                              className="rounded-lg border-neutral-800 text-[10px] group-hover/link:border-neutral-600 transition-colors"
                            />
                          ))}
                        </div>
                        <span className="inline-block mt-2 text-[10px] font-mono text-neutral-500 group-hover/link:text-white transition-colors">
                          {proj.linkLabel ?? "View project"} →
                        </span>
                      </a>
                    ) : (
                      <div className="grid grid-cols-3 gap-2">
                        {proj.images.map((imgLabel, idx) => (
                          <ImagePlaceholder
                            key={idx}
                            id={`freelance-${proj.id}-img-${idx}`}
                            label={imgLabel}
                            aspectRatio="square"
                            customImage={
                              customImages[`freelance-${proj.id}-img-${idx}`]
                            }
                            onClick={handlePlaceholderClick}
                            className="rounded-lg border-neutral-800 text-[10px]"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. IMPACT & NUMBERS (Animated counters) */}
        <section className="space-y-12">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-mono text-neutral-500 tracking-widest uppercase font-bold">
              05 / CAREER IMPACT
            </span>
            <div className="h-[1px] flex-1 bg-neutral-900" />
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                CUMULATIVE PERFORMANCE
              </p>
              <h2 className="text-sm  tracking-tight text-neutral-500">
                Selected achievements across agency and in-house marketing
                experience
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {PORTFOLIO_DATA.impactNumbers.map((item) => (
                <div
                  key={item.id}
                  className="bg-neutral-950/60 border border-neutral-900 rounded-xl p-5 text-center flex flex-col justify-center items-center hover:border-neutral-800 transition-colors"
                >
                  <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-mono">
                    {item.count}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider mt-1 block">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SKILLS & TOOLS */}
        <section className="space-y-12">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              06 / TOOLKIT
            </span>
            <div className="h-[1px] flex-1 bg-neutral-900" />
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                CAPABILITIES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                SKILLS & TOOLS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-neutral-950/20 border border-neutral-900 rounded-2xl p-6 space-y-4">
                <h3 className="text-xs font-mono text-white tracking-widest uppercase font-bold border-b border-neutral-950 pb-2">
                  CORE SKILLS
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {PORTFOLIO_DATA.skillsAndTools.coreSkills.map(
                    (skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-neutral-900 border border-neutral-800/60 rounded text-[10px] font-mono text-neutral-300"
                      >
                        {skill}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="bg-neutral-950/20 border border-neutral-900 rounded-2xl p-6 space-y-4">
                <h3 className="text-xs font-mono text-white tracking-widest uppercase font-bold border-b border-neutral-950 pb-2">
                  TOOLS
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {PORTFOLIO_DATA.skillsAndTools.tools.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-neutral-900 border border-neutral-800/60 rounded text-[10px] font-mono text-neutral-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. CORE FEATURE: IMAGE EDITOR STUDIO (INTEGRATED) */}
        {/* <section id="editor-studio-section" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              07 / PLAYGROUND
            </span>
            <div className="h-[1px] flex-1 bg-neutral-900" />
          </div>

          <ImageEditorStudio
            activePlaceholderId={activePlaceholderId}
            activePlaceholderLabel={activePlaceholderLabel}
            onApplyImage={handleApplyImage}
            initialImage={
              activePlaceholderId
                ? customImages[activePlaceholderId]
                : undefined
            }
          />
        </section> */}

        {/* 9. CONTACT / FOOTER */}
        <section
          id="contact"
          className="space-y-16 pt-12 pb-6 border-t border-neutral-900 scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono tracking-widest uppercase text-neutral-500">
                INQUIRY & PARTNERSHIPS
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase leading-[1.05]">
                LET'S BUILD SOMETHING TOGETHER
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
                "Great campaigns start with better insights. Let’s connect and
                create ideas that people remember. "
              </p>
            </div>

            <div className="lg:col-span-5 bg-neutral-950/40 border border-neutral-800/60 rounded-2xl p-6 md:p-8 space-y-6">
              <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                DIRECT CHANNELS
              </h3>

              <div className="space-y-4">
                {/* Email link */}
                <a
                  href="mailto:bachthu.workspace@gmail.com"
                  className="flex items-center justify-between p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800/60 hover:border-neutral-700 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                    <div>
                      <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">
                        EMAIL DIRECT
                      </span>
                      <span className="text-xs font-semibold text-white">
                        bachthu.workspace@gmail.com
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:translate-x-1 transition-transform" />
                </a>

                {/* LinkedIn link */}
                <a
                  href="https://www.linkedin.com/in/b%E1%BA%A1ch-th%C6%B0-020318227?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800/60 hover:border-neutral-700 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                    <div>
                      <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">
                        LINKEDIN CONNECTION
                      </span>
                      <span className="text-xs font-semibold text-white">
                        Bạch Thư
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:translate-x-1 transition-transform" />
                </a>

                {/* CV Action Link */}
                <a
                  href="/data/bach-thu-cv.pdf"
                  download="Bach-Thu-CV.pdf"
                  className="flex items-center justify-between p-4 rounded-xl bg-white text-black hover:bg-neutral-200 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <FileDown className="w-4 h-4 text-black" />
                    <div>
                      <span className="block text-[9px] font-mono text-neutral-600 uppercase tracking-wider">
                        CURRICULUM VITAE
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wide">
                        DOWNLOAD MY CV
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-800 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-neutral-900/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] font-mono text-neutral-600 uppercase tracking-wider">
              © 2026 BẠCH THƯ. All Portfolio Copy, Case Insights and
              Methodologies Persisted.
            </p>
            <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
              Designed in Dark Luxury Minimalist Aesthetics.
            </p>
          </div>
        </section>
      </main>

      {/* 10. MULTI-TURN CHATBOT COMPONENT (Representation of Bạch Thư) */}
      <PortfolioChatbot />

      {/* 11. CASE STUDY DETAIL OVERLAY MODAL */}
      {selectedProject && (
        <PortfolioModal
          project={selectedProject}
          isOpen={true}
          onClose={() => setSelectedProject(null)}
          customImages={customImages}
          onPlaceholderClick={handlePlaceholderClick}
        />
      )}
    </div>
  );
}
