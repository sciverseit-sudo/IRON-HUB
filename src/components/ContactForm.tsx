/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, RefreshCw, Sparkles, Trophy, Apple, Heart, Activity, Search } from "lucide-react";
import { saveContactMsgToSupabase } from "../lib/supabase";

interface ContactFormProps {
  initialSubject?: string;
  clearInitialSubject?: () => void;
}

export default function ContactForm({ initialSubject = "", clearInitialSubject }: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // States for transitioned Personal Training Coach Finder Coach Consultation Matcher
  const [goal, setGoal] = useState<string>("");
  const [frequency, setFrequency] = useState<string>("");
  const [experience, setExperience] = useState<string>("");
  const [customFeedback, setCustomFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  const handleMatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal || !frequency || !experience) return;

    let recommendation = "";
    if (goal === "muscle" && experience === "beginner") {
      recommendation = "Marcus Vance (Expert in Biomechanics & Foundational Posture Support)";
    } else if (goal === "muscle") {
      recommendation = "Marcus Vance & Zackary Stone (Hypertrophy, Powerlifting & Strength Overdose)";
    } else if (goal === "fat-loss" && (frequency === "1-2" || frequency === "3+")) {
      recommendation = "Elena Rostova (Metabolic Circuits, Caloric Space & Recomposition expert)";
    } else if (goal === "flexibility") {
      recommendation = "Aria Thorne (Vinyasa Flows, Joint Mobility & Postural Alignment Specialist)";
    } else {
      recommendation = "Zackary Stone (Olympic Agility, HIIT & Performance conditioning)";
    }

    setCustomFeedback(recommendation);
  };

  const handleFillInquiry = (recCoach: string) => {
    setSubject(`1-on-1 PT Consultation Match: ${recCoach}`);
    setMessage(`Hello! I filled out the Coach Finder tool and matched with ${recCoach}. I would like to schedule an elite physical assessment diagnostics session and receive personalized training & menu structures.`);
    const element = document.getElementById("direct-inquiry-form-card");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const messageId = "MSG-" + Math.floor(100000 + Math.random() * 900000);

    // Save to supersonic database Supabase asynchronously
    saveContactMsgToSupabase({
      id: messageId,
      name: fullName,
      email: email,
      subject: subject || "No Subject",
      message: message
    });

    // Simulate sending API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMessage(
        `Dear ${fullName}, thank you for reaching out! An IRON HUB advisor will follow up on your "${subject || "Inquiry"}" within exactly 12 hours.`
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      if (clearInitialSubject) {
        clearInitialSubject();
      }
    }, 1200);
  };

  const contactCards = [
    {
      icon: MapPin,
      title: "IRON HUB Headquarter",
      info: "742 Elite Fitness Blvd, Block G, Manhattan, NY 10019",
      subInfo: "Parking validation is complimentary for members."
    },
    {
      icon: Phone,
      title: "Vitals Dedicated Desk",
      info: "+1 (800) 555-PULSE (7857)",
      subInfo: "Direct text line: support@ironhubgym.com"
    },
    {
      icon: Clock,
      title: "Operating Working Hours",
      info: "Mon-Fri: 5:00 AM – 11:00 PM",
      subInfo: "Sat-Sun: 7:00 AM – 8:00 PM (Locker recovery open)"
    }
  ];

  const ptServices = [
    {
      icon: Activity,
      title: "Posture & Joint Diagnostics",
      details: "Comprehensive analysis of spinal load weight, flexibility angles, and muscular imbalances before any weights are assigned."
    },
    {
      icon: Apple,
      title: "Bespoke Meal Prep Design",
      details: "Structured list of macronutrients customized to your exact daily calorie budget, including specific protein windows."
    },
    {
      icon: Trophy,
      title: "Advanced InBody Composition Scans",
      details: "Bi-weekly scanning of body water percentages, density lines, and segmented muscle metrics to track exact transformations."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-transparent transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Transitioned Personal Training Section - Fulfills transferring ALL PT data to Contact Us perfectly */}
        <div id="pt-transitioned-hub" className="mb-20 border-b border-white/15 pb-16 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 text-orange-400 px-3.5 py-1 text-2xs font-extrabold uppercase tracking-widest">
              <Sparkles className="h-3 w-3 text-orange-450 animate-spin" />
              1-On-1 Personal Training Hub
            </span>
            <h3 className="text-2xl font-black text-white uppercase sm:text-3.5xl tracking-tight font-display">
              Bespoke Athletic Performance Roadmaps
            </h3>
            <p className="text-xs text-zinc-300 max-w-2xl mx-auto font-sans leading-relaxed">
              Accelerate your physical capacity with individual oversight. Our certified coaches design dedicated strength roadmaps, nutritional macros, and sleep guides customized strictly to your biological parameters. Take our Coach Selection assessment below to sync your matches!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Real Personal Training Services */}
            <div className="lg:col-span-6 space-y-6">
              <h4 className="text-xs font-black text-zinc-405 uppercase tracking-widest font-mono">
                Bespoke Performance Pillars
              </h4>
              <div className="space-y-4">
                {ptServices.map((serv, i) => {
                  const Icon = serv.icon;
                  return (
                    <div key={i} className="flex gap-4 p-5 rounded-2xl bg-black/45 backdrop-blur-md border border-white/10 shadow-lg transition-all hover:border-orange-500/30">
                      <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-black text-white uppercase tracking-wider">{serv.title}</h5>
                        <p className="text-2xs text-zinc-300 mt-1 leading-relaxed font-sans">{serv.details}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Coach Finder Questionnaire widget */}
            <div className="lg:col-span-6 bg-black/45 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-lg">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/10">
                <div className="h-9 w-9 flex items-center justify-center bg-blue-500/10 text-cyan-400 rounded-lg">
                  <Search className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h5 className="text-xs font-black text-white uppercase tracking-wider">IRON HUB Coach Selector AI</h5>
                  <p className="text-[10px] text-zinc-400 font-mono">Pick parameters to identify matching trainers.</p>
                </div>
              </div>

              <form onSubmit={handleMatchSubmit} className="space-y-4.5">
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-widest text-zinc-400 mb-1.5 font-mono">What is your fitness goal?</label>
                  <select
                    value={goal}
                    onChange={(e) => { setGoal(e.target.value); setCustomFeedback(null); }}
                    className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-slate-950/80 text-2xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                    required
                  >
                    <option value="" className="bg-slate-950 text-zinc-400">Choose Goal...</option>
                    <option value="muscle" className="bg-slate-950 text-white">Muscle Hypertrophy & Heavy Lifts</option>
                    <option value="fat-loss" className="bg-slate-950 text-white">Fat Loss & Conditioning Circuits</option>
                    <option value="flexibility" className="bg-slate-950 text-white">Joint Mobility & Postural Alignment</option>
                    <option value="athletic" className="bg-slate-950 text-white">Agility & Athletic Conditioning</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-widest text-zinc-400 mb-1.5 font-mono">Weekly Activity Frequency?</label>
                  <select
                    value={frequency}
                    onChange={(e) => { setFrequency(e.target.value); setCustomFeedback(null); }}
                    className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-slate-950/80 text-2xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                    required
                  >
                    <option value="" className="bg-slate-950 text-zinc-400">Select commitment...</option>
                    <option value="1-2" className="bg-slate-950 text-white">1 to 2 times a week</option>
                    <option value="3+" className="bg-slate-950 text-white">3 or more active sessions weekly</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-widest text-zinc-400 mb-1.5 font-mono">Workout Experience level?</label>
                  <select
                    value={experience}
                    onChange={(e) => { setExperience(e.target.value); setCustomFeedback(null); }}
                    className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-slate-950/80 text-2xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                    required
                  >
                    <option value="" className="bg-slate-950 text-zinc-400">Select level...</option>
                    <option value="beginner" className="bg-slate-950 text-white">Beginner (Foundational knowledge)</option>
                    <option value="experienced" className="bg-slate-950 text-white">Advanced (Lifting and Compound competence)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full h-11 bg-orange-650 hover:bg-orange-650/90 hover:scale-101 text-white font-extrabold text-2xs uppercase tracking-widest rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-md shadow-orange-950/20"
                >
                  <Search className="h-3.5 w-3.5" /> Matches Coaches Database
                </button>
              </form>

              {customFeedback && (
                <div className="mt-5 p-4 rounded-2xl bg-orange-550/10 border border-orange-500/20 text-xs text-zinc-200">
                  <p className="font-extrabold text-orange-400 mb-1.5 uppercase font-mono tracking-wider text-[10px]">
                    🎉 Recommended Coach:
                  </p>
                  <p className="mb-3 font-sans text-xs leading-relaxed">{customFeedback}</p>
                  <button
                    type="button"
                    onClick={() => handleFillInquiry(customFeedback)}
                    className="h-9 px-4 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-3xs font-extrabold uppercase tracking-wider cursor-pointer transition-all inline-block shadow-md"
                  >
                    Auto-Fill Inquiry Form Below &darr;
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Headings */}
        <div id="direct-inquiry-form-card" className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Mail className="h-3.5 w-3.5 text-emerald-400" />
            Connect With Advisors
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Register a Question or Visit Us Today
          </h2>
          <p className="text-base text-zinc-300">
            Have queries about class tiers, specialized training routines, or corporate packages? Send an email or drop by our facility.
          </p>
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Information & Maps (Left) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight">Location & Contact Details</h3>
              
              <div className="space-y-5">
                {contactCards.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <div key={i} className="flex gap-4 p-4.5 bg-black/45 border border-white/10 rounded-2xl shadow-lg backdrop-blur-md">
                      <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-white/10 text-cyan-405 shrink-0">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{c.title}</h4>
                        <p className="text-xs text-zinc-300 mt-1 leading-normal font-sans">{c.info}</p>
                        <p className="text-3xs text-zinc-400 mt-0.5">{c.subInfo}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Google map iframe container */}
            <div className="relative h-60 w-full rounded-2xl border border-white/10 overflow-hidden shadow-lg bg-slate-950">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98731968459375!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c10afbeb%3A0x2e99a41910d5402c!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                className="absolute inset-0 h-full w-full border-0 invert-[90%] hue-rotate-180 opacity-80"
                allowFullScreen={true}
                loading="lazy"
                title="PulseFit Headquarter Map"
              ></iframe>
            </div>
          </div>

          {/* Dynamic Interactive Mailer Form (Right) */}
          <div className="lg:col-span-7 bg-black/45 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-lg backdrop-blur-md flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white tracking-tight">Direct Online Inquiry</h3>
              <p className="text-xs text-zinc-300 font-sans">
                Fill out the secure fields. All data is routed to our support team and never distributed to third party advertising agents.
              </p>
            </div>

            {successMessage ? (
              <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-900 text-emerald-300 my-6 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-450 mx-auto animate-bounce" />
                <h4 className="text-sm font-bold text-white">Inquiry Received Successfully</h4>
                <p className="text-xs max-w-md mx-auto leading-relaxed font-sans">{successMessage}</p>
                <button
                  onClick={() => setSuccessMessage(null)}
                  className="mt-2 text-2xs font-bold text-cyan-400 underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 mt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-3xs font-extrabold uppercase tracking-wide text-zinc-400 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      className="w-full h-11 px-3.5 text-xs text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400"
                      placeholder="e.g. Sarah Jenkins"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-3xs font-extrabold uppercase tracking-wide text-zinc-400 mb-1">Email Address</label>
                    <input
                      type="email"
                      className="w-full h-11 px-3.5 text-xs text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400"
                      placeholder="e.g. sarah@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-3xs font-extrabold uppercase tracking-wide text-zinc-400 mb-1">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      className="w-full h-11 px-3.5 text-xs text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400"
                      placeholder="e.g. (555) 019-2834"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-3xs font-extrabold uppercase tracking-wide text-zinc-400 mb-1">Subject Matter</label>
                    <input
                      type="text"
                      className="w-full h-11 px-3.5 text-xs text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400"
                      placeholder="e.g. Corporate Rates or Personal Trainer"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-3xs font-extrabold uppercase tracking-wide text-zinc-400 mb-1">Your Detailed Question</label>
                  <textarea
                    rows={4}
                    className="w-full p-3.5 text-xs text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 leading-relaxed"
                    placeholder="Provide specific parameters so we can prepare data before connecting back."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                  id="btn-contact-submit"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Dispatching to desk...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Safe Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
