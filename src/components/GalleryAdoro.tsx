/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { GalleryImage } from '../types';

export default function GalleryAdoro() {
  // IMAGES CONFIGURATION FOR "Essa pessoa eu adoro muito"
  // REPLACE THESE URLS WITH THE ACTUAL PHOTOS OF THIS SPECIAL PERSON!
  const images: GalleryImage[] = [
    {
      id: 1,
      // ⬇️ PHOTO 1: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1aGq8NehuqosTIAROm0k291lJmLX7EgNj",
      alt: "Adorável foto 1",
      position: "object-top"
    },
    {
      id: 2,
      // ⬇️ PHOTO 2: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1z5wr3tghZ_TDssR5U4bi-uNTDHr4SaUc",
      alt: "Adorável foto 2",
      position: "object-top"
    },
    {
      id: 3,
      // ⬇️ PHOTO 3: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1mh826ZWa6-ABmj_WrP6z37k5WGNArYAz",
      alt: "Adorável foto 3"
    },
    {
      id: 4,
      // ⬇️ PHOTO 4: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/108w4Y-xX1f3bkQpdYBrkjwcaAV5GUDGY",
      alt: "Adorável foto 4"
    },
    {
      id: 5,
      // ⬇️ PHOTO 5: Converted Google Drive URL
      src: "https://lh3.googleusercontent.com/d/1OJBB6a7S9Ftw-turHPh75eCho1cSUdaJ",
      alt: "Adorável foto 5"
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
      id="essa-pessoa" 
      className="relative min-h-screen py-24 px-6 bg-black text-white flex flex-col justify-center overflow-hidden"
    >
      {/* Decorative floral/cloud style glow */}
      <div className="absolute bottom-0 right-0 w-85 h-85 bg-brand-pink/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 left-10 w-65 h-65 bg-brand-pink/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-left mb-16 border-l-4 border-brand-pink pl-6 max-w-2xl"
        >
          <span className="text-brand-lightpink text-xs tracking-[0.25em] uppercase font-bold mb-2 block">Essa é você</span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-white mb-4">
            Essa pessoa eu adoro muito ❤️
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
            Algumas lembranças especiais do seu jeito único de ser, da sua beleza e da alegria que você traz ao meu coração.
          </p>
        </motion.div>

        {/* Gallery Grid */}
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
                  className={`w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-110 ${img.position || 'object-center'}`}
                />
                
                {/* Romantic Pink Overlay on Hover */}
                <div className="absolute inset-0 bg-brand-pink/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Caption */}
              <div className="p-4 bg-[#141414] flex-grow flex flex-col justify-center text-center border-t border-white/5">
                <p className="text-[10px] text-brand-pink font-semibold uppercase tracking-widest">
                  Foto #0{img.id}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
