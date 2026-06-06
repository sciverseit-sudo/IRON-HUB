/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Instagram, Facebook, Linkedin, Twitter, Sparkles, Award, MapPin } from "lucide-react";
import { TRAINERS } from "../data";
import { Trainer } from "../types";

interface TrainersProps {
  onTrainerBook: (trainerName: string) => void;
}

export default function Trainers({ onTrainerBook }: TrainersProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-24 bg-transparent transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            Elite Certified Instructors
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Meet the PulseFit Coaching Vault
          </h2>
          <p className="text-base text-zinc-300">
            Highly trained biomechanics specialists, orthopedic physical therapists, and recovery gurus dedicated strictly to elevating your movement safety and performance capabilities.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS.map((trainer) => {
            const hasInstagram = !!trainer.socialLinks.instagram;
            const hasLinkedin = !!trainer.socialLinks.linkedin;
            const hasFacebook = !!trainer.socialLinks.facebook;
            const hasTwitter = !!trainer.socialLinks.twitter;

            return (
              <div
                key={trainer.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-150/80 bg-slate-50/50 dark:bg-slate-950 dark:border-slate-800/85 overflow-hidden transition-all duration-300 hover:shadow-lg"
                onMouseEnter={() => setHoveredId(trainer.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Visual Image container with cover overlay */}
                <div className="relative h-72 sm:h-80 overflow-hidden bg-slate-900">
                  <img
                    src={trainer.photo}
                    alt={trainer.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Gradient Veil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent opacity-80" />

                  {/* social links floating panels on hover review */}
                  <div className="absolute bottom-4 right-4 flex flex-col gap-2 transition-all duration-300 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 z-10">
                    {hasInstagram && (
                      <a
                        href={trainer.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 w-8 bg-white/90 backdrop-blur hover:bg-blue-600 hover:text-white dark:bg-slate-900/90 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 shadow transition-colors"
                        title="Instagram profile Link"
                        id={`social-ig-${trainer.id}`}
                      >
                        <Instagram className="h-4 w-4" />
                      </a>
                    )}
                    {hasLinkedin && (
                      <a
                        href={trainer.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 w-8 bg-white/90 backdrop-blur hover:bg-blue-600 hover:text-white dark:bg-slate-900/90 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 shadow transition-colors"
                        title="LinkedIn profile link"
                        id={`social-in-${trainer.id}`}
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                    {hasFacebook && (
                      <a
                        href={trainer.socialLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 w-8 bg-white/90 backdrop-blur hover:bg-blue-600 hover:text-white dark:bg-slate-900/90 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 shadow transition-colors"
                        title="Facebook web profile link"
                        id={`social-fb-${trainer.id}`}
                      >
                        <Facebook className="h-4 w-4" />
                      </a>
                    )}
                    {hasTwitter && (
                      <a
                        href={trainer.socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 w-8 bg-white/90 backdrop-blur hover:bg-blue-600 hover:text-white dark:bg-slate-900/90 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 shadow transition-colors"
                        title="Twitter standard profile link"
                        id={`social-tw-${trainer.id}`}
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  {/* Specialization Badge overlay */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 bg-blue-600/90 text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md">
                      <Award className="h-3 w-3" />
                      {trainer.experience}
                    </span>
                  </div>
                </div>

                {/* Details text context info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-base font-bold text-slate-800 dark:text-white tracking-tight">{trainer.name}</h3>
                    </div>
                    <p className="text-2xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest leading-none">
                      {trainer.role}
                    </p>
                    
                    {/* Focus specialization details */}
                    <div className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 mt-2 font-medium">
                      <strong className="text-slate-700 dark:text-slate-200 block text-2xs mb-0.5">Discipline Focus:</strong>
                      {trainer.specialization}
                    </div>

                    <p className="text-2xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-3 italic pt-2 border-t border-slate-100 dark:border-slate-850">
                      &ldquo;{trainer.bio}&rdquo;
                    </p>
                  </div>

                  {/* Connect and Book Actions buttons */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onTrainerBook(trainer.name)}
                      className="w-full h-9 bg-slate-150/80 group-hover:bg-blue-650 group-hover:bg-blue-600 text-slate-700 group-hover:text-white border-blue-500 hover:border rounded-xl text-3xs font-extrabold uppercase tracking-wider transition-all cursor-pointer dark:bg-slate-805 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-blue-650 dark:group-hover:bg-blue-500"
                      id={`btn-trainer-contact-${trainer.id}`}
                    >
                      Inquire Coach Consultation
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
