/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-dark border-t border-white/5 py-12 px-4 overflow-hidden">
      {/* Decorative ambient background ring */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-pink/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-4 text-center z-10 relative">
        {/* Pulsing Animated Heart icon */}
        <motion.div
          animate={{ scale: [1, 1.25, 1] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-brand-pink drop-shadow-[0_0_10px_rgba(255,79,139,0.5)]"
        >
          <Heart size={32} fill="#FF4F8B" />
        </motion.div>

        <p className="font-display italic text-brand-lightpink text-lg mt-2">
          "Você é incrível, garota."
        </p>
      </div>
    </footer>
  );
}
