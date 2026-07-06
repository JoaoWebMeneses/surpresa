/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { GalleryImage } from '../types';

export default function GalleryMomentos() {
  // IMAGES CONFIGURATION FOR "Nossos momentos juntos"
  // REPLACE THESE URLS WITH THE ACTUAL PHOTOS OF YOU AND YOUR SPECIAL PERSON TOGETHER!
  const images: GalleryImage[] = [
    {
      id: 1,
      // ⬇️ MOMENTO 1: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1l3Pi-sS2N_B2RutJz3PaYfbGuGipI_UM",
      alt: "Nosso momento 1"
    },
    {
      id: 2,
      // ⬇️ MOMENTO 2: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1N1PyzNJsQRs6Gn7ag6toZVKk_6O54yP1",
      alt: "Nosso momento 2"
    },
    {
      id: 3,
      // ⬇️ MOMENTO 3: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1NH7z1_AJRigerJPUorEHlRPufhJNopFG",
      alt: "Nosso momento 3"
    },
    {
      id: 4,
      // ⬇️ MOMENTO 4: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1EcYs0SCGJSFEpRKPb_mrugVgmSbpFn8G",
      alt: "Nosso momento 4"
    },
    {
      id: 5,
      // ⬇️ MOMENTO 5: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1R0OBfas7JpY3uQobtg8EQfBu-2MZZq-m",
      alt: "Nosso momento 5"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section 
      id="nossos-momentos" 
      className="relative min-h-screen py-24 px-6 bg-gradient-to-b from-black via-[#0f070e] to-[#05050A] text-white flex flex-col justify-center overflow-hidden"
    >
      {/* Floating background heart highlights */}
      <div className="absolute top-1/4 right-10 w-48 h-48 bg-brand-pink/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-72 h-72 bg-brand-lightpink/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-left mb-16 border-l-4 border-brand-pink pl-6 max-w-2xl"
        >
          <span className="text-brand-lightpink text-xs tracking-[0.25em] uppercase font-bold mb-2 block">Nossa História</span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-white mb-4">
            Nossos momentos juntos 💕
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
            Cada risada compartilhada, cada conversa de horas, cada momento juntos, fez fortalecer nossa relação
          </p>
        </motion.div>

        {/* Gallery Grid - Responsive Grid arrangement */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {images.map((img) => (
            <motion.div
              key={img.id}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                boxShadow: '0 20px 30px rgba(255, 79, 139, 0.25)' 
              }}
              className="group relative flex flex-col bg-[#111111] rounded-2xl overflow-hidden shadow-2xl border border-white/5 transition-all duration-300"
            >
              {/* Image Frame */}
              <div className="aspect-[3/4] overflow-hidden relative">
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-110"
                />
                
                {/* Gentle Romantic Overlay */}
                <div className="absolute inset-0 bg-brand-pink/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Caption */}
              <div className="p-4 bg-[#141414] flex-grow flex flex-col justify-center text-center border-t border-white/5">
                <p className="text-[10px] text-brand-pink font-semibold uppercase tracking-widest">
                  Momento #0{img.id}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
