/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Shield, Heart, Award, CheckCircle2 } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      icon: Award,
      title: "Science-Backed Guidance",
      description: "Our instructors are formally certified in Kinesiology, Sports Biomechanics, or specialized Eastern Yoga alignment methodologies."
    },
    {
      icon: Shield,
      title: "Ultra-Clean & Advanced Facilities",
      description: "Advanced hospital-grade ventilation, pristine dual saunas, computerized security, and thorough sanitation routines every 4 hours."
    },
    {
      icon: Heart,
       title: "Holistic Recovery Ecosystem",
      description: "We don't believe in burn-out. Our hydro-massages, contrast plunge wells, and custom raw fuel bars treat athletic rebuild seriously."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-transparent transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            Our Story & Heritage
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Cultivating Elite Human Physical Vitality Since 2018
          </h2>
          <p className="text-base text-zinc-300">
            PulseFit began with a simple mission: to rescue fitness from dull routines and high-pressure environments by pairing high-performance biomechanics with ultimate wellness recovery.
          </p>
        </div>

        {/* Feature Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600&auto=format&fit=crop"
                alt="PulseFit interior gym setups"
                className="rounded-2xl h-60 w-full object-cover shadow-md"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop"
                className="rounded-2xl h-44 w-full object-cover shadow-md"
                alt="Cardio rowing sessions"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop"
                alt="Peaceful yoga sessions"
                className="rounded-2xl h-44 w-full object-cover shadow-md"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop"
                alt="Barbell heavy lifts"
                className="rounded-2xl h-60 w-full object-cover shadow-md"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Badges */}
            <div className="absolute -bottom-4 right-4 bg-emerald-500 text-white font-bold p-5 rounded-2xl shadow-xl max-w-44 border border-emerald-400 text-center animate-pulse">
              <p className="text-2xl">100%</p>
              <p className="text-[10px] uppercase font-bold tracking-wider mt-1">Holistic Commitment</p>
            </div>
          </div>

          {/* Description Text Panel */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
              Why Elite Performers Choose PulseFit Gym
            </h3>
            <p className="text-slate-655 text-slate-600 dark:text-slate-450 leading-relaxed">
              We understand that stepping into standard fitness complexes can feel sterile and intimidating. That's why we customized our layouts with soft amber aesthetics, spacious structural pathways, and interactive group pods.
            </p>
            <p className="text-slate-655 text-slate-600 dark:text-slate-450 leading-relaxed font-semibold">
              Our unique approach revolves around structural longevity:
            </p>

            <ul className="space-y-3">
              {[
                "Complimentary assessment of spinal joints & posture on day 1",
                "Advanced customizable high-intensity heart interval training",
                "Direct connection to private organic macro fuel bar",
                "Heated dry cedar saunas & custom cold plunges for rapid repair",
              ].map((benefit, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-350">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Core Values Bento Layout */}
        <div className="border-t border-slate-150 dark:border-slate-800/80 pt-16">
          <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white text-center mb-10">Our Core Philosophy</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl border border-slate-100 bg-slate-50/50 dark:bg-slate-950 dark:border-slate-800/60 transition-all hover:bg-slate-50 dark:hover:bg-slate-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 mb-4">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-white mb-2">{v.title}</h4>
                  <p className="text-sm text-slate-605 text-slate-600 dark:text-slate-400 leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
