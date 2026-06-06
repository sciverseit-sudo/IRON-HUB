/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, Eye, Image } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filterCategories = ["All", "Gym Floor", "Yoga Studio", "Cardio", "Wellness & Cafe"];

  const filteredItems = activeCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section className="py-16 md:py-24 bg-transparent transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            Establishment Showcase
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The Physical Atmosphere of PulseFit Gym
          </h2>
          <p className="text-base text-zinc-300">
            Take a virtual tour through our architectural layouts. Clean, spacious zones designed entirely to elevate mental focus and postural balance.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {filterCategories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4.5 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                activeCategory === c
                  ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-72 rounded-2xl border border-slate-200/50 dark:border-slate-850 bg-white/40 overflow-hidden cursor-pointer shadow-sm shadow-slate-100 dark:shadow-none"
            >
              <img
                src={item.imageUrl}
                alt={item.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay veil */}
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/65 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6" />

              {/* Floating icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="h-11 w-11 flex items-center justify-center bg-white/95 text-blue-600 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                  <Eye className="h-5 w-5" />
                </div>
              </div>

              {/* Caption text */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-slate-950/90 to-transparent text-white truncate max-h-24">
                <span className="block text-[10px] font-extrabold uppercase tracking-widest text-blue-400 mb-1">
                  {item.category}
                </span>
                <span className="text-xs font-semibold leading-relaxed block overflow-hidden text-ellipsis whitespace-nowrap">
                  {item.caption}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Fullscreen Preview Lightbox modal overlay */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-100 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full max-h-[80vh] flex flex-col items-center">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.caption}
                className="max-h-[70vh] max-w-full object-contain rounded-xl border border-slate-800"
                referrerPolicy="no-referrer"
              />
              <div className="mt-4 text-center text-white max-w-xl">
                <span className="inline-block bg-blue-600 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest mb-1.5">
                  {selectedImage.category}
                </span>
                <p className="text-sm font-medium leading-relaxed">{selectedImage.caption}</p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 right-0 text-white hover:text-slate-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                ✕ Close Preview
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
