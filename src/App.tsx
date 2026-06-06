/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Star, CheckCircle, Flame, Dumbbell, ShieldCheck, Heart, Sparkles, MessageCircle, Navigation, ArrowRight, Database } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import MembershipPlans from "./components/MembershipPlans";
import Classes from "./components/Classes";
import Shop from "./components/Shop";
import Trainers from "./components/Trainers";
import Gallery from "./components/Gallery";
import Blog from "./components/Blog";
import ContactForm from "./components/ContactForm";
import BMICalculator from "./components/BMICalculator";
import Footer from "./components/Footer";

// Modals
import BookingModal from "./components/BookingModal";
import RegisterModal from "./components/RegisterModal";
import AiChatbot from "./components/AiChatbot";
import SupabasePanel from "./components/SupabasePanel";

// Data & Types
import { PRICING_PLANS, TRAINERS, CLASS_PROGRAMS, BLOG_POSTS, TESTIMONIALS } from "./data";
import { ClassProgram, PricingPlan } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [isSupabaseOpen, setIsSupabaseOpen] = useState<boolean>(false);

  // Booking states
  const [bookingClass, setBookingClass] = useState<ClassProgram | null>(null);
  const [bookingSlot, setBookingSlot] = useState<string>("");

  // Registration states
  const [registerPlan, setRegisterPlan] = useState<PricingPlan | null>(null);
  const [registerCycle, setRegisterCycle] = useState<"1 Month" | "3 Months" | "6 Months" | "1 Year">("1 Month");

  // Contact States
  const [initialContactSubject, setInitialContactSubject] = useState<string>("");

  // Global state for success triggers
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleBookTrigger = (classProg: ClassProgram, slot: string) => {
    setBookingClass(classProg);
    setBookingSlot(slot || classProg.schedule[0]);
  };

  const handleRegisterTrigger = (plan: PricingPlan, cycle: "1 Month" | "3 Months" | "6 Months" | "1 Year") => {
    setRegisterPlan(plan);
    setRegisterCycle(cycle);
  };

  const handleInquireTrigger = (subjectMatter: string) => {
    setInitialContactSubject(subjectMatter);
    setActiveTab("contact");
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between iron-hub-web-mesh-bg text-white transition-colors duration-300">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-100 max-w-sm bg-slate-950 border border-white/10 text-white p-4 rounded-xl shadow-2xl flex items-start gap-2.5 animate-bounce">
          <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-2xs font-medium leading-normal">
            <p className="font-bold text-white">Action Confirmed</p>
            <p className="text-zinc-305 mt-0.5">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Headersticky Navbar */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main View Renders */}
      <main className="flex-1 overflow-hidden">
        
        {/* COMPONENT ROUTINGS VIEW PAGES - WITH BEAUTIFUL TRANSITION HOOKS */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.985, rotateX: 2, y: 15 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.985, rotateX: -2, y: -15 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="w-full perspective-1000 preserve-3d"
          >
            {/* VIEW: HOME PAGE DETAILS */}
            {activeTab === "home" && (
              <div className="space-y-1">
                {/* Immersive Hero */}
                <Hero
                  onJoinClick={() => setActiveTab("plans")}
                  onTrialClick={() => handleBookTrigger(CLASS_PROGRAMS[4], CLASS_PROGRAMS[4].schedule[0])}
                />

                {/* Section 1: Membership Highlights summary */}
                <section className="py-16 bg-transparent transition-colors">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-3xs font-extrabold uppercase tracking-widest text-cyan-300">
                        <Sparkles className="h-3 w-3 text-emerald-500" />
                        Specialized Pricing Tiers
                      </span>
                      <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        Tailored Tiers Focused on Your Lifestyle
                      </h2>
                      <p className="text-xs text-zinc-300">
                        Get premium quality for value metrics. Click plans below to review benefits.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {PRICING_PLANS.map((plan) => (
                        <motion.div
                          whileHover={{ y: -8, scale: 1.03, rotateX: 4, rotateY: -4, z: 20 }}
                          transition={{ type: "spring", stiffness: 260, damping: 20 }}
                          key={plan.id}
                          className="p-6.5 rounded-2xl border border-white/10 bg-black/45 backdrop-blur-md flex flex-col justify-between shadow-lg cursor-pointer preserve-3d"
                        >
                          <div>
                            <h3 className="text-base font-bold text-white">{plan.name}</h3>
                            <p className="text-xs text-zinc-300 line-clamp-2 mt-2 leading-relaxed">{plan.description}</p>
                            <ul className="space-y-1.5 pt-4 text-2xs text-zinc-200 font-sans">
                              {plan.benefits.slice(0, 3).map((b, i) => (
                                <li key={i}>✓ {b}</li>
                              ))}
                            </ul>
                          </div>
                          <button
                            onClick={() => handleRegisterTrigger(plan, "1 Month")}
                            className="w-full mt-6 h-10 border border-white/15 bg-white/5 hover:border-cyan-400 hover:text-cyan-400 rounded-xl text-3xs font-extrabold uppercase tracking-wider text-zinc-200 cursor-pointer transition-all"
                          >
                            Inquire {plan.name.split(" ")[0]} Tiers
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Section 2: BMI Calculator split Layout */}
                <section className="py-16 bg-transparent transition-colors">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                      <div className="lg:col-span-4 space-y-5">
                        <span className="inline-flex items-center gap-1 bg-white/10 text-emerald-300 px-2.5 py-1 rounded-full text-3xs font-extrabold uppercase tracking-widest">
                          <Flame className="h-3.5 w-3.5" />
                          Dynamic Body Metrics
                        </span>
                        <h2 className="text-2xl font-black text-white tracking-tight sm:text-3xl leading-snug">
                          Your Body Metric Proportion Blueprint
                        </h2>
                        <p className="text-xs leading-relaxed text-zinc-300 font-sans">
                          Body Mass Index (BMI) is a valuable, fast estimate of healthy body alignment. Try our interactive form to calculate indices on the spot and receive automated advice matching your physical requirements.
                        </p>
                      </div>
                      <div className="lg:col-span-8">
                        <BMICalculator />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 3: Featured Classes programs */}
                <section className="py-16 bg-transparent transition-colors">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between items-baseline mb-10 gap-4">
                      <div className="space-y-1.5">
                        <span className="text-3xs font-extrabold uppercase tracking-widest text-cyan-400">Class Highlights</span>
                        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Group Fitness Dynamics</h2>
                      </div>
                      <button
                        onClick={() => setActiveTab("classes")}
                        className="text-xs font-bold text-cyan-405 hover:text-cyan-300 hover:underline cursor-pointer flex items-center gap-1"
                      >
                        View All Classes Program Scheduler &rarr;
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {CLASS_PROGRAMS.slice(0, 3).map((classProg) => (
                        <motion.div
                          whileHover={{ y: -8, scale: 1.02, rotateX: 3, rotateY: -3, z: 20 }}
                          transition={{ type: "spring", stiffness: 260, damping: 20 }}
                          key={classProg.id}
                          className="rounded-2xl border border-white/10 bg-black/45 overflow-hidden flex flex-col justify-between backdrop-blur-md shadow-lg cursor-pointer preserve-3d"
                        >
                          <div className="h-44 bg-slate-950 overflow-hidden relative">
                            <img src={classProg.image} alt={classProg.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                            <span className="absolute top-3 left-3 bg-cyan-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                              {classProg.category}
                            </span>
                          </div>
                          <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="text-sm font-bold text-white line-clamp-1">{classProg.name}</h4>
                              <p className="text-3xs text-zinc-400 mt-0.5">Discipline with {classProg.trainerName}</p>
                              <p className="text-xs text-zinc-350 line-clamp-2 mt-2 font-sans leading-relaxed">{classProg.description}</p>
                            </div>
                            <button
                              onClick={() => handleBookTrigger(classProg, classProg.schedule[0])}
                              className="w-full h-9 bg-cyan-600 text-white text-3xs font-bold uppercase rounded-lg hover:bg-cyan-500 cursor-pointer transition-all mt-4"
                            >
                              Book Trial Slot
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Section 4: Lead Coaches Vault highlights */}
                <section className="py-16 bg-transparent transition-colors font-sans">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between items-baseline mb-10 gap-4">
                      <div className="space-y-1.5">
                        <span className="text-3xs font-extrabold uppercase tracking-widest text-emerald-400">Professional Vault</span>
                        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Meet Our Coaches</h2>
                      </div>
                      <button
                        onClick={() => setActiveTab("trainers")}
                        className="text-xs font-bold text-cyan-400 hover:text-cyan-300 hover:underline cursor-pointer flex items-center gap-1"
                      >
                        View Instructors Biography &rarr;
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {TRAINERS.slice(0, 4).map((trainer) => (
                        <motion.div
                          whileHover={{ y: -8, scale: 1.025, rotateY: 5, z: 20 }}
                          transition={{ type: "spring", stiffness: 280, damping: 20 }}
                          key={trainer.id}
                          className="rounded-2xl border border-white/10 bg-black/45 overflow-hidden flex flex-col justify-between backdrop-blur-md shadow-lg cursor-pointer preserve-3d"
                        >
                          <div className="h-60 bg-slate-950 overflow-hidden relative">
                            <img src={trainer.photo} alt={trainer.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                            <span className="absolute bottom-3 left-3 bg-emerald-500 text-white text-[9px] font-bold px-2.5 py-0.5 rounded">
                              {trainer.experience}
                            </span>
                          </div>
                          <div className="p-4.5 space-y-2">
                            <h4 className="text-sm font-bold text-white">{trainer.name}</h4>
                            <p className="text-3xs font-bold uppercase text-cyan-400">{trainer.role}</p>
                            <p className="text-xs text-zinc-300 line-clamp-2 italic leading-relaxed">
                              &ldquo;{trainer.bio}&rdquo;
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Section 5: Latest Fitness Articles */}
                <section className="py-16 bg-transparent transition-colors">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between items-baseline mb-12 gap-4">
                      <div className="space-y-1.5">
                        <span className="text-3xs font-extrabold uppercase tracking-widest text-orange-400 font-mono">Dynamic Publications</span>
                        <h2 className="text-3xl font-bold text-white tracking-tight">Our Scientific Library</h2>
                      </div>
                      <button
                        onClick={() => setActiveTab("blog")}
                        className="text-xs font-bold text-orange-400 hover:text-orange-300 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        View All Blog Publications &rarr;
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {BLOG_POSTS.slice(0, 3).map((post) => (
                        <motion.div
                          whileHover={{ y: -8, scale: 1.025, rotateX: 3, rotateY: -3, z: 20 }}
                          transition={{ type: "spring", stiffness: 260, damping: 20 }}
                          key={post.id}
                          className="group rounded-2xl border border-white/10 bg-black/45 overflow-hidden flex flex-col justify-between backdrop-blur-md shadow-lg cursor-pointer preserve-3d"
                        >
                          <div className="h-48 overflow-hidden bg-slate-950 relative">
                            <img src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102" referrerPolicy="no-referrer" />
                            <span className="absolute top-4 left-4 bg-orange-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider font-mono">
                              {post.category}
                            </span>
                          </div>
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                            <div>
                              <div className="flex items-center gap-2 text-4xs font-bold text-zinc-400 uppercase tracking-widest font-mono">
                                <span>{post.date}</span>
                                <span>•</span>
                                <span>{post.readTime}</span>
                              </div>
                              <h4 className="text-sm font-bold text-white line-clamp-2 mt-2 group-hover:text-orange-400 transition-colors leading-snug tracking-tight">
                                {post.title}
                              </h4>
                              <p className="text-xs text-zinc-300 line-clamp-2 mt-2 leading-relaxed font-sans">{post.summary}</p>
                            </div>
                            <button
                              onClick={() => setActiveTab("blog")}
                              className="inline-flex items-center gap-1 text-3xs font-bold text-orange-405 hover:text-orange-300 hover:gap-1.5 transition-all text-left"
                            >
                              Read Article &rarr;
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Section 6: Real Customer Testimonials */}
                <section className="py-16 bg-transparent transition-colors">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-3xs font-extrabold uppercase tracking-widest text-cyan-300">
                        <Sparkles className="h-3 w-3 text-emerald-500" />
                        Verified Reviews
                      </span>
                      <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        Voices of Verified Transformations
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {TESTIMONIALS.map((t) => (
                        <motion.div
                          whileHover={{ y: -8, scale: 1.025, rotateY: -3, z: 20 }}
                          transition={{ type: "spring", stiffness: 280, damping: 20 }}
                          key={t.id}
                          className="p-6 rounded-2xl border border-white/10 bg-black/45 space-y-4 flex flex-col justify-between backdrop-blur-md shadow-lg cursor-pointer preserve-3d"
                        >
                          <div>
                            {/* Star feedback rating values */}
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {Array.from({ length: t.rating }).map((_, sIdx) => (
                                <Star key={sIdx} className="w-3.5 h-3.5 fill-current" />
                              ))}
                            </div>
                            <p className="text-xs mt-3.5 italic leading-relaxed text-zinc-300 font-sans">
                              &ldquo;{t.feedback}&rdquo;
                            </p>
                          </div>

                          {/* User card header details */}
                          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                            <img
                              src={t.avatar}
                              alt={t.name}
                              className="h-9 w-9 rounded-full object-cover shadow border border-white/20"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <span className="block text-xs font-bold text-white leading-tight">{t.name}</span>
                              <span className="block text-3xs text-zinc-400 leading-none">{t.role}</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Section 7: Quick Contact form & Maps */}
                <ContactForm initialSubject={initialContactSubject} clearInitialSubject={() => setInitialContactSubject("")} />
              </div>
            )}

            {activeTab === "about" && <AboutUs />}
            
            {activeTab === "plans" && (
              <MembershipPlans onPlanSelect={handleRegisterTrigger} />
            )}

            {activeTab === "classes" && (
              <Classes onClassBook={handleBookTrigger} />
            )}

            {activeTab === "shop" && (
              <Shop />
            )}

            {activeTab === "trainers" && (
              <Trainers onTrainerBook={handleInquireTrigger} />
            )}

            {activeTab === "gallery" && <Gallery />}

            {activeTab === "blog" && <Blog />}

            {activeTab === "contact" && (
              <ContactForm initialSubject={initialContactSubject} clearInitialSubject={() => setInitialContactSubject("")} />
            )}
          </motion.div>
        </AnimatePresence>

      </main>

      {/* CORE MODALS MANAGEMENT */}
      {bookingClass && (
        <BookingModal
          classProg={bookingClass}
          selectedSlot={bookingSlot}
          onClose={() => { setBookingClass(null); setBookingSlot(""); }}
          onSuccess={() => {
            showToast(`Spot successfully locked for: ${bookingClass.name} on ${bookingSlot}! Check your SMS for receipt code.`);
          }}
        />
      )}

      {registerPlan && (
        <RegisterModal
          plan={registerPlan}
          billingCycle={registerCycle}
          onClose={() => setRegisterPlan(null)}
          onSuccess={() => {
            showToast(`Omni Subscription activated for standard ${registerPlan.name}! Your member card is active.`);
          }}
        />
      )}

      {isSupabaseOpen && (
        <SupabasePanel onClose={() => setIsSupabaseOpen(false)} />
      )}

      {/* Floating Supabase Control Launcher */}
      <div className="fixed bottom-4 left-4 z-40">
        <button
          onClick={() => setIsSupabaseOpen(true)}
          className="flex h-11 items-center gap-2 rounded-full bg-zinc-950 border border-cyan-400 p-3.5 text-cyan-400 shadow-2xl cursor-pointer hover:bg-zinc-900 duration-200 hover:scale-105 group font-mono text-xs font-black uppercase tracking-wider select-none shadow-cyan-500/10"
        >
          <Database className="h-4 w-4 text-cyan-400 group-hover:rotate-12 duration-200" />
          <span>Supabase Console</span>
        </button>
      </div>

      {/* Footer containing FAQs collapsible components */}
      <Footer setActiveTab={setActiveTab} />

      {/* Floating SCIVERSE Fitness AI Chatbot */}
      <AiChatbot />
    </div>
  );
}
