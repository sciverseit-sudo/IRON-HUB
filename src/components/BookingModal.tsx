/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CheckCircle2, X, Calendar, User, Clock, AlertCircle } from "lucide-react";
import { ClassProgram, Booking } from "../types";
import { saveBookingToSupabase } from "../lib/supabase";

interface BookingModalProps {
  classProg: ClassProgram;
  selectedSlot: string;
  onClose: () => void;
  onSuccess: () => void;
}

export default function BookingModal({ classProg, selectedSlot, onClose, onSuccess }: BookingModalProps) {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<Booking | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const confirmationCode = "PF-" + Math.floor(100000 + Math.random() * 900000);

    // Synchronize to Supabase database
    saveBookingToSupabase({
      id: confirmationCode,
      class_name: classProg.name,
      trainer_name: classProg.trainerName,
      slot: selectedSlot,
      user_name: userName,
      user_email: userEmail,
      user_phone: userPhone,
      status: "Confirmed",
      date: new Date().toLocaleDateString()
    });

    // Simulate high class reservation confirmation
    setTimeout(() => {
      const newBooking: Booking = {
        id: confirmationCode,
        className: classProg.name,
        trainerName: classProg.trainerName,
        slot: selectedSlot,
        userName,
        userEmail,
        userPhone,
        status: "Confirmed",
        date: new Date().toLocaleDateString()
      };

      // Store in localStorage
      const existingBookingsRaw = localStorage.getItem("pulsefit-bookings");
      const existingBookings: Booking[] = existingBookingsRaw ? JSON.parse(existingBookingsRaw) : [];
      existingBookings.push(newBooking);
      localStorage.setItem("pulsefit-bookings", JSON.stringify(existingBookings));

      // Also simulate reducing spotsLeft
      const spotsBookedRaw = localStorage.getItem(`spots-booked-${classProg.id}`);
      const spotsBookedCount = spotsBookedRaw ? Number(spotsBookedRaw) : 0;
      localStorage.setItem(`spots-booked-${classProg.id}`, String(spotsBookedCount + 1));

      setIsSubmitting(false);
      setBookingSuccess(newBooking);
    }, 1000);
  };

  const handleFinish = () => {
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-100 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl overflow-hidden">
        
        {/* Head close toggle */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
          title="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {bookingSuccess ? (
          // Success Screen
          <div className="text-center py-6 space-y-4">
            <div className="h-14 w-14 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto animate-bounce dark:bg-emerald-900/30">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Class Spot Reserved!</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Your seat is locked in. Show the confirmation receipt at the front desk.</p>
            </div>

            {/* Dynamic Receipt panel */}
            <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-150 text-left text-xs space-y-2 dark:bg-slate-950 dark:border-slate-800 font-sans">
              <p className="flex justify-between border-b border-slate-100 dark:border-slate-850 pb-1.5 text-slate-500">
                <span>Confirmation ID:</span>
                <strong className="text-blue-600 dark:text-blue-400 font-mono text-xs">{bookingSuccess.id}</strong>
              </p>
              <p className="flex justify-between">
                <span>Class Program:</span>
                <strong className="text-slate-800 dark:text-white">{bookingSuccess.className}</strong>
              </p>
              <p className="flex justify-between">
                <span>Schedule:</span>
                <strong className="text-slate-800 dark:text-white">{bookingSuccess.slot}</strong>
              </p>
              <p className="flex justify-between">
                <span>Certified Coach:</span>
                <strong className="text-slate-800 dark:text-white">{bookingSuccess.trainerName}</strong>
              </p>
              <p className="flex justify-between border-t border-slate-100 dark:border-slate-850 pt-1.5 text-slate-500">
                <span>Attendee Name:</span>
                <strong className="text-slate-800 dark:text-white">{bookingSuccess.userName}</strong>
              </p>
            </div>

            <button
              onClick={handleFinish}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl cursor-pointer transition-all"
            >
              Back to Classes
            </button>
          </div>
        ) : (
          // Input Fields Form
          <div className="space-y-4">
            <div className="space-y-1 pb-3 border-b border-slate-150 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Confirm Class Booking</h3>
              <p className="text-xs text-slate-550 dark:text-slate-400">Instantly reserve 1 pass. No payments are charged for trial classes.</p>
            </div>

            {/* Program overview ribbon */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-150 dark:bg-slate-950 dark:border-slate-800 space-y-2 text-xs font-medium">
              <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                <Calendar className="h-4 w-4 text-blue-500" />
                <span>Class: <strong>{classProg.name}</strong></span>
              </div>
              <div className="flex justify-between text-2xs text-slate-500 dark:text-slate-450 pl-6">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Slot: {selectedSlot}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  Coach: {classProg.trainerName}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 pt-2">
              <div>
                <label className="block text-3xs font-extrabold uppercase tracking-wide text-slate-400 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full h-10 px-3.5 text-xs text-slate-800 bg-transparent border border-slate-205 dark:border-slate-800 dark:text-white rounded-xl focus:outline-none focus:border-blue-500"
                  placeholder="e.g. David Williams"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-3xs font-extrabold uppercase tracking-wide text-slate-400 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full h-10 px-3.5 text-xs text-slate-800 bg-transparent border border-slate-205 dark:border-slate-800 dark:text-white rounded-xl focus:outline-none focus:border-blue-500"
                  placeholder="e.g. david@example.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-3xs font-extrabold uppercase tracking-wide text-slate-400 mb-1">Phone Number (Required for confirmation SMS)</label>
                <input
                  type="tel"
                  required
                  className="w-full h-10 px-3.5 text-xs text-slate-800 bg-transparent border border-slate-205 dark:border-slate-800 dark:text-white rounded-xl focus:outline-none focus:border-blue-500"
                  placeholder="e.g. (555) 019-9023"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                />
              </div>

              <div className="p-3 bg-blue-50/50 rounded-lg text-[10px] text-blue-700 space-x-1 border border-blue-100 flex items-start gap-1 dark:bg-slate-950 dark:border-blue-900 dark:text-blue-400 leading-normal">
                <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                <span>
                   We suggest arriving at the gym floor lobby at least 10 minutes prior to class with custom comfortable athletic shoes.
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 disabled:opacity-50 mt-4"
              >
                {isSubmitting ? "Locking in slot..." : "Confirm Reservation"}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
