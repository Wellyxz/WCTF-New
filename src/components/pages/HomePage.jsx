import React, { useEffect } from 'react';

const HomePage = () => {
  useEffect(() => {
    // Dynamically load particles.js when the component mounts
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js";
    script.onload = () => {
      if (window.particlesJS) {
        window.particlesJS("particles-js", {
          // Konfigurasi partikel yang disesuaikan
          "particles": {
            "number": { "value": 100, "density": { "enable": true, "value_area": 800 }},
            // Menggunakan warna-warna dari tema cyberpunk
            "color": { "value": ["#00ffcc", "#ff0077", "#f9f871"] },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5 },
            "size": { "value": 3 },
            "line_linked": {
              "enable": true,
              "distance": 150,
              // Menggunakan warna neon cyan untuk garis
              "color": "#00ffcc",
              "opacity": 0.4,
              "width": 1
            },
            "move": { "enable": true, "speed": 2 }
          },
          "interactivity": {
            "detect_on": "canvas",
            "events": {
              "onhover": { "enable": true, "mode": "grab" },
              "onclick": { "enable": false }
            },
            "modes": {
              "grab": { "distance": 140, "line_linked": { "opacity": 0.8 } }
            }
          },
          "retina_detect": true
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      // Clean up the script when the component unmounts
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <div id="particles-js" className="absolute top-0 left-0 w-full h-full z-0"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-[calc(100vh-80px)] text-center">
        <h2 className="text-5xl font-bold mb-4 text-[#00ffcc] hover:text-[#ff0077] transition-colors">Welcome to WCTF!</h2>
        <p className="text-xl text-[#eaeaea] font-bold">Test your hacking skills</p>
        <p className="text-transparent mt-4">WCTF 1n1_4d4l4h_rum4h </p>
      </div>
    </>
  );
};

export default HomePage;
