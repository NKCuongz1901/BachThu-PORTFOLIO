import React from "react";
import { Camera, Edit3 } from "lucide-react";

interface ImagePlaceholderProps {
  id: string;
  label: string;
  aspectRatio?: "video" | "square" | "portrait" | "wide" | "any";
  customImage?: string; // Base64 or object URL if edited
  onClick: (id: string, label: string, currentImage?: string) => void;
  className?: string;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  id,
  label,
  aspectRatio = "video",
  customImage,
  onClick,
  className = "",
}) => {
  const getAspectClass = () => {
    switch (aspectRatio) {
      case "square":
        return "aspect-square";
      case "portrait":
        return "aspect-[3/4]";
      case "wide":
        return "aspect-[21/9]";
      case "any":
        return "";
      case "video":
      default:
        return "aspect-video";
    }
  };

  return (
    <div
      id={id}
      onClick={() => onClick(id, label, customImage)}
      className={`group relative overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/60 flex flex-col items-center justify-center cursor-pointer transition-all duration-500 hover:border-neutral-500/50 ${getAspectClass()} ${className}`}
      style={{
        backgroundImage: customImage ? `url(${customImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dim overlay for images */}
      {customImage && (
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />
      )}

      {/* Decorative luxury corners */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-neutral-700 group-hover:border-neutral-400 transition-colors duration-300" />
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-neutral-700 group-hover:border-neutral-400 transition-colors duration-300" />
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-neutral-700 group-hover:border-neutral-400 transition-colors duration-300" />
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-neutral-700 group-hover:border-neutral-400 transition-colors duration-300" />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center p-4 text-center transition-transform duration-500 group-hover:scale-105">
        {!customImage ? (
          <>
            <div className="mb-2 p-3 rounded-full bg-neutral-950/80 border border-neutral-800 group-hover:border-neutral-600/50 group-hover:bg-neutral-900 transition-all duration-300">
              <Camera className="w-5 h-5 text-neutral-400 group-hover:text-neutral-200" />
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 group-hover:text-neutral-200">
              {label}
            </span>
            <span className="mt-1 text-[10px] text-neutral-600 group-hover:text-neutral-400 font-sans italic">
              Click to replace & edit
            </span>
          </>
        ) : (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center">
            <div className="p-2 rounded-full bg-neutral-950/90 border border-neutral-700 mb-1">
              <Edit3 className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-white">
              Edit Custom Photo
            </span>
            <span className="text-[10px] text-neutral-300 font-sans italic">
              ({label})
            </span>
          </div>
        )}
      </div>

      {/* Subtle bottom accent glow on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neutral-500/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
  );
};
