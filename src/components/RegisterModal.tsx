/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CheckCircle2, X, CreditCard, Shield, Sparkles, Receipt, Info, DollarSign } from "lucide-react";
import { PricingPlan, MembershipRegistration } from "../types";
import { saveRegistrationToSupabase } from "../lib/supabase";

interface RegisterModalProps {
  plan: PricingPlan;
  billingCycle: "1 Month" | "3 Months" | "6 Months" | "1 Year";
  onClose: () => void;
  onSuccess: () => void;
}

export default function RegisterModal({ plan, billingCycle, onClose, onSuccess }: RegisterModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [regResult, setRegResult] = useState<MembershipRegistration | null>(null);

  // Accurate Rate computations
  const getPricingBreakdown = (currentPlan: PricingPlan, chosenCycle: typeof billingCycle) => {
    switch (chosenCycle) {
      case "1 Month":
        return {
          monthlyRate: currentPlan.priceMonthly,
          totalDurationMonths: 1,
          totalPayableFee: currentPlan.priceMonthly,
          cycleLabel: "1 Month"
        };
      case "3 Months":
        const qRate = Math.round(currentPlan.priceMonthly * 0.95);
        return {
          monthlyRate: qRate,
          totalDurationMonths: 3,
          totalPayableFee: qRate * 3,
          cycleLabel: "3 Months (Quarterly)"
        };
      case "6 Months":
        const hRate = Math.round(currentPlan.priceMonthly * 0.90);
        return {
          monthlyRate: hRate,
          totalDurationMonths: 6,
          totalPayableFee: hRate * 6,
          cycleLabel: "6 Months (Semiannual)"
        };
      case "1 Year":
        return {
          monthlyRate: currentPlan.priceAnnual,
          totalDurationMonths: 12,
          totalPayableFee: currentPlan.priceAnnual * 12,
          cycleLabel: "1 Year (Annual)"
        };
    }
  };

  const { monthlyRate, totalDurationMonths, totalPayableFee, cycleLabel } = getPricingBreakdown(plan, billingCycle);

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName && email && phone) {
      setStep(2);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const registrationCode = "MEM-" + Math.floor(200000 + Math.random() * 800000);

    // Synchronize subscription registration to Supabase database
    saveRegistrationToSupabase({
      id: registrationCode,
      plan_name: plan.name,
      billing_cycle: billingCycle,
      price: String(monthlyRate),
      user_name: fullName,
      user_email: email,
      user_phone: phone,
      status: "Active"
    });

    // Simulate secure sandbox payment gateway processing
    setTimeout(() => {
      const newReg: MembershipRegistration = {
        id: registrationCode,
        planName: plan.name,
        billingCycle,
        price: monthlyRate, // Monthly equivalence is saved
        fullName,
        email,
        phone,
        statusString: "Active",
        date: new Date().toLocaleDateString()
      };

      // Store in localStorage
      const existingRegsRaw = localStorage.getItem("pulsefit-registrations");
      const existingRegs: MembershipRegistration[] = existingRegsRaw ? JSON.parse(existingRegsRaw) : [];
      existingRegs.push(newReg);
      localStorage.setItem("pulsefit-registrations", JSON.stringify(existingRegs));

      // Save plan subscription name in user state
      localStorage.setItem("pulsefit-active-plan-id", plan.id);
      localStorage.setItem("pulsefit-active-plan-name", plan.name);

      setIsSubmitting(false);
      setRegResult(newReg);
    }, 1500);
  };

  const handleFinish = () => {
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-100 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative max-w-md w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 shadow-2xl overflow-hidden font-sans text-slate-800 dark:text-zinc-100">
        
        {/* Head close toggle */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer z-10"
          title="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {regResult ? (
          // Success Screen Layout with detailed payable breakdowns
          <div className="text-center py-4 space-y-4">
            <div className="h-14 w-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto animate-bounce border border-emerald-500/20">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black uppercase text-slate-900 dark:text-white tracking-tight">Welcome to IRON HUB!</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400">Your membership is registered. Check your email for access pass card setup details.</p>
            </div>

            {/* Receipt Summary info */}
            <div className="p-4 bg-slate-50 dark:bg-zinc-950 border border-slate-150 dark:border-zinc-850 rounded-2xl text-left text-xs space-y-2.5 font-sans">
              <p className="flex justify-between border-b border-slate-150/50 dark:border-zinc-800/80 pb-2 text-slate-500 dark:text-zinc-400">
                <span>Account ID:</span>
                <strong className="text-blue-500 font-mono text-xs font-bold">{regResult.id}</strong>
              </p>
              <p className="flex justify-between">
                <span>Selected Tier:</span>
                <strong className="text-slate-855 dark:text-white font-bold">{regResult.planName}</strong>
              </p>
              <p className="flex justify-between">
                <span>Billing Period:</span>
                <span className="text-slate-855 dark:text-white font-semibold capitalize font-mono text-[11px]">{regResult.billingCycle} membership duration</span>
              </p>
              <p className="flex justify-between">
                <span>Rate Equivalence:</span>
                <strong className="text-slate-805 dark:text-white">${regResult.price}/month</strong>
              </p>
              
              {/* Fee breakdown summary */}
              <div className="flex justify-between items-center bg-emerald-500/5 dark:bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <Receipt className="h-3.5 w-3.5" /> Total Fee Paid:
                </span>
                <strong className="text-emerald-600 dark:text-emerald-400 font-black font-mono text-base">
                  ${totalPayableFee}
                </strong>
              </div>

              <p className="flex justify-between border-t border-slate-150/50 dark:border-zinc-800/80 pt-2 text-slate-500 dark:text-zinc-400">
                <span>Registered Member:</span>
                <strong className="text-slate-855 dark:text-white font-bold">{regResult.fullName}</strong>
              </p>
            </div>

            <button
              onClick={handleFinish}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all active:scale-98"
            >
              Access Performance Portal
            </button>
          </div>
        ) : (
          // Multi-Step Form Design showing Payable Fees explicitly in the header! (Fee/Payable breakdown requested)
          <div className="space-y-4">
            
            {/* Header stepper overview */}
            <div className="pb-3.5 border-b border-slate-150 dark:border-zinc-800 space-y-1 select-none">
              <div className="flex items-center gap-1 text-blue-500 font-mono text-[9px] font-extrabold uppercase tracking-wider">
                <Sparkles className="h-3 w-3 text-orange-500" />
                Step {step} of 2 • SECURE CHECKOUT GATEWAY
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">Register IRON HUB Pass</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-normal">
                Subscribing to <strong className="text-slate-805 dark:text-white">{plan.name}</strong> • <strong>{billingCycle} Duration</strong>
              </p>
            </div>

            {/* Price/Fee Summary banner (Highly visible membership registration fee widget) */}
            <div className="p-3 bg-blue-500/5 dark:bg-blue-600/10 border border-blue-500/20 rounded-xl flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-zinc-400 block font-bold">Membership Fee:</span>
                <span className="text-[11px] text-zinc-500 font-mono block">(${monthlyRate}/mo × {totalDurationMonths} months)</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] uppercase font-mono bg-blue-500 text-white px-2 py-0.5 rounded-md font-black tracking-wider inline-block mb-1">Payable Fee</span>
                <div className="text-lg font-black text-blue-600 dark:text-blue-400 font-mono">
                  ${totalPayableFee} USD
                </div>
              </div>
            </div>

            {step === 1 ? (
              // Step 1: Member Contact Info
              <form onSubmit={handleNextStep} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5">Your Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 px-3.5 text-xs text-slate-800 dark:text-white bg-transparent border border-slate-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500 placeholder-zinc-500"
                    placeholder="e.g. John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full h-11 px-3.5 text-xs text-slate-800 dark:text-white bg-transparent border border-slate-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500 placeholder-zinc-500"
                    placeholder="e.g. john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5">Mobile Phone Number</label>
                  <input
                    type="tel"
                    required
                    className="w-full h-11 px-3.5 text-xs text-slate-800 dark:text-white bg-transparent border border-slate-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500 placeholder-zinc-500"
                    placeholder="e.g. (555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest rounded-xl cursor-pointer transition-all active:scale-98"
                  >
                    Proceed to Payment Details
                  </button>
                </div>
              </form>
            ) : (
              // Step 2: Payment Parameters Sandbox
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="p-3 bg-amber-500/5 dark:bg-amber-500/10 rounded-xl border border-amber-500/15 flex items-start gap-2.5 text-[10px] leading-normal text-amber-600 dark:text-amber-400">
                  <Info className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Secured sandbox processing active. You can enter any dummy digits to simulate the payment fee successfully.
                  </span>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 px-3.5 text-xs text-slate-800 bg-transparent border border-slate-150 dark:text-white dark:border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500"
                    placeholder={fullName || "John Doe"}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5">Credit Card Number</label>
                  <input
                    type="text"
                    required
                    maxLength={19}
                    className="w-full h-11 px-3.5 text-xs text-slate-850 bg-transparent tracking-widest border border-slate-150 dark:text-white dark:border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500"
                    placeholder="4000 1234 5678 9010"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5">Expiration MM/YY</label>
                    <input
                      type="text"
                      required
                      maxLength={5}
                      className="w-full h-11 px-3.5 text-xs bg-transparent border border-slate-150 dark:text-white dark:border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500"
                      placeholder="12/28"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5">Security CVC</label>
                    <input
                      type="password"
                      required
                      maxLength={3}
                      className="w-full h-11 px-3.5 text-xs bg-transparent border border-slate-150 dark:text-white dark:border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500"
                      placeholder="123"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-20 h-11 border border-slate-200 dark:border-zinc-850 text-slate-500 rounded-xl text-xs font-bold hover:bg-slate-50 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      "Processing Gateway Fee..."
                    ) : (
                      <span className="flex items-center gap-1">
                        Pay ${totalPayableFee} Securely
                      </span>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-4xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500 pt-3 border-t border-slate-100 dark:border-zinc-850">
                  <Shield className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  SSL Secured • Certified Sandbox payments
                </div>
              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
