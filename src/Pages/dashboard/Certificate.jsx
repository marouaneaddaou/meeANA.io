// src/components/Certificate.jsx
import React, { useState } from "react";
import { Award, Fullscreen } from "lucide-react";

const Certificate = ({ ImgSertif, title, description }) => {
  const [open, setOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getImagePath = (imgPath) => {
    if (!imgPath) return '/placeholder.jpg';
    if (imgPath.startsWith('http')) return imgPath;
    if (imgPath.startsWith('/')) return imgPath;
    return `/${imgPath}`;
  };

  const imageSrc = imgError ? '/placeholder.jpg' : getImagePath(ImgSertif);

  return (
    <>
      {/* Card - نفس تصميم ProjectCardExtra */}
      <div className="relative group-extra w-full">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-0 group-hover-extra:opacity-25 transition duration-500" />
        <div 
          className="relative bg-white/5 backdrop-blur-xl border border-white/12 rounded-2xl h-full cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30"
          onClick={handleOpen}
        >
          <div className="p-4 flex flex-col h-full">
            {/* Badge Certificate */}
            <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-full px-2.5 py-1 flex items-center gap-1.5 shadow-lg">
              <Award className="w-3 h-3 text-white" />
              <span className="text-white text-[10px] font-medium">شهادة</span>
            </div>

            {/* Image Container */}
            <div className="w-full aspect-[16/11.5] rounded-xl mb-4 border border-white/8 overflow-hidden bg-white/5 relative">
              {!imgLoaded && !imgError && (
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 animate-pulse" />
              )}
              <img
                src={imageSrc}
                alt={title || "Certificate"}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                className={`w-full h-full object-cover transition-all duration-500 group-hover-extra:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              />
            </div>

            {/* Title */}
            <h3 className="font-semibold text-white text-base mb-1 line-clamp-1">
              {title}
            </h3>

            {/* Description */}
            {description && (
              <p className="text-gray-400 text-xs mb-3 line-clamp-2 leading-relaxed">
                {description.length > 80 ? description.substring(0, 80) + "..." : description}
              </p>
            )}

            {/* Hover overlay with view text */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#6366f1] to-[#a855f7] opacity-0 group-hover-extra:opacity-90 transition-all duration-300 flex items-center justify-center rounded-2xl">
              <div className="text-center transform translate-y-4 group-hover-extra:translate-y-0 transition-all duration-300">
                <Fullscreen className="w-10 h-10 text-white mx-auto mb-1" />
                <p className="text-white font-medium text-sm">عرض الشهادة</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Fullscreen View */}
      {open && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
          onClick={handleClose}
        >
          <div 
            className="relative max-w-[90vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              className="absolute -top-12 right-0 text-white bg-black/50 hover:bg-gradient-to-r hover:from-[#6366f1] hover:to-[#a855f7] rounded-full p-2 transition-all duration-300 z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={imageSrc}
              alt="Certificate Full View"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Certificate;