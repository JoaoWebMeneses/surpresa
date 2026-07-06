/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star } from 'lucide-react';

// ⬇️ DIRECT STARRY SKY IMAGE URL FROM GOOGLE DRIVE
const starrySkyImage = "https://lh3.googleusercontent.com/d/1priVmwTsbuyxK-M0sfPHi-GXGZznz-Ag";

export default function StarsSection() {
  // Twinkling stars effect helper
  const backgroundStars = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    size: Math.random() * 2 + 1,
  }));

  return (
    <section 
      id="estrelas" 
      className="relative min-h-screen py-24 px-4 bg-[#05050A] text-white flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Deep Space Ambiance */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0B0B1E] to-[#120810] pointer-events-none" />
      
      {/* Starry Dust Twinkling Background */}
      <div className="absolute inset-0 pointer-events-none">
        {backgroundStars.map((star) => (
          <motion.div
            key={star.id}
            initial={{ opacity: 0.1 }}
            animate={{ opacity: [0.1, 0.9, 0.1] }}
            transition={{
              duration: Math.random() * 2 + 2,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut"
            }}
            style={{
              position: 'absolute',
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: '#FFFFFF',
              borderRadius: '50%',
              boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)'
            }}
          />
        ))}
      </div>

      {/* Decorative cosmic glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-pink/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl w-full text-left z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-12 border-l-4 border-brand-pink pl-6 max-w-2xl"
        >
          <span className="text-brand-lightpink text-xs tracking-[0.25em] uppercase font-bold mb-3 block">
            O Alinhamento do Destino
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
            Olha como estavam as estrelas naquele dia... ✨
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
            O mapa estelar de 20 de Abril de 2026. Naquela tarde, o universo se alinhou para eternizar o início da nossa relação.
          </p>
        </motion.div>

        {/* Constellation Star Map Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          whileHover={{ 
            scale: 1.02,
            boxShadow: '0 25px 50px -12px rgba(255, 79, 139, 0.25)'
          }}
          className="relative max-w-2xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-black/40 p-4 backdrop-blur-md transition-all duration-500"
        >
          {/* Subtle outer neon ring */}
          <div className="absolute inset-0 rounded-3xl border border-brand-pink/20 pointer-events-none" />

          {/* Glowing cosmic frame */}
          <div className="relative rounded-2xl overflow-hidden shadow-inner group bg-black/40 flex items-center justify-center">
            {/* ⬇️ STARRY SKY IMAGE CONTAINER
                We use object-contain to ensure the beautiful map is not cropped at all
            */}
            <img 
              src={starrySkyImage} 
              alt="Céu estrelado em 20 de Abril de 2026" 
              referrerPolicy="no-referrer"
              className="w-full max-h-[500px] object-contain select-none transition-transform duration-1000 group-hover:scale-105"
            />
            
            {/* Ambient vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

            {/* Glowing sparkle dots */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-pink/5 via-transparent to-brand-lightpink/5 pointer-events-none" />
          </div>

          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center text-left text-xs text-gray-400 font-mono gap-4 px-2">
            <div>
              <span className="text-brand-pink">LATITUDE:</span> 23.0314° S | <span className="text-brand-pink">LONGITUDE:</span> 45.5619° W
            </div>
            <div className="text-right sm:text-right text-brand-lightpink font-semibold">
              20.04.2026 • 14:00 BRT
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
