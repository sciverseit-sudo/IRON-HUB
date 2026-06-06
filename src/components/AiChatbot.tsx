/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  MessageSquare, Send, X, Plus, Trash2, History, Calculator, 
  Activity, Heart, Sparkles, CheckCircle, RefreshCw, User, HelpCircle, Flame, Apple 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Booking, MembershipRegistration } from "../types";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
}

interface HealthProfile {
  age: number;
  gender: "male" | "female";
  heightCm: number;
  weightKg: number;
  bmi: number;
  bmiCategory: string;
  bmr: number;
  activityLevel: string;
  tdee: number;
  updatedAt: string;
}

export default function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showHistoryPane, setShowHistoryPane] = useState(false);
  const [showBmiPane, setShowBmiPane] = useState(false);

  // BMI/BMR state
  const [bmiAge, setBmiAge] = useState<number | "">(25);
  const [bmiGender, setBmiGender] = useState<"male" | "female">("male");
  const [bmiHeight, setBmiHeight] = useState<number | "">(175);
  const [bmiWeight, setBmiWeight] = useState<number | "">(70);
  const [bmiActivity, setBmiActivity] = useState<string>("moderate");
  const [localHealthProfile, setLocalHealthProfile] = useState<HealthProfile | null>(null);

  // Sync state stats from localStorage
  const [userContextStats, setUserContextStats] = useState({
    activeBookingsCount: 0,
    hasActivePlan: false,
    activePlanName: "None"
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Initial Loading & Sync of Sessions and BMI Profiles
  useEffect(() => {
    // Load chat sessions
    const savedSessionsRaw = localStorage.getItem("sciverse-ai-sessions");
    let loadedSessions: ChatSession[] = [];
    if (savedSessionsRaw) {
      try {
        loadedSessions = JSON.parse(savedSessionsRaw);
      } catch (err) {
        console.error("Failed loading chat sessions", err);
      }
    }

    // Default first session if none exists
    if (loadedSessions.length === 0) {
      const defaultSession: ChatSession = {
        id: "session-default",
        title: "Initial Health Consultation",
        createdAt: new Date().toLocaleString(),
        messages: [
          {
            id: "msg-welcome",
            role: "assistant",
            content: "Hello! I am SCIVERSE Fitness AI, your personal IRON HUB performance & body recomposition coach. Tap the Calculator option below to compute your BMI & BMR, or ask me any question about workouts, dynamic nutrition, and gym plans!",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      };
      loadedSessions = [defaultSession];
    }
    setSessions(loadedSessions);
    setActiveSessionId(loadedSessions[0]?.id || "session-default");

    // Load BMI/BMR profile
    const savedProfileRaw = localStorage.getItem("pulsefit-health-profile");
    if (savedProfileRaw) {
      try {
        const hp = JSON.parse(savedProfileRaw);
        setLocalHealthProfile(hp);
        // Pre-fill fields for ease of review
        setBmiAge(hp.age);
        setBmiGender(hp.gender);
        setBmiHeight(hp.heightCm);
        setBmiWeight(hp.weightKg);
        setBmiActivity(hp.activityLevel);
      } catch (e) {
        console.error("Failed parsing health profile", e);
      }
    }

    // Sync static app info
    syncLiveContextStats();

  }, []);

  // Sync state whenever the window changes storage or is clicked/focused
  const syncLiveContextStats = () => {
    const bRaw = localStorage.getItem("pulsefit-bookings");
    const bookings: Booking[] = bRaw ? JSON.parse(bRaw) : [];
    const activeBookings = bookings.filter(b => b.status === "Confirmed");

    const rRaw = localStorage.getItem("pulsefit-registrations");
    const registrations: MembershipRegistration[] = rRaw ? JSON.parse(rRaw) : [];
    const hasPlan = registrations.some(r => r.statusString === "Active");
    const planName = localStorage.getItem("pulsefit-active-plan-name") || "None";

    setUserContextStats({
      activeBookingsCount: activeBookings.length,
      hasActivePlan: hasPlan,
      activePlanName: planName
    });
  };

  // 2. Clear / delete personal health profile
  const handleDeleteHealthProfile = () => {
    localStorage.removeItem("pulsefit-health-profile");
    setLocalHealthProfile(null);
    syncLiveContextStats();

    // Notify AI
    const systemNotice: ChatMessage = {
      id: `sys-delete-profile-${Date.now()}`,
      role: "user",
      content: "[System: User cleared their computed BMR and BMI physical metrics profile. Please acknowledge that you no longer have their body details and guide them to recalculate next time.]",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    appendMessageToActiveSession(systemNotice);
    triggerAiResponse([...getCurrentSessionMessages(), systemNotice]);
  };

  // Scroll to bottom helper
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sessions, activeSessionId, isLoading, showBmiPane]);

  const syncSessionsToStorage = (updatedSessions: ChatSession[]) => {
    setSessions(updatedSessions);
    localStorage.setItem("sciverse-ai-sessions", JSON.stringify(updatedSessions));
  };

  const getCurrentSessionMessages = (): ChatMessage[] => {
    const session = sessions.find(s => s.id === activeSessionId);
    return session ? session.messages : [];
  };

  // Start new empty chat thread
  const handleCreateNewSession = () => {
    const newSessionId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newSessionId,
      title: "New Health Chat Session",
      createdAt: new Date().toLocaleString(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          role: "assistant",
          content: "Starting a fresh consultation! Tell me about your fitness progress today. Have you computed your BMI/BMR status yet?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };

    const updated = [newSession, ...sessions];
    syncSessionsToStorage(updated);
    setActiveSessionId(newSessionId);
    setShowHistoryPane(false);
  };

  // Delete single chat session from history list
  const handleDeleteSession = (sessId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    const filtered = sessions.filter(s => s.id !== sessId);
    
    let nextActiveId = activeSessionId;
    if (activeSessionId === sessId) {
      nextActiveId = filtered[0]?.id || "";
    }

    if (filtered.length === 0) {
      // Re-initialize default
      const defaultSession: ChatSession = {
        id: "session-default",
        title: "Initial Health Consultation",
        createdAt: new Date().toLocaleString(),
        messages: [
          {
            id: `msg-${Date.now()}`,
            role: "assistant",
            content: "Hello! I am SCIVERSE Fitness AI, your personal IRON HUB performance & body recomposition coach. Tap the Calculator option below to compute your BMI & BMR, or ask me any question about workouts, dynamic nutrition, and gym plans!",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      };
      filtered.push(defaultSession);
      nextActiveId = defaultSession.id;
    }

    syncSessionsToStorage(filtered);
    setActiveSessionId(nextActiveId);
  };

  // Delete a single message from the current session history
  const handleDeleteSingleMessage = (msgId: string) => {
    const updated = sessions.map(sess => {
      if (sess.id === activeSessionId) {
        return {
          ...sess,
          messages: sess.messages.filter(m => m.id !== msgId)
        };
      }
      return sess;
    });
    syncSessionsToStorage(updated);
  };

  const appendMessageToActiveSession = (newMsg: ChatMessage) => {
    const updated = sessions.map(sess => {
      if (sess.id === activeSessionId) {
        const isDefaultTitle = sess.title === "New Health Chat Session" || sess.title === "Initial Health Consultation";
        const newTitle = (isDefaultTitle && newMsg.role === "user" && !newMsg.content.startsWith("[System:"))
          ? (newMsg.content.length > 28 ? newMsg.content.slice(0, 26) + "..." : newMsg.content)
          : sess.title;

        return {
          ...sess,
          title: newTitle,
          messages: [...sess.messages, newMsg]
        };
      }
      return sess;
    });
    syncSessionsToStorage(updated);
  };

  // Main chat message post
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMsgText = inputMessage;
    setInputMessage("");

    const userMessage: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      role: "user",
      content: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    appendMessageToActiveSession(userMessage);

    // Collect newest messages including this one
    const updatedHistory = [...getCurrentSessionMessages(), userMessage];
    triggerAiResponse(updatedHistory);
  };

  // AI Response Execution
  const triggerAiResponse = async (history: ChatMessage[]) => {
    setIsLoading(true);
    syncLiveContextStats();

    // Pull current physical states for full AI database awareness
    const bookingsRaw = localStorage.getItem("pulsefit-bookings");
    const bookings: Booking[] = bookingsRaw ? JSON.parse(bookingsRaw) : [];
    const confirmedBookings = bookings.filter(b => b.status === "Confirmed");

    const registrationsRaw = localStorage.getItem("pulsefit-registrations");
    const registrations: MembershipRegistration[] = registrationsRaw ? JSON.parse(registrationsRaw) : [];

    const activePlan = localStorage.getItem("pulsefit-active-plan-name") || "None";
    const healthProfile = localHealthProfile;

    const userContextPayload = {
      bookings: confirmedBookings,
      registrations,
      activePlan,
      healthProfile
    };

    try {
      // Map frontend messages safely with context payload to server
      const filteredHistoryForModel = history
        .filter(m => m.id !== "msg-welcome") // skip welcome template to keep tokens clean
        .map(m => ({
          role: m.role,
          content: m.content
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: filteredHistoryForModel,
          userContext: userContextPayload
        })
      });

      if (!res.ok) {
        throw new Error("Server return response status " + res.status);
      }

      const data = await res.json();
      
      const assistantMessage: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        role: "assistant",
        content: data.reply || "I am connected. How is your muscle recovery progressing?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      appendMessageToActiveSession(assistantMessage);
    } catch (err: any) {
      console.error("Chat error", err);
      const errorMessage: ChatMessage = {
        id: `msg-error-${Date.now()}`,
        role: "assistant",
        content: "I apologies. I experienced a connection delay with our server. Please ensure your IRON HUB server is online and try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      appendMessageToActiveSession(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. BMI & BMR Quick Calculation Mechanics
  const handleCalculateBmiBmr = (e: React.FormEvent) => {
    e.preventDefault();
    const ageNum = Number(bmiAge);
    const heightNum = Number(bmiHeight);
    const weightNum = Number(bmiWeight);

    if (!ageNum || !heightNum || !weightNum) return;

    // BMI Formula (Metric)
    const bmiVal = Number((weightNum / ((heightNum / 100) ** 2)).toFixed(1));

    // Determine category
    let category = "Normal Weight";
    if (bmiVal < 18.5) category = "Underweight";
    else if (bmiVal >= 25 && bmiVal < 29.9) category = "Overweight";
    else if (bmiVal >= 30) category = "Obese";

    // BMR Formula (Mifflin-St Jeor)
    let bmrVal = 0;
    if (bmiGender === "male") {
      bmrVal = Math.round(10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5);
    } else {
      bmrVal = Math.round(10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161);
    }

    // TDEE Multipliers
    let multiplier = 1.2;
    if (bmiActivity === "light") multiplier = 1.375;
    else if (bmiActivity === "moderate") multiplier = 1.55;
    else if (bmiActivity === "active") multiplier = 1.725;
    else if (bmiActivity === "extra") multiplier = 1.9;

    const tdeeVal = Math.round(bmrVal * multiplier);

    const newProfile: HealthProfile = {
      age: ageNum,
      gender: bmiGender,
      heightCm: heightNum,
      weightKg: weightNum,
      bmi: bmiVal,
      bmiCategory: category,
      bmr: bmrVal,
      activityLevel: bmiActivity,
      tdee: tdeeVal,
      updatedAt: new Date().toLocaleDateString()
    };

    localStorage.setItem("pulsefit-health-profile", JSON.stringify(newProfile));
    setLocalHealthProfile(newProfile);
    setShowBmiPane(false);
    syncLiveContextStats();

    // Create automated request payload detailing calculations to instantly notify the AI
    const mathSummary = `[SYSTEM SYNC: User computed their vital body metrics of BMI and BMR:
- Age: ${ageNum} years old, Gender: ${bmiGender}
- Height: ${heightNum} cm, Weight: ${weightNum} kg
- Body Mass Index (BMI): ${bmiVal} (Category: ${category})
- Basal Metabolic Rate (BMR): ${bmrVal} kcal/day (Base metabolic cells cost)
- Activity Multiplier Factor: ${bmiActivity}
- TDEE (Estimated maintenance energy needed): ${tdeeVal} kcal/day.
Based on this scientific metric update, please construct a highly tailored human-like advice regarding calorie spacing, protein, and custom IRON HUB classes to advance their physical shape. Keep it beautifully short like a friend.]`;

    const triggerMessage: ChatMessage = {
      id: `bmi-sync-${Date.now()}`,
      role: "user",
      content: mathSummary,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    appendMessageToActiveSession(triggerMessage);
    triggerAiResponse([...getCurrentSessionMessages(), triggerMessage]);
  };

  const handleOpenChat = () => {
    setIsOpen(true);
    syncLiveContextStats();
  };

  return (
    <>
      {/* Floating Trigger Badge Element at Bottom-Left side (bam pashe) - Compact Circle on Mobile, Full Pill on Laptop */}
      <div className="fixed bottom-6 left-6 z-90">
        <button
          onClick={handleOpenChat}
          className="relative flex h-12 w-12 md:h-auto md:w-auto items-center justify-center gap-3 p-0 md:px-4 md:py-3.5 rounded-full md:rounded-2xl bg-zinc-950 border-2 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.45)] hover:shadow-[0_0_30px_rgba(59,130,246,0.65)] text-white hover:scale-105 active:scale-95 duration-200 cursor-pointer group select-none"
          id="btn-trigger-ai-chat"
          title="Chat With Your Coach"
        >
          {/* Small glowing accent circle */}
          <span className="absolute -top-1 -left-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 font-mono text-[8px] font-black text-white shadow-[0_0_8px_rgba(59,130,246,0.8)]">
            AI
          </span>
          
          <div className="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full md:rounded-xl bg-blue-600/20 text-blue-400 group-hover:bg-blue-600/30 transition-all shrink-0">
            <MessageSquare className="h-4.5 w-4.5 md:h-5 md:w-5" />
          </div>
          
          <div className="hidden md:block text-left pr-1">
            <span className="block text-2xs md:text-xs font-black uppercase tracking-wider text-zinc-100 group-hover:text-white whitespace-nowrap">
              Chat With Your Coach
            </span>
          </div>
 
          {/* Glowing pulse rings */}
          <span className="absolute inset-0 rounded-full md:rounded-2xl border-2 border-blue-400/45 animate-pulse -z-10" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          /* FULL IMMERSIVE NEW PAGE CHAT ENVIRONMENT */
          <div className="fixed inset-0 w-screen h-screen z-100 flex flex-col bg-zinc-950 text-white font-sans overflow-hidden">
            
            {/* Header Controls Panel across full screen size */}
            <header className="flex h-18 items-center justify-between px-6 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border-b border-zinc-800 text-white select-none">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600/10 border border-orange-500/30 text-orange-500">
                  <Flame className="h-6 w-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm md:text-base uppercase tracking-wider text-white">
                    SCIVERSE FITNESS AI COCHING LAB
                  </h3>
                  <span className="block text-[9px] font-bold text-lime-400 uppercase tracking-widest font-mono">
                    INTELLIGENT PERFORMANCE ENGINE
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* BMI calculator launcher */}
                <button
                  onClick={() => {
                    setShowBmiPane(!showBmiPane);
                    setShowHistoryPane(false);
                  }}
                  className={`h-10 px-4 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    showBmiPane 
                      ? "bg-blue-600 text-white border-blue-600" 
                      : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:text-white hover:bg-zinc-800"
                  }`}
                  title="BMI & BMR Calculator"
                  id="btn-chat-bmi-toggle"
                >
                  <Calculator className="h-4 w-4 text-orange-500" />
                  <span>Calculator & Health Stats</span>
                </button>

                {/* History Drawer toggle */}
                <button
                  onClick={() => {
                    setShowHistoryPane(!showHistoryPane);
                    setShowBmiPane(false);
                  }}
                  className={`h-10 px-4 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    showHistoryPane 
                      ? "bg-lime-500 text-black border-lime-500" 
                      : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:text-white hover:bg-zinc-800"
                  }`}
                  title="Chat Histories"
                  id="btn-chat-history-toggle"
                >
                  <History className="h-4 w-4 text-lime-400" />
                  <span>Histories</span>
                </button>

                {/* Close full page - Return back to application */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="h-10 px-4 rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white flex items-center gap-2 cursor-pointer transition-colors"
                  title="Return to IRON HUB Website"
                  id="btn-chat-close"
                >
                  <X className="h-4 w-4" />
                  <span>Exit Coach Chat</span>
                </button>
              </div>
            </header>

            {/* Sync Summary Alert Bar (Auto syncing data metrics) */}
            <div className="h-10 bg-zinc-900 px-6 border-b border-zinc-850 flex items-center justify-between text-2xs font-mono text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-lime-500 animate-ping" />
                Live Core Synchronized: <strong className="text-zinc-100">{userContextStats.activePlanName}</strong>
              </span>
              <span className="hidden md:flex items-center gap-2 text-[10px] text-zinc-550">
                <span>SCIVERSE AI can learn from your live computed health parameters</span>
              </span>
              <span className="flex items-center gap-2">
                Bookings Database: <strong className="text-zinc-100">{userContextStats.activeBookingsCount} Active</strong>
              </span>
            </div>

            {/* MAIN PORT COMPONENT TRANSITIONS */}
            <div className="relative flex-1 overflow-hidden flex bg-zinc-950">

              
              {/* MAIN CHAT MESSAGE VIEW WINDOW */}
              <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-zinc-950">
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                  {getCurrentSessionMessages().map((message) => {
                    const isAi = message.role === "assistant";
                    const isSystemSync = message.content.startsWith("[SYSTEM SYNC:");
                    const isSystemNotice = message.content.startsWith("[System:");

                    if (isSystemSync || isSystemNotice) {
                      // Compact layout for hidden or minimal system-sync cards so they look clean in chat
                      return (
                        <div key={message.id} className="flex justify-center my-3.5">
                          <div className="p-3 rounded-xl bg-orange-100/30 border border-orange-500/10 border-l-4 border-l-orange-500 max-w-[90%] text-[11px] text-zinc-650 dark:bg-orange-950/20 dark:text-zinc-300 space-y-1">
                            <div className="flex items-center gap-1.5 font-bold font-mono text-xs text-orange-600 dark:text-orange-400">
                              <Activity className="h-3.5 w-3.5 animate-pulse" />
                              <span>{isSystemSync ? "Synced Health Stats" : "Cleared Profile State"}</span>
                            </div>
                            <p className="leading-relaxed">
                              {isSystemSync 
                                ? "Transmitted newest BMI and BMR physical metrics database back to SCIVERSE Fitness AI context." 
                                : "Removed active metrics database cache."}
                            </p>
                            <div className="flex items-center justify-between text-[9px] text-zinc-450 mt-1 font-mono">
                              <span>Action verified</span>
                              <button
                                onClick={() => handleDeleteSingleMessage(message.id)}
                                className="text-zinc-400 hover:text-red-500 transition-colors"
                                title="Delete log entry"
                              >
                                Delete Log
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={message.id}
                        className={`flex gap-2.5 ${isAi ? "justify-start" : "justify-end"}`}
                      >
                        {isAi && (
                          <div className="h-8.5 w-8.5 rounded-lg bg-orange-950 border border-orange-500/20 text-orange-550 flex items-center justify-center text-[10px] font-black shrink-0">
                            SV
                          </div>
                        )}
                        <div className="space-y-1 max-w-[80%]">
                          <div
                            className={`p-3.5 rounded-2xl text-[13px] leading-relaxed font-sans shadow-sm group relative ${
                              isAi
                                ? "bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 rounded-tl-none border border-zinc-150 dark:border-zinc-800"
                                : "bg-gradient-to-br from-orange-600 to-red-650 text-white rounded-tr-none"
                            }`}
                          >
                            <p className="whitespace-pre-line font-sans">{message.content}</p>

                            {/* Self-delete single message icon floating on item hover */}
                            <button
                              onClick={() => handleDeleteSingleMessage(message.id)}
                              className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-200 dark:bg-zinc-800 text-zinc-550 h-5 w-5 rounded flex items-center justify-center hover:text-red-500 cursor-pointer"
                              title="Delete this message"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                          
                          <div className={`text-[9px] font-mono text-zinc-400 font-medium tracking-tight px-1 flex ${isAi ? "justify-start" : "justify-end"}`}>
                            <span>{message.timestamp}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {isLoading && (
                    <div className="flex gap-2.5 justify-start">
                      <div className="h-8.5 w-8.5 rounded-lg bg-orange-950 border border-orange-500/20 text-orange-550 flex items-center justify-center text-[10px] font-black shrink-0 animate-pulse">
                        SV
                      </div>
                      <div className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 rounded-tl-none border border-zinc-150 dark:border-zinc-800 max-w-[80%]">
                        <div className="flex items-center gap-1.5 text-xs text-zinc-550 dark:text-zinc-400 font-medium">
                          <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                          </span>
                          <span>SCIVERSE AI Coach is formulating response...</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* BOTTOM MESSAGE UTILITY ROW & INPUT FORM */}
                <footer className="p-3 border-t border-zinc-200/75 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/80 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-zinc-550 font-mono">
                    <span className="px-2 py-0.5 rounded bg-zinc-250 dark:bg-zinc-800">Quick Prompts:</span>
                    <button 
                      onClick={() => setInputMessage("What membership plan supports personal training sessions?")}
                      className="px-2 py-1 rounded bg-white hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 hover:-translate-y-0.5 border border-zinc-150 dark:border-zinc-800 transition-all cursor-pointer truncate max-w-44"
                    >
                      Plan advice
                    </button>
                    <button 
                      onClick={() => setInputMessage("Which group exercises speed up dynamic calorie burning?")}
                      className="px-2 py-1 rounded bg-white hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 hover:-translate-y-0.5 border border-zinc-150 dark:border-zinc-800 transition-all cursor-pointer truncate max-w-44"
                    >
                      Fat loss exercises
                    </button>
                  </div>

                  <form 
                    onSubmit={handleSendMessage}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder="Discuss health science, trainers, or nutrition..."
                      className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-250 dark:border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-800 dark:text-white focus:outline-none focus:border-orange-500 font-sans"
                      id="input-chat-query"
                      disabled={isLoading}
                    />
                    <button
                      type="submit"
                      disabled={!inputMessage.trim() || isLoading}
                      className="h-10 w-10 shrink-0 bg-gradient-to-r from-orange-600 to-red-650 text-white rounded-xl flex items-center justify-center hover:scale-103 active:scale-97 cursor-pointer transition-all disabled:opacity-50 disabled:scale-100"
                      id="btn-chat-send"
                      title="Send message"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </footer>
              </div>

              {/* SLIDERS DRIFT OVERLAY 1: DISCOVER PAST CHATS HISTORY */}
              <AnimatePresence>
                {showHistoryPane && (
                  <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "tween", duration: 0.28 }}
                    className="absolute inset-y-0 right-0 w-80 bg-zinc-900 text-white p-4 flex flex-col justify-between border-l border-zinc-800 z-10"
                  >
                    <div className="space-y-4 flex-1 overflow-y-auto">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                        <div className="flex items-center gap-1.5 font-display font-black text-xs uppercase tracking-wider text-orange-500">
                          <History className="h-3.5 w-3.5" />
                          <span>Chat History List</span>
                        </div>
                        <button
                          onClick={() => setShowHistoryPane(false)}
                          className="h-6 w-6 rounded hover:bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        onClick={handleCreateNewSession}
                        className="w-full h-10 border border-dashed border-zinc-700 hover:border-lime-400 hover:text-lime-400 rounded-xl text-2xs uppercase font-bold tracking-widest flex items-center justify-center gap-1.5 cursor-pointer hover:bg-zinc-950/20 transition-all duration-200"
                        id="btn-history-new-chat"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Start New Chat</span>
                      </button>

                      {/* Chat sessions directory */}
                      <div className="space-y-2 mt-4">
                        {sessions.map((sess) => {
                          const isActive = sess.id === activeSessionId;
                          return (
                            <div
                              key={sess.id}
                              onClick={() => {
                                setActiveSessionId(sess.id);
                                setShowHistoryPane(false);
                              }}
                              className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-200 relative group flex items-start justify-between gap-2 ${
                                isActive 
                                  ? "bg-gradient-to-r from-orange-900/40 to-red-950/20 border-orange-505/40 text-white" 
                                  : "border-zinc-800 bg-zinc-950/40 hover:bg-zinc-850 text-zinc-350"
                              }`}
                            >
                              <div className="space-y-1 min-w-0 pr-5 flex-1">
                                <p className="text-xs font-bold line-clamp-1 group-hover:text-white">{sess.title}</p>
                                <p className="text-[10px] font-mono text-zinc-550 flex items-center gap-1">
                                  <span>{sess.createdAt}</span>
                                  <span>•</span>
                                  <span>{sess.messages.length} replies</span>
                                </p>
                              </div>

                              {/* Single Session delete trash btn */}
                              <button
                                onClick={(e) => handleDeleteSession(sess.id, e)}
                                className="opacity-40 group-hover:opacity-100 hover:text-red-500 p-1 rounded hover:bg-zinc-800 transition-colors cursor-pointer"
                                title="Delete single session"
                                id={`btn-delete-session-${sess.id}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-800">
                      <p className="text-[9px] font-mono text-zinc-550 leading-normal text-center">
                        Consultations saved local. Clear cache deletes metrics database securely.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SLIDERS DRIFT OVERLAY 2: METRIC ESTIMATOR DIAGRAMS */}
              <AnimatePresence>
                {showBmiPane && (
                  <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "tween", duration: 0.28 }}
                    className="absolute inset-y-0 right-0 w-80 bg-zinc-900 text-white p-4 flex flex-col justify-between border-l border-zinc-800 z-10"
                  >
                    <div className="space-y-4 flex-1 overflow-y-auto">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                        <div className="flex items-center gap-1.5 font-display font-black text-xs uppercase tracking-wider text-orange-500">
                          <Calculator className="h-3.5 w-3.5 animate-pulse" />
                          <span>BMI & BMR scientific calculator</span>
                        </div>
                        <button
                          onClick={() => setShowBmiPane(false)}
                          className="h-6 w-6 rounded hover:bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Display current active profile stats if any exists */}
                      {localHealthProfile ? (
                        <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-3">
                          <p className="text-[9px] font-mono font-black text-lime-400 uppercase tracking-widest flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" />
                            Active Physical Database Record
                          </p>

                          <div className="grid grid-cols-2 gap-3.5 text-xs">
                            <div className="p-2 rounded bg-zinc-900">
                              <span className="block text-[8px] text-zinc-550 font-mono uppercase">Your BMI</span>
                              <strong className="text-sm font-semibold text-white">{localHealthProfile.bmi}</strong>
                              <span className="block text-[8px] text-orange-400 capitalize mt-0.5">{localHealthProfile.bmiCategory}</span>
                            </div>

                            <div className="p-2 rounded bg-zinc-900">
                              <span className="block text-[8px] text-zinc-550 font-mono uppercase">Your BMR</span>
                              <strong className="text-sm font-semibold text-white">{localHealthProfile.bmr}</strong>
                              <span className="block text-[8px] text-lime-405 mt-0.5">kcal/day (base)</span>
                            </div>
                          </div>

                          <div className="p-2.5 rounded bg-zinc-900/60 font-sans text-xs space-y-1">
                            <p className="flex justify-between text-zinc-400 text-[10px]">
                              <span>Body dimensions:</span>
                              <strong className="text-white">{localHealthProfile.heightCm}cm / {localHealthProfile.weightKg}kg</strong>
                            </p>
                            <p className="flex justify-between text-zinc-400 text-[10px]">
                              <span>Calorie Goal (TDEE):</span>
                              <strong className="text-lime-405">{localHealthProfile.tdee} kcal/day</strong>
                            </p>
                          </div>

                          <button
                            onClick={handleDeleteHealthProfile}
                            className="w-full text-center hover:text-red-400 text-[9px] font-mono font-bold uppercase transition-colors pt-1 block cursor-pointer flex items-center justify-center gap-1"
                            id="btn-delete-health-profile"
                          >
                            <Trash2 className="h-3 w-3" />
                            Delete Health Profile & Sync
                          </button>
                        </div>
                      ) : (
                        <div className="p-3.5 rounded-xl bg-orange-950/20 border border-orange-500/10 text-[10px] text-orange-200 text-center leading-relaxed">
                          "All of computed stats are synced automatically. Calculating body metrics enables the AI coach to customize nutrition recommendations."
                        </div>
                      )}

                      {/* Metric calculation parameters inputs */}
                      <form 
                        onSubmit={handleCalculateBmiBmr}
                        className="space-y-3 font-sans"
                      >
                        <h4 className="text-2xs font-bold uppercase tracking-wider text-lime-400 font-mono">Calculate / Update Profile</h4>

                        {/* Gender selection */}
                        <div className="space-y-1">
                          <label className="block text-[10px] text-zinc-450 uppercase font-mono">Biological Gender</label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setBmiGender("male")}
                              className={`py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                                bmiGender === "male" 
                                  ? "bg-orange-505/20 text-orange-500 border-orange-500/40" 
                                  : "bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:text-white"
                              }`}
                            >
                              Male
                            </button>
                            <button
                              type="button"
                              onClick={() => setBmiGender("female")}
                              className={`py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                                bmiGender === "female" 
                                  ? "bg-orange-505/20 text-orange-500 border-orange-500/40" 
                                  : "bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:text-white"
                              }`}
                            >
                              Female
                            </button>
                          </div>
                        </div>

                        {/* Age and dimensions */}
                        <div className="grid grid-cols-3 gap-2">
                          <div className="space-y-1">
                            <label className="block text-[10px] text-zinc-455 uppercase font-mono">Age (yrs)</label>
                            <input
                              type="number"
                              required
                              min="1"
                              max="120"
                              value={bmiAge}
                              onChange={(e) => setBmiAge(e.target.value === "" ? "" : Number(e.target.value))}
                              className="w-full h-8 px-2 bg-zinc-950/60 border border-zinc-800 text-xs rounded focus:outline-none focus:border-orange-500"
                            />
                          </div>
                          
                          <div className="space-y-1">
                            <label className="block text-[10px] text-zinc-455 uppercase font-mono">Height (cm)</label>
                            <input
                              type="number"
                              required
                              min="50"
                              max="260"
                              value={bmiHeight}
                              onChange={(e) => setBmiHeight(e.target.value === "" ? "" : Number(e.target.value))}
                              className="w-full h-8 px-2 bg-zinc-950/60 border border-zinc-800 text-xs rounded focus:outline-none focus:border-orange-500"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] text-zinc-455 uppercase font-mono">Weight (kg)</label>
                            <input
                              type="number"
                              required
                              min="2"
                              max="500"
                              value={bmiWeight}
                              onChange={(e) => setBmiWeight(e.target.value === "" ? "" : Number(e.target.value))}
                              className="w-full h-8 px-2 bg-zinc-950/60 border border-zinc-800 text-xs rounded focus:outline-none focus:border-orange-500"
                            />
                          </div>
                        </div>

                        {/* Activity multiplier selection */}
                        <div className="space-y-1">
                          <label className="block text-[10px] text-zinc-455 uppercase font-mono">Weekly Activity Factor</label>
                          <select
                            value={bmiActivity}
                            onChange={(e) => setBmiActivity(e.target.value)}
                            className="w-full h-9 px-2 bg-zinc-950/60 border border-zinc-800 text-xs rounded focus:outline-none focus:border-orange-500 text-zinc-300"
                          >
                            <option value="sedentary">Sedentary (No exercise)</option>
                            <option value="light">Lightly Active (1-3 days/wk)</option>
                            <option value="moderate">Moderately Active (3-5 days/wk)</option>
                            <option value="active">Very Active (6-7 days/wk)</option>
                            <option value="extra">Atmospheric Active (Heavy physical job)</option>
                          </select>
                        </div>

                        <button
                          type="submit"
                          className="w-full h-9 bg-gradient-to-r from-orange-600 to-red-655 text-white shadow font-bold text-xs uppercase tracking-wider rounded-lg hover:scale-103 duration-200 cursor-pointer"
                          id="btn-submit-bmi-calculate"
                        >
                          Calculate & Sync to AI
                        </button>
                      </form>
                    </div>

                    <p className="text-[8px] font-mono text-zinc-550 leading-relaxed text-center border-t border-zinc-800 pt-3">
                      Est. via Mifflin-St Jeor and standard BMI ratios.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
