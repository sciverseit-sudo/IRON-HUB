/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Clock, Calendar, User, AlignLeft, Sparkles, CheckSquare } from "lucide-react";
import { CLASS_PROGRAMS } from "../data";
import { ClassProgram } from "../types";

interface ClassesProps {
  onClassBook: (classProg: ClassProgram, selectedSlot: string) => void;
}

export default function Classes({ onClassBook }: ClassesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Strength", "Weight Loss", "Cardio", "CrossFit", "Yoga", "Zumba", "Functional"];

  const filteredClasses = selectedCategory === "All"
    ? CLASS_PROGRAMS
    : CLASS_PROGRAMS.filter(item => item.category === selectedCategory);

  return (
    <section className="py-16 md:py-24 bg-transparent transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            Class Programs & Scheduling
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Live Interactive Group Classes
          </h2>
          <p className="text-base text-zinc-300">
            Fusing group energy, calibrated soundtracks, and expert structural guidance. Filter by training discipline and grab a confirmed spot today.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`btn-cat-${cat.toLowerCase().replace(" ", "-")}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4.5 py-2 text-xs font-bold rounded-full border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClasses.map((item) => {
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-150/80 bg-white/40 dark:bg-slate-950 dark:border-slate-800/80 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 overflow-hidden"
              >
                
                {/* Visual Image Banner & Badge overlay */}
                <div className="relative h-56 overflow-hidden bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Category Badging */}
                  <span className="absolute top-4 left-4 bg-blue-600/90 text-white text-3xs font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md">
                    {item.category}
                  </span>

                  {/* Level Badging */}
                  <span className="absolute top-4 right-4 bg-slate-150/90 text-slate-800 text-3xs font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md dark:bg-slate-900/90 dark:text-slate-200">
                    {item.intensity}
                  </span>

                  {/* Program Title Overlaid */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-bold text-white tracking-tight line-clamp-1">{item.name}</h3>
                  </div>
                </div>

                {/* Details Content Box */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Description Text */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                      {item.description}
                    </p>

                    {/* Meta stats lines */}
                    <div className="grid grid-cols-2 gap-y-2.5 gap-x-2 pt-3 border-t border-slate-100 dark:border-slate-850 text-2xs font-bold text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-blue-500" />
                        <span>Duration: {item.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Coach: {item.trainerName.split(" ")[0]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Slot selector row & Interactive Booking buttons */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-850">
                    <p className="text-2xs font-extrabold uppercase tracking-wide text-slate-400 mb-2">Available Class Slots:</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.schedule.map((slot, sIdx) => (
                        <button
                          key={sIdx}
                          id={`btn-class-book-${item.id}-${sIdx}`}
                          onClick={() => onClassBook(item, slot)}
                          className="px-2 py-1 text-3xs font-mono font-bold bg-slate-100/95 text-slate-700 hover:bg-blue-600 hover:text-white rounded-md cursor-pointer transition-colors dark:bg-slate-800 dark:text-slate-350 dark:hover:bg-blue-500"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      {/* Spots Status line */}
                      <span className="text-3xs font-bold text-slate-400 uppercase">
                        🔥 Spots Left:{" "}
                        <span className={`font-black ${item.spotsLeft <= 3 ? "text-rose-500" : "text-emerald-500"}`}>
                          {item.spotsLeft}/{item.spotsTotal}
                        </span>
                      </span>

                      <button
                        onClick={() => onClassBook(item, item.schedule[0])}
                        className="h-8 inline-flex items-center justify-center rounded-lg bg-blue-600 px-3.5 text-2xs font-bold text-white hover:bg-blue-700 transition-all cursor-pointer"
                        id={`btn-class-reserve-${item.id}`}
                      >
                        Book First Spot
                      </button>
                    </div>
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
