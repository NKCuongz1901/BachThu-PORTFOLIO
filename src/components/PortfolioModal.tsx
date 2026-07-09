import React, { useEffect } from "react";
import { X, Award, CheckCircle2, Compass, Cpu, Target } from "lucide-react";
import { Project } from "../data";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface PortfolioModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  customImages: Record<string, string>;
  onPlaceholderClick: (id: string, label: string, currentImage?: string) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({
  project,
  isOpen,
  onClose,
  customImages,
  onPlaceholderClick,
}) => {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-lg transition-opacity duration-500"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-6xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-auto max-h-[90vh] z-10 smooth-transition">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-white transition-colors hover:scale-105"
        >
          <X className="w-4 h-4" />
        </button>

        {/* LEFT 60% - Masonry Gallery of Placeholders & Brand Logos */}
        <div className="w-full md:w-7/12 p-6 md:p-8 border-b md:border-b-0 md:border-r border-neutral-800/60 overflow-y-auto max-h-[50vh] md:max-h-[90vh] bg-neutral-950">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-1">SELECTED WORK ARCHIVE</p>
              <h4 className="text-xl font-bold text-white tracking-tight">{project.brand} Visual Assets</h4>
            </div>

            {/* Masonry Layout of Placeholders */}
            <div className="grid grid-cols-6 gap-3">
              {/* Row 1: Large Campaign KV (Takes 6 cols) */}
              <div className="col-span-6">
                <ImagePlaceholder
                  id={`modal-hero-${project.id}`}
                  label={`${project.brand} - Campaign Key Visual`}
                  aspectRatio="video"
                  customImage={customImages[`modal-hero-${project.id}`]}
                  onClick={(id, label, img) => {
                    onClose();
                    onPlaceholderClick(id, label, img);
                  }}
                  className="rounded-xl border-neutral-800"
                />
              </div>

              {/* Row 2: Medium Event/Workshop Photos (Takes 3 cols each) */}
              {project.images.events.map((evtLabel, idx) => (
                <div key={idx} className="col-span-3">
                  <ImagePlaceholder
                    id={`modal-event-${project.id}-${idx}`}
                    label={`${project.brand} - ${evtLabel}`}
                    aspectRatio="portrait"
                    customImage={customImages[`modal-event-${project.id}-${idx}`]}
                    onClick={(id, label, img) => {
                      onClose();
                      onPlaceholderClick(id, label, img);
                    }}
                    className="rounded-lg border-neutral-800/80"
                  />
                </div>
              ))}

              {/* Row 3: Small Social Feed Posts (Takes 2 cols each) */}
              {project.images.socials.map((socLabel, idx) => (
                <div key={idx} className="col-span-2">
                  <ImagePlaceholder
                    id={`modal-social-${project.id}-${idx}`}
                    label={`${socLabel}`}
                    aspectRatio="square"
                    customImage={customImages[`modal-social-${project.id}-${idx}`]}
                    onClick={(id, label, img) => {
                      onClose();
                      onPlaceholderClick(id, label, img);
                    }}
                    className="rounded-md border-neutral-800/80"
                  />
                </div>
              ))}
            </div>

            {/* Brand Partners Row */}
            {project.logos && project.logos.length > 0 && (
              <div className="pt-4 border-t border-neutral-900">
                <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-3">BRAND PARTNERS & DISTRIBUTORS</p>
                <div className="flex flex-wrap gap-2">
                  {project.logos.map((logo, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 rounded bg-neutral-900 border border-neutral-800/60 text-xs font-mono text-neutral-300 font-medium hover:border-neutral-700 transition-colors cursor-default"
                    >
                      {logo}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT 40% - Strategy & Campaign Details */}
        <div className="w-full md:w-5/12 p-6 md:p-8 overflow-y-auto max-h-[50vh] md:max-h-[90vh] flex flex-col justify-between bg-neutral-950">
          <div className="space-y-6">
            {/* Header / Brand info */}
            <div>
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[9px] font-mono text-neutral-400 uppercase tracking-widest">
                <Award className="w-2.5 h-2.5" /> {project.role}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-2">
                {project.brand}
              </h3>
              <p className="text-sm font-medium text-neutral-400 italic">
                {project.title}
              </p>
            </div>

            <hr className="border-neutral-900" />

            {/* Challange */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                <Target className="w-3.5 h-3.5 text-neutral-400" />
                <span>The Challenge</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                {project.challenge}
              </p>
            </div>

            {/* Insight */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                <Compass className="w-3.5 h-3.5 text-neutral-400" />
                <span>Consumer Insight</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed italic border-l-2 border-neutral-700 pl-3">
                "{project.insight}"
              </p>
            </div>

            {/* Strategy */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                <Cpu className="w-3.5 h-3.5 text-neutral-400" />
                <span>The Strategy</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {project.strategy}
              </p>
            </div>

            {/* Planning Scope */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                Planning Scope
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {project.planningScope}
              </p>
            </div>

            {/* Impact */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400" />
                <span>Campaign Outcome</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {project.impact.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-neutral-900/50 border border-neutral-800/80 rounded-xl p-3 text-center flex flex-col justify-center items-center hover:border-neutral-700 transition-colors"
                  >
                    <span className="text-lg sm:text-xl font-bold text-white tracking-tight font-mono">
                      {item.count}
                    </span>
                    <span className="text-[9px] text-neutral-500 font-mono uppercase tracking-wider mt-1 leading-snug">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-neutral-900 flex justify-between items-center">
            <span className="text-[10px] font-mono text-neutral-600">© 2026 BẠCH THƯ</span>
            <button
              onClick={onClose}
              className="text-xs font-mono uppercase text-neutral-400 hover:text-white tracking-widest transition-colors"
            >
              Close Asset ↓
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
