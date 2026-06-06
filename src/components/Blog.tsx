/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, Calendar, Clock, User, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BLOG_POSTS } from "../data";
import { BlogPost } from "../types";

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section className="py-16 md:py-24 bg-transparent transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-400 font-mono">
            <Sparkles className="h-3.5 w-3.5 text-lime-400 animate-pulse" />
            Core Research & Intel
          </div>
          <h2 className="text-3xl font-display font-black tracking-tight text-white sm:text-4xl uppercase">
            Latest Vitality & Fitness Publications
          </h2>
          <p className="text-base text-zinc-300 font-sans">
            Demystifying workout structures, macro nutrition timing, and sleep restoration routines using actual scientific laboratory data.
          </p>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.35) }}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50/30 dark:bg-zinc-900/40 dark:border-zinc-800 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-orange-500/20 hover:-translate-y-1"
            >
              
              {/* Post Visual Banner */}
              <div className="relative h-48 overflow-hidden bg-zinc-900">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-zinc-950/0 to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center rounded-lg bg-orange-600 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-white font-mono">
                  {post.category}
                </span>
              </div>

              {/* Text Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta date and duration info */}
                  <div className="flex items-center gap-3.5 text-[10px] font-bold text-zinc-400 font-mono mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-orange-500" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-orange-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-zinc-800 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors tracking-tight line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed mt-2.5 line-clamp-3">
                    {post.summary}
                  </p>
                </div>

                {/* Bottom author details and trigger action */}
                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-2xs font-extrabold text-zinc-500 dark:text-zinc-400">
                    <User className="h-3.5 w-3.5 text-orange-500" />
                    <span>By Coach {post.author.split(" ")[0]}</span>
                  </div>
                  
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-1 text-2xs font-bold text-orange-600 dark:text-orange-400 hover:gap-1.5 transition-all cursor-pointer"
                    id={`btn-read-blog-${post.id}`}
                  >
                    Read Intel
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

            </motion.article>
          ))}
        </div>

        {/* Detailed Modal Reading overlay screen */}
        <AnimatePresence>
          {selectedPost && (
            <div className="fixed inset-0 z-100 overflow-y-auto flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPost(null)}
                className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="relative max-w-3xl w-full bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl z-10"
              >
                
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-700 dark:hover:text-white cursor-pointer h-8 w-8 flex items-center justify-center border border-zinc-150 rounded-full dark:border-zinc-800 hover:scale-105 duration-200 bg-white dark:bg-zinc-900"
                  id="btn-close-blog"
                  title="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="space-y-6">
                  <div>
                    <span className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-3xs font-extrabold uppercase tracking-widest dark:bg-orange-950 dark:text-orange-300 font-mono">
                      {selectedPost.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display font-black text-zinc-900 dark:text-white tracking-tight mt-3">
                      {selectedPost.title}
                    </h3>
                    
                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-450 font-mono border-b border-zinc-100 dark:border-zinc-800 pb-4">
                      <span className="flex items-center gap-1.5 font-sans font-semibold text-zinc-700 dark:text-zinc-200">
                        <User className="h-4 w-4 text-orange-500" />
                        Written by: {selectedPost.author} (PulseFit Specialist)
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {selectedPost.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {selectedPost.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Banner illustration */}
                  <div className="h-64 sm:h-80 w-full overflow-hidden rounded-xl">
                    <img
                      src={selectedPost.image}
                      alt={selectedPost.title}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Core Paragraph Content iteration */}
                  <div className="space-y-4 text-sm text-zinc-700 dark:text-zinc-350 leading-relaxed font-sans">
                    {selectedPost.content.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {/* Core warning box or quote marker */}
                  <div className="p-4 rounded-xl bg-orange-50/50 border-l-4 border-orange-500 dark:bg-zinc-950 text-xs italic text-zinc-650 dark:text-zinc-400">
                    💪 "Consistency is superior to intensity. Design your health around daily sustainable blocks and the metrics will resolve themselves." — PulseCoaches
                  </div>

                  {/* Close Button element */}
                  <div className="flex justify-end pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <button
                      onClick={() => setSelectedPost(null)}
                      className="h-10 bg-zinc-100 text-zinc-700 px-5 rounded-xl text-xs font-bold hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 cursor-pointer transition-colors"
                    >
                      Finish Reading
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
