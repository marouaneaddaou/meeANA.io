// src/Pages/dashboard/Certificates.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import { Award, Eye, Download } from "lucide-react";
import Certificate from "../../components/Certificate";

// Skele
// n Card
const SkeletonCard = () => (
  <div className="relative">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-10" />
    <div className="relative bg-white/5 border border-white/12 rounded-2xl p-4 flex flex-col gap-3">
      <div className="w-full aspect-[16/11.5] bg-white/5 animate-pulse rounded-xl" />
      <div className="h-4 bg-white/5 animate-pulse rounded-lg w-2/3" />
      <div className="h-3 bg-white/5 animate-pulse rounded-lg w-full" />
      <div className="h-3 bg-white/5 animate-pulse rounded-lg w-4/5" />
      <div className="flex justify-between pt-2 border-t border-white/8 mt-auto">
        <div className="h-7 w-16 bg-white/5 animate-pulse rounded-lg" />
        <div className="h-7 w-16 bg-white/5 animate-pulse rounded-lg" />
      </div>
    </div>
  </div>
);

// Certificate Card for Dashboard (view only)
const CertificateCardAdmin = ({ certificate }) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="relative group-extra w-full">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-0 group-hover-extra:opacity-25 transition duration-500" />
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/12 rounded-2xl h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30">
        <div className="p-4 flex flex-col h-full">
          {/* Badge */}
          <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-full px-2.5 py-1 flex items-center gap-1.5 shadow-lg">
            <Award className="w-3 h-3 text-white" />
            <span className="text-white text-[10px] font-medium">شهادة</span>
          </div>

          {/* Image */}
          <div className="w-full aspect-[16/11.5] rounded-xl mb-4 border border-white/8 overflow-hidden bg-white/5 relative">
            {!imgLoaded && (
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 animate-pulse" />
            )}
            <img
              src={certificate.Img}
              alt={certificate.Title}
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-all duration-500 group-hover-extra:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
            />
          </div>

          {/* Title & Description */}
          <h3 className="font-semibold text-white text-base mb-1 line-clamp-1">{certificate.Title}</h3>
          {certificate.Description && (
            <p className="text-gray-400 text-xs mb-3 line-clamp-2 leading-relaxed">{certificate.Description}</p>
          )}

          {/* Buttons - View & Download only */}
          <div className="mt-auto flex items-center justify-start gap-3 pt-2 border-t border-white/8">
            <button
              onClick={() => window.open(certificate.Img, '_blank')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-colors text-xs"
            >
              <Eye className="w-3.5 h-3.5" />
              معاينة
            </button>
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = certificate.Img;
                link.download = `${certificate.Title || 'certificate'}.jpg`;
                link.click();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-colors text-xs"
            >
              <Download className="w-3.5 h-3.5" />
              تحميل
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCertificates = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("certificates")
      .select("*")
      .order("created_at", { ascending: false });
    setCertificates(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-xl blur opacity-50" />
          <div className="relative w-9 h-9 bg-[#030014] rounded-xl border border-white/15 flex items-center justify-center">
            <Award className="w-4 h-4 text-indigo-400" />
          </div>
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">الشهادات</h1>
          <p className="text-gray-500 text-xs">
            {loading ? "جاري التحميل..." : `${certificates.length} شهادة`}
          </p>
        </div>
      </div>

      {/* Certificates Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : certificates.length === 0 ? (
        <div className="relative group-extra w-full">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-0 group-hover-extra:opacity-25 transition duration-500" />
          <div className="relative bg-white/5 backdrop-blur-xl border border-white/12 rounded-2xl p-16 text-center">
            <Award className="w-10 h-10 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">لا توجد شهادات بعد.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {certificates.map((cert) => (
            <CertificateCardAdmin key={cert.id} certificate={cert} />
          ))}
        </div>
      )}
    </div>
  );
}