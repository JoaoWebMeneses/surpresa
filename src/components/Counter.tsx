/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TimeElapsed } from '../types';
import { Heart } from 'lucide-react';

function calculateTimeElapsed(start: Date, now: Date): TimeElapsed {
  if (now < start) {
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  
  let tempDate = new Date(start);
  tempDate.setMonth(tempDate.getMonth() + months);
  
  if (tempDate > now) {
    months--;
    tempDate = new Date(start);
    tempDate.setMonth(tempDate.getMonth() + months);
  }
  
  const diffMs = now.getTime() - tempDate.getTime();
  
  const oneSecond = 1000;
  const oneMinute = oneSecond * 60;
  const oneHour = oneMinute * 60;
  const oneDay = oneHour * 24;
  
  const days = Math.floor(diffMs / oneDay);
  const hours = Math.floor((diffMs % oneDay) / oneHour);
  const minutes = Math.floor((diffMs % oneHour) / oneMinute);
  const seconds = Math.floor((diffMs % oneMinute) / oneSecond);
  
  return { months, days, hours, minutes, seconds };
}

export default function Counter() {
  const startDate = new Date('2026-04-20T00:00:00');
  const [time, setTime] = useState<TimeElapsed>(() => calculateTimeElapsed(startDate, new Date()));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTimeElapsed(startDate, new Date()));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeLabels: { key: keyof TimeElapsed; label: string }[] = [
    { key: 'months', label: 'Meses' },
    { key: 'days', label: 'Dias' },
    { key: 'hours', label: 'Horas' },
    { key: 'minutes', label: 'Minutos' },
    { key: 'seconds', label: 'Segundos' },
  ];

  // Helper to pad numbers with leading zero
  const padNumber = (num: number) => String(num).padStart(2, '0');

  // Background hearts generation
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; left: number; delay: number; scale: number; duration: number }[]>([]);

  useEffect(() => {
    const hearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 8 + 6,
    }));
    setFloatingHearts(hearts);
  }, []);

  return (
    <section 
      id="contador" 
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden bg-gradient-to-b from-brand-dark via-brand-dark/95 to-[#1a0c10]"
    >
      {/* Ambient glowing orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-pink/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Hearts Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingHearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: '110vh', x: 0, opacity: 0 }}
            animate={{
              y: '-10vh',
              x: [0, Math.sin(heart.id) * 30, 0],
              opacity: [0, 0.4, 0.4, 0],
            }}
            transition={{
              duration: heart.duration,
              repeat: Infinity,
              delay: heart.delay,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              left: `${heart.left}%`,
              scale: heart.scale,
            }}
            className="text-brand-pink/30"
          >
            <Heart size={24} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl w-full text-center z-10">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-brand-pink text-sm sm:text-base tracking-[0.3em] uppercase font-semibold mb-6 block"
        >
          Para alguém incrivelmente especial
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
          className="font-display italic text-4xl sm:text-5xl md:text-6xl text-brand-pink font-medium tracking-tight leading-tight mb-12 drop-shadow-lg"
        >
          Desde que nós nos conhecemos...
        </motion.h1>

        {/* Real-time Counter Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto mb-16">
          {timeLabels.map(({ key, label }, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: 'easeOut' }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 8px 25px rgba(255, 79, 139, 0.4)',
                borderColor: '#FF4F8B'
              }}
              className="relative overflow-hidden bg-brand-pink/10 border border-brand-pink/50 rounded-2xl p-6 backdrop-blur-md shadow-[0_4px_15px_rgba(255,79,139,0.2)] transition-all duration-300 flex flex-col items-center justify-center"
            >
              {/* Card glossy reflection effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
              
              <div className="text-4xl sm:text-5xl font-mono font-bold text-white mb-2">
                {padNumber(time[key])}
              </div>
              <div className="text-xs sm:text-sm text-brand-lightpink uppercase tracking-widest font-medium">
                {label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Elegant Date Marker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="inline-flex items-center gap-2 px-6 py-2 border border-brand-pink/20 bg-brand-pink/5 rounded-full backdrop-blur-sm text-brand-lightpink text-xs sm:text-sm tracking-wider"
        >
          <Heart size={14} fill="#FF4F8B" className="text-brand-pink animate-pulse" />
          <span>20 de Abril de 2026</span>
          <Heart size={14} fill="#FF4F8B" className="text-brand-pink animate-pulse" />
        </motion.div>
      </div>

      {/* Decorative arrow scroll guide */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-60">
        <span className="text-xs tracking-widest text-gray-400 uppercase">Role para baixo</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-1.5 h-1.5 bg-brand-pink rounded-full"
        />
      </div>
    </section>
  );
}
