import React, { useState, useRef, useEffect } from "react";
import { Upload, Sliders, Check, Download, RefreshCw, AlertCircle, ArrowUp, Undo2, Redo2 } from "lucide-react";

interface ImageEditorStudioProps {
  activePlaceholderId: string | null;
  activePlaceholderLabel: string | null;
  onApplyImage: (id: string, base64Data: string) => void;
  onClose?: () => void;
  initialImage?: string;
}

interface EditorState {
  imageSrc: string | null;
  brightness: number;
  contrast: number;
  zoom: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
}

export const ImageEditorStudio: React.FC<ImageEditorStudioProps> = ({
  activePlaceholderId,
  activePlaceholderLabel,
  onApplyImage,
  initialImage,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(initialImage || null);
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [zoom, setZoom] = useState<number>(100); // For cropping / fitting
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [width, setWidth] = useState<number>(800);
  const [height, setHeight] = useState<number>(600);
  const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);
  const [isApplying, setIsApplying] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Undo/Redo History Stack Management
  const [history, setHistory] = useState<{
    past: EditorState[];
    present: EditorState;
    future: EditorState[];
  }>(() => {
    const initialPresent: EditorState = {
      imageSrc: initialImage || null,
      brightness: 100,
      contrast: 100,
      zoom: 100,
      offsetX: 0,
      offsetY: 0,
      width: 800,
      height: 600,
    };
    return {
      past: [],
      present: initialPresent,
      future: [],
    };
  });

  // Load active placeholder image if it changes
  useEffect(() => {
    if (initialImage) {
      setImageSrc(initialImage);
      const initialPresent: EditorState = {
        imageSrc: initialImage,
        brightness: 100,
        contrast: 100,
        zoom: 100,
        offsetX: 0,
        offsetY: 0,
        width: 800,
        height: 600,
      };
      setHistory({
        past: [],
        present: initialPresent,
        future: [],
      });
      setBrightness(100);
      setContrast(100);
      setZoom(100);
      setOffsetX(0);
      setOffsetY(0);
    } else {
      setImageSrc(null);
      setHistory({
        past: [],
        present: {
          imageSrc: null,
          brightness: 100,
          contrast: 100,
          zoom: 100,
          offsetX: 0,
          offsetY: 0,
          width: 800,
          height: 600,
        },
        future: [],
      });
    }
  }, [initialImage, activePlaceholderId]);

  // Keep a loaded HTMLImageElement in memory
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!imageSrc) {
      setLoadedImage(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      setLoadedImage(img);
      // Auto-set width and height bounds based on original aspect
      const maxDim = 1200;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      setWidth(w);
      setHeight(h);
    };
    img.src = imageSrc;
  }, [imageSrc]);

  // Redraw canvas on slider changes
  useEffect(() => {
    if (!loadedImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = width;
    canvas.height = height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Apply CSS filters directly to canvas context
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;

    // Draw image with zoom and offsets (simple crop simulation)
    const scale = zoom / 100;
    const drawWidth = width * scale;
    const drawHeight = height * scale;
    
    // Center alignment with offsets
    const x = (width - drawWidth) / 2 + offsetX;
    const y = (height - drawHeight) / 2 + offsetY;

    ctx.drawImage(loadedImage, x, y, drawWidth, drawHeight);
  }, [loadedImage, brightness, contrast, zoom, offsetX, offsetY, width, height]);

  // Save current adjustments to history
  const saveStateToHistory = (customPresent?: Partial<EditorState>) => {
    const currentSnapshot: EditorState = {
      imageSrc,
      brightness,
      contrast,
      zoom,
      offsetX,
      offsetY,
      width,
      height,
      ...customPresent,
    };

    setHistory((prev) => {
      // Check if the current snapshot is exactly the same as the present state in history to prevent duplicates
      if (
        prev.present.imageSrc === currentSnapshot.imageSrc &&
        prev.present.brightness === currentSnapshot.brightness &&
        prev.present.contrast === currentSnapshot.contrast &&
        prev.present.zoom === currentSnapshot.zoom &&
        prev.present.offsetX === currentSnapshot.offsetX &&
        prev.present.offsetY === currentSnapshot.offsetY &&
        prev.present.width === currentSnapshot.width &&
        prev.present.height === currentSnapshot.height
      ) {
        return prev;
      }
      return {
        past: [...prev.past, prev.present],
        present: currentSnapshot,
        future: [], // Clear future on new action
      };
    });
  };

  // Undo Function
  const handleUndo = () => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;
      
      const previous = prev.past[prev.past.length - 1];
      const newPast = prev.past.slice(0, prev.past.length - 1);
      
      // Update local values to match the restored state
      setImageSrc(previous.imageSrc);
      setBrightness(previous.brightness);
      setContrast(previous.contrast);
      setZoom(previous.zoom);
      setOffsetX(previous.offsetX);
      setOffsetY(previous.offsetY);
      setWidth(previous.width);
      setHeight(previous.height);

      return {
        past: newPast,
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  };

  // Redo Function
  const handleRedo = () => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;

      const next = prev.future[0];
      const newFuture = prev.future.slice(1);

      // Update local values to match the restored state
      setImageSrc(next.imageSrc);
      setBrightness(next.brightness);
      setContrast(next.contrast);
      setZoom(next.zoom);
      setOffsetX(next.offsetX);
      setOffsetY(next.offsetY);
      setWidth(next.width);
      setHeight(next.height);

      return {
        past: [...prev.past, prev.present],
        present: next,
        future: newFuture,
      };
    });
  };

  // Load Pre-loaded template
  const handleSelectTemplate = (path: string) => {
    setHistory((prev) => ({
      past: [...prev.past, prev.present],
      present: {
        imageSrc: path,
        brightness: 100,
        contrast: 100,
        zoom: 100,
        offsetX: 0,
        offsetY: 0,
        width: 800,
        height: 600,
      },
      future: [],
    }));

    setImageSrc(path);
    setBrightness(100);
    setContrast(100);
    setZoom(100);
    setOffsetX(0);
    setOffsetY(0);
  };

  // File Upload Handlers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const result = event.target.result as string;
          
          // Save to history before updating
          setHistory((prev) => ({
            past: [...prev.past, prev.present],
            present: {
              imageSrc: result,
              brightness: 100,
              contrast: 100,
              zoom: 100,
              offsetX: 0,
              offsetY: 0,
              width: 800,
              height: 600,
            },
            future: [],
          }));

          setImageSrc(result);
          setBrightness(100);
          setContrast(100);
          setZoom(100);
          setOffsetX(0);
          setOffsetY(0);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const result = event.target.result as string;

          // Save to history before updating
          setHistory((prev) => ({
            past: [...prev.past, prev.present],
            present: {
              imageSrc: result,
              brightness: 100,
              contrast: 100,
              zoom: 100,
              offsetX: 0,
              offsetY: 0,
              width: 800,
              height: 600,
            },
            future: [],
          }));

          setImageSrc(result);
          setBrightness(100);
          setContrast(100);
          setZoom(100);
          setOffsetX(0);
          setOffsetY(0);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Actions
  const handleApply = () => {
    if (!canvasRef.current || !activePlaceholderId) return;
    setIsApplying(true);
    
    // Get edited image base64 from canvas
    const editedBase64 = canvasRef.current.toDataURL("image/png");
    
    setTimeout(() => {
      onApplyImage(activePlaceholderId, editedBase64);
      setIsApplying(false);
      
      // Smooth scroll back to updated element
      const element = document.getElementById(activePlaceholderId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.classList.add("ring-2", "ring-white", "ring-offset-4", "ring-offset-neutral-900");
        setTimeout(() => {
          element.classList.remove("ring-2", "ring-white", "ring-offset-4", "ring-offset-neutral-900");
        }, 1500);
      }
    }, 400);
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `edited_${activePlaceholderId || "portfolio_image"}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleReset = () => {
    // Record past state first
    saveStateToHistory();

    setBrightness(100);
    setContrast(100);
    setZoom(100);
    setOffsetX(0);
    setOffsetY(0);
    if (loadedImage) {
      const w = loadedImage.width > 1200 ? 1200 : loadedImage.width;
      const h = loadedImage.height > 1200 ? 1200 : loadedImage.height;
      setWidth(w);
      setHeight(h);
      
      // Save new present state
      setTimeout(() => {
        saveStateToHistory({
          brightness: 100,
          contrast: 100,
          zoom: 100,
          offsetX: 0,
          offsetY: 0,
          width: w,
          height: h,
        });
      }, 50);
    }
  };

  return (
    <section className="border border-neutral-800 bg-neutral-950/40 rounded-xl p-6 lg:p-8 smooth-transition relative overflow-hidden">
      {/* Decorative digital lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neutral-700/50 to-transparent" />
      
      <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
        
        {/* Left Control Panel */}
        <div className="w-full lg:w-5/12 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] text-neutral-400 font-mono tracking-wider mb-3">
              <Sliders className="w-3 h-3 text-white" /> STUDIO ENGINE v1.2
            </div>
            {/* Targeted Styling Change applied to the h3 element */}
            <h3 className="text-2xl font-bold tracking-tight text-[#fee918]">
              Image Editor Studio
            </h3>
            <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
              Customize any portfolio visual placeholder instantly. Drag & drop a portrait or screenshot, crop, apply filters, and map it straight back to the layout.
            </p>
          </div>

          {activePlaceholderId ? (
            <div className="bg-neutral-900/80 border border-neutral-800/80 rounded-lg p-3 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <div className="flex-1">
                <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Target Placeholder</p>
                <p className="text-xs font-semibold text-white">{activePlaceholderLabel} <span className="text-neutral-500 font-mono text-[10px]">({activePlaceholderId})</span></p>
              </div>
            </div>
          ) : (
            <div className="bg-neutral-900/30 border border-neutral-900/80 rounded-lg p-3 flex items-center gap-3 text-neutral-500">
              <AlertCircle className="w-4 h-4" />
              <p className="text-xs">No placeholder selected. Click any placeholder above to target and apply edits directly.</p>
            </div>
          )}

          {/* Pre-loaded Template Selection */}
          <div className="space-y-2 bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold">
              Hardcoded Portfolio Assets (No Upload Required)
            </p>
            <p className="text-[11px] text-neutral-500 leading-normal">
              Select one of the pre-loaded high-resolution image templates below to instantly load and edit:
            </p>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                onClick={() => handleSelectTemplate("/edited_hero-portrait.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/edited_hero-portrait.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">Portrait A</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Professional</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/edited_hero-portrait-1.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/edited_hero-portrait-1.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">Portrait B</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Alternative</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/brand-architecture-viet-thuong-v2.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/brand-architecture-viet-thuong-v2.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">VT Brand Arch</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Việt Thương</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/brand-architecture-endorsed-v2.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/brand-architecture-endorsed-v2.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">VT Endorsed</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Endorsed model</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/target-youth-segment-v2.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/target-youth-segment-v2.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">VT Core Users</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Target Demog</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/market-size-instruments-v2.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/market-size-instruments-v2.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">VT Market Size</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Market Report</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/loreal-15th-anniversary-campaign-v2.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/loreal-15th-anniversary-campaign-v2.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">L'Oréal 15th</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Anniversary</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/loreal-brand-sov-ranking-v2.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/loreal-brand-sov-ranking-v2.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">L'Oréal SOV</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Brand Ranking</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/vinamilk-fresh-milk-kv.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/vinamilk-fresh-milk-kv.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">Vinamilk KV</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Fresh Milk</span>
              </button>
              <button
                onClick={() => handleSelectTemplate("/vinamilk-sensory-booth.png")}
                className={`p-2 rounded-lg border text-left flex flex-col justify-between h-16 transition-all duration-300 ${
                  imageSrc === "/vinamilk-sensory-booth.png"
                    ? "border-white bg-neutral-900 text-white font-bold ring-1 ring-white/20"
                    : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-semibold leading-tight block">Vinamilk Booth</span>
                <span className="text-[8px] font-mono text-neutral-500 block">Farming Sensory</span>
              </button>
            </div>
          </div>

          {/* Upload Dropzone */}
          {!imageSrc ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300 ${
                isDraggingOver
                  ? "border-neutral-200 bg-neutral-900/80 scale-95"
                  : "border-neutral-800 bg-neutral-900/30 hover:border-neutral-700"
              }`}
            >
              <Upload className="w-8 h-8 text-neutral-500 mb-3 animate-bounce" />
              <p className="text-sm font-medium text-neutral-200">Drag and drop file here</p>
              <p className="text-xs text-neutral-500 mt-1 mb-4">PNG, JPG, or WEBP up to 5MB</p>
              
              <label className="px-4 py-2 bg-white text-black font-sans text-xs font-semibold rounded-md hover:bg-neutral-200 transition-colors duration-300 cursor-pointer">
                Select Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Sliders for Customizing */}
              <div className="space-y-4">
                {/* Brightness */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-mono text-neutral-400">Brightness</label>
                    <span className="text-xs font-mono text-white">{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    onMouseUp={() => saveStateToHistory()}
                    onTouchEnd={() => saveStateToHistory()}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* Contrast */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-mono text-neutral-400">Contrast</label>
                    <span className="text-xs font-mono text-white">{contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    onMouseUp={() => saveStateToHistory()}
                    onTouchEnd={() => saveStateToHistory()}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* Crop & Scale */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-mono text-neutral-400">Scale / Zoom (Crop)</label>
                    <span className="text-xs font-mono text-white">{zoom}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    onMouseUp={() => saveStateToHistory()}
                    onTouchEnd={() => saveStateToHistory()}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* X Offset */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-mono text-neutral-400">Horizontal Align</label>
                    <span className="text-xs font-mono text-white">{offsetX}px</span>
                  </div>
                  <input
                    type="range"
                    min="-300"
                    max="300"
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                    onMouseUp={() => saveStateToHistory()}
                    onTouchEnd={() => saveStateToHistory()}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* Y Offset */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-mono text-neutral-400">Vertical Align</label>
                    <span className="text-xs font-mono text-white">{offsetY}px</span>
                  </div>
                  <input
                    type="range"
                    min="-300"
                    max="300"
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    onMouseUp={() => saveStateToHistory()}
                    onTouchEnd={() => saveStateToHistory()}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* Resize width */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[10px] font-mono text-neutral-500 mb-1">Width (Resize)</label>
                    <input
                      type="number"
                      min="100"
                      max="2000"
                      value={width}
                      onChange={(e) => setWidth(Number(e.target.value))}
                      onBlur={() => saveStateToHistory()}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded p-1.5 text-xs font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-neutral-500 mb-1">Height (Resize)</label>
                    <input
                      type="number"
                      min="100"
                      max="2000"
                      value={height}
                      onChange={(e) => setHeight(Number(e.target.value))}
                      onBlur={() => saveStateToHistory()}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded p-1.5 text-xs font-mono text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Upload Another / Action buttons with Undo & Redo */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <label className="flex-1 text-center py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 text-xs font-medium rounded cursor-pointer transition-colors duration-200">
                  Replace File
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>

                {/* Undo Button */}
                <button
                  onClick={handleUndo}
                  disabled={history.past.length === 0}
                  className={`p-2.5 rounded border border-neutral-800 transition-colors duration-200 ${
                    history.past.length > 0
                      ? "bg-neutral-900 text-neutral-300 hover:bg-neutral-800 hover:text-white cursor-pointer"
                      : "bg-neutral-950/40 text-neutral-600 border-neutral-900/60 cursor-not-allowed"
                  }`}
                  title="Undo Change"
                >
                  <Undo2 className="w-4 h-4" />
                </button>

                {/* Redo Button */}
                <button
                  onClick={handleRedo}
                  disabled={history.future.length === 0}
                  className={`p-2.5 rounded border border-neutral-800 transition-colors duration-200 ${
                    history.future.length > 0
                      ? "bg-neutral-900 text-neutral-300 hover:bg-neutral-800 hover:text-white cursor-pointer"
                      : "bg-neutral-950/40 text-neutral-600 border-neutral-900/60 cursor-not-allowed"
                  }`}
                  title="Redo Change"
                >
                  <Redo2 className="w-4 h-4" />
                </button>

                <button
                  onClick={handleReset}
                  className="p-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white rounded transition-colors duration-200"
                  title="Reset Adjustments"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Canvas / Preview Panel */}
        <div className="w-full lg:w-7/12 flex flex-col items-center">
          <p className="text-[10px] font-mono text-neutral-500 mb-2 self-start">
            EDITING CANVAS PREVIEW
          </p>
          <div className="w-full relative min-h-[300px] bg-neutral-900/50 border border-neutral-800 rounded-xl flex items-center justify-center p-4 overflow-hidden">
            {imageSrc ? (
              <canvas
                ref={canvasRef}
                className="max-w-full max-h-[450px] shadow-2xl rounded border border-neutral-950/60 object-contain"
              />
            ) : (
              <div className="text-center p-8 text-neutral-600">
                <Sliders className="w-12 h-12 text-neutral-800 mx-auto mb-3" />
                <p className="text-xs font-mono">No image active in studio.</p>
                <p className="text-[10px] text-neutral-600 mt-1 max-w-xs mx-auto">
                  Click any placeholder in the portfolio above or upload a new file to start designing.
                </p>
              </div>
            )}
          </div>

          {imageSrc && (
            <div className="w-full grid grid-cols-2 gap-3 mt-4">
              <button
                onClick={handleDownload}
                className="py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition-all duration-200"
              >
                <Download className="w-4 h-4" /> Download PNG
              </button>

              <button
                onClick={handleApply}
                disabled={!activePlaceholderId || isApplying}
                className={`py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                  activePlaceholderId
                    ? "bg-white text-black hover:bg-neutral-200 cursor-pointer shadow-lg shadow-white/5"
                    : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                }`}
              >
                {isApplying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Applying...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" /> Map to Portfolio <ArrowUp className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
