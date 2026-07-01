import React, { useEffect, useRef } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";

const Komentar = () => {
    const videoRef = useRef(null);

    useEffect(() => {
        AOS.init({
            once: false,
            duration: 1000,
        });
        
        if (videoRef.current) {
            videoRef.current.play().catch(error => {
                console.log("Auto-play was prevented:", error);
            });
        }
    }, []);

    return (
        <div className="w-full max-w-4xl mx-auto px-6 py-6">
            {/* Header Section */}
            <div className="text-center mb-6" data-aos="fade-down" data-aos-duration="1000">
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
                    eays
                </h2>
                <p className="text-gray-400 text-sm">
                    Check out this awesome video!
                </p>
            </div>

            {/* Video Card - حجمه على قد الفيديو */}
            <div 
                className="rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 shadow-2xl inline-block w-full"
                data-aos="fade-up"
                data-aos-duration="1000"
            >
                <video
                    ref={videoRef}
                    src="/eays.mp4"
                    className="w-full h-auto block"
                    autoPlay
                    loop
                    muted
                    playsInline
                />
            </div>
        </div>
    );
};

export default Komentar;