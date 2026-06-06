/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Play, Flame, ArrowRight, ShieldCheck, Trophy, Sparkles } from "lucide-react";

interface HeroProps {
  onJoinClick: () => void;
  onTrialClick: () => void;
}

export default function Hero({ onJoinClick, onTrialClick }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-zinc-950 text-white select-none">
      
      {/* Background Image of the Gym covering the full viewport area - REAL GYM IMAGE DISPLAYED IN NORMAL COLORS */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop"
          alt="IRON HUB Bright Premium Gym Center"
          className="h-full w-full object-cover object-center transform scale-102 brightness-100 contrast-100"
          referrerPolicy="no-referrer"
        />
        {/* Soft, beautiful, highly transparent natural dark overlay letting the real gym's colors and lighting pop, while keeping text sharp */}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Decorative colored glow highlights reflecting our bright premium lights - ELECTRIC BLUE, PURPLE NEON, GOLD */}
      <div className="absolute top-1/4 left-4 sm:left-1/10 z-1 h-[280px] w-[280px] rounded-full bg-cyan-500/15 blur-[110px] animate-pulse" />
      <div className="absolute bottom-1/3 right-4 sm:right-1/10 z-1 h-[320px] w-[320px] rounded-full bg-fuchsia-500/18 blur-[120px]" />
      <div className="absolute bottom-10 left-1/3 z-1 h-[260px] w-[260px] rounded-full bg-amber-500/14 blur-[100px]" />

      {/* 3D Floating Interactive Metrics Card 1 (Left) */}
      <motion.div
        initial={{ opacity: 0, x: -70, y: 50 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        style={{ perspective: 1000 }}
        className="absolute left-8 lg:left-16 top-1/3 hidden lg:block z-20"
      >
        <motion.div
          whileHover={{ rotateY: 18, rotateX: -12, scale: 1.08, z: 40 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="p-4.5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl space-y-2 select-none cursor-grab active:cursor-grabbing preserve-3d animate-float-3d"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[9px] font-mono tracking-widest text-cyan-300 font-extrabold uppercase">BIOMETRICS MONITOR</span>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-black text-white font-display">98.4%</span>
            <span className="block text-[8px] text-zinc-400 uppercase font-mono tracking-wider font-sans">ATHLETIC ACCURACY INDEX</span>
          </div>
        </motion.div>
      </motion.div>

      {/* 3D Floating Interactive Metrics Card 2 (Right) */}
      <motion.div
        initial={{ opacity: 0, x: 70, y: -50 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        style={{ perspective: 1000 }}
        className="absolute right-8 lg:right-16 bottom-1/4 hidden lg:block z-20"
      >
        <motion.div
          whileHover={{ rotateY: -18, rotateX: 12, scale: 1.08, z: 40 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="p-4.5 rounded-2xl bg-black/40 backdrop-blur-md border border-orange-500/20 shadow-2xl space-y-2 select-none cursor-grab active:cursor-grabbing preserve-3d animate-float-3d-delayed"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-[9px] font-mono tracking-widest text-orange-405 font-extrabold uppercase">STEEL STRESS</span>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-black text-white font-display">640 KG</span>
            <span className="block text-[8px] text-zinc-400 uppercase font-mono tracking-wider font-sans font-medium">MAX COMPOUND LOAD PEAK</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Hero Content positioned perfectly centered with exceptional contrast */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 lg:py-24 perspective-1000">
        <div className="space-y-5 preserve-3d">
          
          {/* Huge Gym Center Title - Moved to the absolute top, styled in premium single solid color and fully italicized */}
          <div className="space-y-1.5">
            <motion.h1
              initial={{ opacity: 0, scale: 0.82, rotateX: -30, y: -20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              whileHover={{ rotateY: 12, rotateX: -8, scale: 1.03, z: 30 }}
              transition={{ type: "spring", stiffness: 180, damping: 15 }}
              className="text-4xl xs:text-5xl sm:text-7xl md:text-9xl lg:text-10xl font-display font-black tracking-tight uppercase leading-none italic text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)] cursor-pointer select-none"
            >
              IRON HUB
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-xs sm:text-sm font-extrabold tracking-[0.3em] text-orange-400 uppercase font-mono drop-shadow-sm"
            >
              Premium Hybrid Fitness Lab & Gym
            </motion.p>
          </div>


          {/* High Impact short description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-zinc-100 font-sans leading-relaxed font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
          >
            Combine elite biomechanical heavy steel, AI-engineered biometric performance tracking, and supportive certified master coaches to unlock a vital, indestructible version of yourself.
          </motion.p>

          {/* Call to Action Buttons focused on the center overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <button
              onClick={onJoinClick}
              className="flex h-12.5 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 px-8 font-black text-xs uppercase tracking-wider text-white shadow-lg hover:shadow-orange-600/30 hover:-translate-y-0.5 active:translate-y-0 duration-200 cursor-pointer"
              id="btn-hero-join"
            >
              Join Iron Hub Now
              <ArrowRight className="h-4 w-4" />
            </button>
            
            <button
              onClick={onTrialClick}
              className="flex h-12.5 items-center justify-center gap-2 rounded-xl bg-zinc-900/90 border border-zinc-700/80 hover:border-orange-500 hover:text-orange-400 px-8 font-black text-xs uppercase tracking-wider text-white shadow-md hover:bg-zinc-850 duration-200 cursor-pointer"
              id="btn-hero-trial"
            >
              <Play className="h-3.5 w-3.5 text-orange-500 fill-orange-500" />
              Book Free Trial Session
            </button>
          </motion.div>

          {/* Bottom Trust Highlight Grid indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="grid grid-cols-3 max-w-xl mx-auto gap-4 pt-8 border-t border-white/10"
          >
            <div className="text-center space-y-1">
              <span className="block text-xl md:text-2xl font-black text-white">50+</span>
              <span className="block text-[9px] text-zinc-300 uppercase font-mono tracking-widest font-bold">Master Coaches</span>
            </div>
            
            <div className="text-center space-y-1 border-x border-white/10">
              <span className="block text-xl md:text-2xl font-black text-orange-400">15k+</span>
              <span className="block text-[9px] text-zinc-300 uppercase font-mono tracking-widest font-bold">Elite Partners</span>
            </div>

            <div className="text-center space-y-1">
              <span className="block text-xl md:text-2xl font-black text-white">100%</span>
              <span className="block text-[9px] text-zinc-300 uppercase font-mono tracking-widest font-bold">Performance</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Decorative bottom fade out banner */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#090d16]/10 to-transparent pointer-events-none" />
    </section>
  );
}
