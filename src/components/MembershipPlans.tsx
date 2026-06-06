/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Check, Sparkles, AlertCircle, ShieldCheck, Flame, Calendar, DollarSign } from "lucide-react";
import { motion } from "motion/react";
import { PRICING_PLANS } from "../data";
import { PricingPlan } from "../types";

export type BillingCycleType = "1 Month" | "3 Months" | "6 Months" | "1 Year";

interface MembershipPlansProps {
  onPlanSelect: (plan: PricingPlan, cycle: BillingCycleType) => void;
}

export default function MembershipPlans({ onPlanSelect }: MembershipPlansProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycleType>("1 Month");

  // Multipliers/Precomputations for each plan based on the billing cycle selection
  const getPlanCycleDetails = (plan: PricingPlan, cycle: BillingCycleType) => {
    switch (cycle) {
      case "1 Month":
        return {
          monthlyRate: plan.priceMonthly,
          totalDurationMonths: 1,
          totalPayable: plan.priceMonthly,
          cycleLabel: "1 Month",
          discountPercent: 0,
          description: "Renewed monthly. Cancel anytime with no absolute contracts."
        };
      case "3 Months":
        const qRate = Math.round(plan.priceMonthly * 0.95); // 5% discount
        return {
          monthlyRate: qRate,
          totalDurationMonths: 3,
          totalPayable: qRate * 3,
          cycleLabel: "3 Months (Quarterly)",
          discountPercent: 5,
          description: "Billed quarterly. Restructures your commitment with a 5% saving discount."
        };
      case "6 Months":
        const hRate = Math.round(plan.priceMonthly * 0.90); // 10% discount
        return {
          monthlyRate: hRate,
          totalDurationMonths: 6,
          totalPayable: hRate * 6,
          cycleLabel: "6 Months (Semiannual)",
          discountPercent: 10,
          description: "Billed bi-annually. Balanced duration option with strong 10% saving discount."
        };
      case "1 Year":
        return {
          monthlyRate: plan.priceAnnual, // Uses actual discounted annual price
          totalDurationMonths: 12,
          totalPayable: plan.priceAnnual * 12,
          cycleLabel: "1 Year (Annual Saver)",
          discountPercent: Math.round(((plan.priceMonthly - plan.priceAnnual) / plan.priceMonthly) * 100),
          description: "Billed annually. Absolute lowest rate with maximum premium savings."
        };
    }
  };

  const cycles: { value: BillingCycleType; label: string; badge?: string }[] = [
    { value: "1 Month", label: "1 Month" },
    { value: "3 Months", label: "3 Months", badge: "Save 5%" },
    { value: "6 Months", label: "6 Months", badge: "Save 10%" },
    { value: "1 Year", label: "1 Year (Annual)", badge: "Save ~22%" }
  ];

  return (
    <section className="py-16 md:py-24 bg-transparent transition-colors duration-300" id="membership-plans-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Headings */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-orange-500" />
            Flexible Membership Pricing
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl uppercase font-display">
            CHOOSE YOUR COMMITMENT LEVEL
          </h2>
          <p className="text-sm text-zinc-300 font-sans max-w-2xl mx-auto">
            Choose from a flexible 1-Month membership or save up to 22% with our customizable 3-Month, 6-Month, or 1-Year plans. Click below to upgrade.
          </p>
        </div>

        {/* Dynamic Billing Cycle Selector Tabs */}
        <div className="flex flex-col items-center justify-center gap-4 mb-16">
          <span className="text-2xs font-extrabold uppercase tracking-widest text-zinc-400 font-mono">
            SELECT PLAN DURATION
          </span>
          
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-black/45 rounded-2xl border border-white/10">
            {cycles.map((item) => {
              const isSelected = billingCycle === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => setBillingCycle(item.value)}
                  className={`relative flex items-center gap-1.5 px-4.5 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                      : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-200/50 dark:hover:bg-zinc-800/50"
                  }`}
                  id={`billing-toggle-btn-${item.value.replace(" ", "-")}`}
                >
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md font-mono ${
                      isSelected 
                        ? "bg-white text-blue-700" 
                        : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Plans Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const { monthlyRate, totalDurationMonths, totalPayable, cycleLabel, discountPercent, description } = getPlanCycleDetails(plan, billingCycle);

            return (
              <motion.div
                whileHover={{ y: -10, scale: 1.03, rotateX: 4, rotateY: -4, z: 30 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-8 border transition-all duration-300 cursor-pointer preserve-3d ${
                  plan.popular
                    ? "bg-slate-950/85 border-cyan-400 shadow-2xl animate-pulse-glow"
                    : "bg-black/45 border-white/10 shadow-lg"
                }`}
              >
                {/* Popular badge flag */}
                {plan.popular && (
                  <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-1.5 text-[10px] font-black uppercase text-white shadow-md font-mono tracking-wider">
                    <Sparkles className="h-3.5 w-3.5" />
                    MOST POPULAR OFFER
                  </span>
                )}

                <div>
                  {/* Category Plan Header */}
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <span>{plan.name}</span>
                      {discountPercent > 0 && (
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-orange-500/10 text-orange-500 border border-orange-500/20 font-mono uppercase shrink-0">
                          -{discountPercent}% OFF
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-zinc-300 mt-2 font-sans line-clamp-3">
                      {plan.description}
                    </p>
                  </div>

                  {/* Pricing Display */}
                  <div className="mb-6 flex flex-col pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-slate-400">$</span>
                      <span className="text-5xl font-black text-white tracking-tight">
                        {monthlyRate}
                      </span>
                      <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider font-mono">/ Month equivalency</span>
                    </div>

                    {/* Payable Summary Box (Fulfills payable/fee breakdown perfectly) */}
                    <div className="mt-4 p-3.5 rounded-2xl bg-black/60 border border-white/10 flex flex-col gap-1 text-zinc-300 font-sans">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="text-zinc-300 flex items-center gap-1 font-mono text-[10px] uppercase">
                          <DollarSign className="h-3 w-3 text-cyan-400" /> Total Fee Payable
                        </span>
                        <strong className="font-mono text-base bg-emerald-500/10 px-2.5 py-0.5 rounded-lg text-emerald-400 border border-emerald-500/20">
                          ${totalPayable}
                        </strong>
                      </div>
                      <span className="text-[10px] text-zinc-400 mt-1 leading-normal font-mono block">
                        Billed every {totalDurationMonths > 1 ? `${totalDurationMonths} months` : "month"} for the selected {cycleLabel} subscription.
                      </span>
                    </div>
                  </div>

                  {/* Plan Perks checklist */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                        <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Secure Membership Submit Trigger */}
                <button
                  type="button"
                  onClick={() => onPlanSelect(plan, billingCycle)}
                  className={`w-full h-12 rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    plan.popular
                      ? "bg-cyan-500 hover:bg-cyan-600 text-white shadow-md shadow-cyan-500/15 hover:shadow-xl"
                      : "bg-white/5 text-zinc-200 hover:bg-white/10 border border-white/10"
                  }`}
                  id={`btn-plan-select-${plan.id}-${billingCycle.replace(" ", "")}`}
                >
                  {plan.popular ? `Secure Elite - ${billingCycle}` : `Get started - ${billingCycle}`}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantees Ribbon */}
        <div className="mt-16 text-center max-w-lg mx-auto bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-850 rounded-2xl p-4.5 text-2xs md:text-xs text-slate-500 dark:text-zinc-400 font-sans shadow-sm">
          🔒 Payments are processed using standard encrypted protocols. Access passes can be instantly activated right after registration. Membership contract contains an absolute 14-day 100% money-back structural assurance.
        </div>

      </div>
    </section>
  );
}
