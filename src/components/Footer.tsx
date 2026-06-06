/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Dumbbell, Instagram, Facebook, Youtube, Send, ChevronDown, CheckCircle2, MessageSquareText } from "lucide-react";
import { FAQS } from "../data";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setIsSubmittingNewsletter(e);
    }
  };

  const setIsSubmittingNewsletter = (e: React.FormEvent) => {
    setIsSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail("");
    }, 2000);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleSupportClick = () => {
    // Standard secure external URL redirect fallback or simulated action window
    const baseMsg = encodeURIComponent("Hello IRON HUB Team! I would like to inquire about membership, coaching, or booking classes.");
    window.open(`https://wa.me/18005557857?text=${baseMsg}`, "_blank", "referrer");
  };

  return (
    <footer className="relative border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors duration-300">
      
      {/* 1. Interactive FAQs Subsection banner */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-b border-slate-100 dark:border-slate-850">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="text-center space-y-2 mb-8">
            <h4 className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-mono">Frequently Asked Questions</h4>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Got Questions? We Have Answers</h3>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-150/80 bg-slate-50/50 overflow-hidden dark:bg-slate-950/40 dark:border-slate-805"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-4.5 text-left text-xs font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180 text-blue-500" : ""}`} />
                  </button>

                  {isOpen && (
                    <div className="p-4.5 pt-0 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100/50 dark:border-slate-850 font-sans">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Main Footer Grid Content */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          
          {/* Col 1: Brand & Socials */}
          <div className="md:col-span-4 space-y-5">
            <button
              onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="flex items-center gap-2 text-left filter hover:brightness-105 transition-all cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white shadow-md">
                <Dumbbell className="h-5 w-5" />
              </div>
              <div>
                <span className="text-base font-bold tracking-tight text-slate-800 dark:text-white">IRON HUB</span>
                <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-500">Premium Performance Lab</span>
              </div>
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
              Cultivating dynamic strength and longevity through targeted biomechanics, high fidelity wellness coaching, and therapeutic recovery.
            </p>

            <div className="flex items-center gap-2.5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="h-8 w-8 bg-slate-50 border border-slate-150 hover:bg-blue-600 hover:text-white hover:border-blue-600 rounded-lg flex items-center justify-center text-slate-550 transition-colors dark:bg-slate-900 dark:border-slate-800 dark:text-slate-355"
                title="IRON HUB on Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="h-8 w-8 bg-slate-50 border border-slate-150 hover:bg-blue-600 hover:text-white hover:border-blue-600 rounded-lg flex items-center justify-center text-slate-550 transition-colors dark:bg-slate-900 dark:border-slate-800 dark:text-slate-355"
                title="IRON HUB on Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="h-8 w-8 bg-slate-50 border border-slate-150 hover:bg-blue-600 hover:text-white hover:border-blue-600 rounded-lg flex items-center justify-center text-slate-550 transition-colors dark:bg-slate-900 dark:border-slate-800 dark:text-slate-355"
                title="IRON HUB on YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
              {["home", "about", "classes", "shop", "plans", "trainers", "gallery", "blog", "contact"].map((lnk) => (
                <li key={lnk}>
                  <button
                    onClick={() => { setActiveTab(lnk); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="hover:text-blue-600 transition-colors cursor-pointer text-left capitalize"
                  >
                    {lnk.replace("-", " ")}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Newsletter & Timings */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Newsletter Subscription</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
              Get weekly science-backed workout splits, protein formulas, and rest-day recovery metrics directly to your inbox.
            </p>

            {isSubscribed ? (
              <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-2 text-2xs text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Joined PulseWeekly list successfully! check your email inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  className="flex-1 h-10 px-3.5 text-xs text-slate-850 bg-transparent border border-slate-205 dark:border-slate-850 dark:text-white rounded-xl focus:outline-none focus:border-blue-505"
                  placeholder="name@example.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="h-10 bg-blue-600 hover:bg-blue-700 text-white w-10 flex items-center justify-center rounded-xl cursor-pointer"
                  title="Subscribe to Newsletter List"
                  id="btn-footer-newsletter-submit"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
            
            <p className="text-[10px] text-slate-400 pt-1">
              *We respect your privacy. Unsubscribe cleanly at any time with a single click.
            </p>
          </div>

        </div>

        {/* Legal boundaries */}
        <div className="mt-12 pt-6 border-t border-slate-100 dark:border-slate-850 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-400">
          <span>&copy; {new Date().getFullYear()} IRON HUB Gym & Performance Lab, LLC. All physical rights reserved.</span>
          <div className="flex gap-3">
             <a href="#privacy" className="hover:underline">Privacy Policy</a>
             <span>•</span>
             <a href="#terms" className="hover:underline">Terms of Service</a>
             <span>•</span>
             <a href="#cookie" className="hover:underline">Cookie Settings</a>
          </div>
        </div>
      </div>

      {/* 3. Floating Absolute WhatsApp Contact Help Button - Compact Circle on Mobile, Full Pill on Laptop */}
      <div className="fixed bottom-6 right-6 z-90">
        <button
          onClick={handleSupportClick}
          className="flex h-12 w-12 md:h-auto md:w-auto items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold p-0 md:px-4 md:py-3 rounded-full shadow-2xl transition-all hover:scale-103 cursor-pointer shrink-0"
          title="Direct WhatsApp Support Desk"
          id="btn-whatsapp-floating"
        >
          <MessageSquareText className="h-5 w-5 animate-pulse" />
          <span className="hidden md:block text-xs font-black tracking-wide whitespace-nowrap">Trainer Chat Hotline</span>
        </button>
      </div>

    </footer>
  );
}
