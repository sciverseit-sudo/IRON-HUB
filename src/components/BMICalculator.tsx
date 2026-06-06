/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Calculator, RefreshCw, HeartPulse, Sparkles } from "lucide-react";
import { saveBmiToSupabase } from "../lib/supabase";

export default function BMICalculator() {
  const [unitSystem, setUnitSystem] = useState<"metric" | "imperial">("metric");
  
  // Metric states
  const [weightKg, setWeightKg] = useState<number | "">(70);
  const [heightCm, setHeightCm] = useState<number | "">(175);

  // Imperial states
  const [weightLbs, setWeightLbs] = useState<number | "">(155);
  const [heightFt, setHeightFt] = useState<number | "">(5);
  const [heightIn, setHeightIn] = useState<number | "">(9);

  const [calculatedBmi, setCalculatedBmi] = useState<number | null>(22.9);
  const [bmiCategory, setBmiCategory] = useState<string>("Normal Weight");
  const [categoryColor, setCategoryColor] = useState<string>("text-emerald-500");
  const [categoryBg, setCategoryBg] = useState<string>("bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300");

  const clearInputs = () => {
    setWeightKg("");
    setHeightCm("");
    setWeightLbs("");
    setHeightFt("");
    setHeightIn("");
    setCalculatedBmi(null);
  };

  const calculateBmiScore = (e: React.FormEvent) => {
    e.preventDefault();
    let bmiValue = 0;

    if (unitSystem === "metric") {
      const w = Number(weightKg);
      const h = Number(heightCm) / 100; // in meters
      if (w > 0 && h > 0) {
        bmiValue = w / (h * h);
      }
    } else {
      const wLbs = Number(weightLbs);
      const ft = Number(heightFt);
      const inch = Number(heightIn);
      const totalInches = ft * 12 + inch;
      if (wLbs > 0 && totalInches > 0) {
        bmiValue = (wLbs / (totalInches * totalInches)) * 703;
      }
    }

    if (bmiValue > 0) {
      const roundedBmi = Number(bmiValue.toFixed(1));
      setCalculatedBmi(roundedBmi);
      determineCategory(roundedBmi);

      let cat = "Normal Weight";
      if (roundedBmi < 18.5) cat = "Underweight";
      else if (roundedBmi >= 25 && roundedBmi < 29.9) cat = "Overweight";
      else if (roundedBmi >= 29.9) cat = "Obese";

      // Dispatch to Supabase asynchronously
      saveBmiToSupabase({
        id: "BMI-" + Math.floor(100000 + Math.random() * 900000),
        weight: unitSystem === "metric" ? `${weightKg} kg` : `${weightLbs} lbs`,
        height: unitSystem === "metric" ? `${heightCm} cm` : `${heightFt} ft ${heightIn} in`,
        bmi: roundedBmi,
        category: cat,
        unit_system: unitSystem
      });
    }
  };

  const determineCategory = (score: number) => {
    if (score < 18.5) {
      setBmiCategory("Underweight");
      setCategoryColor("text-sky-500 dark:text-sky-400");
      setCategoryBg("bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300");
    } else if (score >= 18.5 && score < 24.9) {
      setBmiCategory("Normal Weight");
      setCategoryColor("text-emerald-500 dark:text-emerald-400");
      setCategoryBg("bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300");
    } else if (score >= 25 && score < 29.9) {
      setBmiCategory("Overweight");
      setCategoryColor("text-amber-500 dark:text-amber-400");
      setCategoryBg("bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300");
    } else {
      setBmiCategory("Obese");
      setCategoryColor("text-rose-500 dark:text-rose-400");
      setCategoryBg("bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300");
    }
  };

  const getFitnessRecommendation = () => {
    if (!calculatedBmi) return "";
    if (calculatedBmi < 18.5) {
      return {
        focus: "Strength Training & Hypertrophy Program",
        nutrition: "Caloric Surplus + Dedicated Protein Spacing (Spaced amino doses)",
        advice: "We recommend focusing on muscle cell progressive overload. Speak with our lead coach Marcus Vance about high-protein formulas and basic heavy lifts."
      };
    } else if (calculatedBmi >= 18.5 && calculatedBmi < 24.9) {
      return {
        focus: "CrossFit Box Synergy & Vinyasa Flow",
        nutrition: "Isocaloric Metabolic Balance (Balanced macro intake)",
        advice: "Fantastic work! Your current BMI ratio is optimal. Maintain metabolic range by mixing dynamic functional cardio exercises with standard yoga flexibility."
      };
    } else if (calculatedBmi >= 25 && calculatedBmi < 29.9) {
      return {
        focus: "Metabolic Fat Loss & Endurance Cardio HIIT",
        nutrition: "Mindful Caloric Deficit",
        advice: "Consider integrating Elena Rostova's metabolic HIIT circuits. Combining weight resistance circuits with calorie deficit speeds active fat burning."
      };
    } else {
      return {
        focus: "Functional Fitness & Heart Rate Cardio",
        nutrition: "Supervised Low-Glycemic Nutrition",
        advice: "Prioritize gentle but persistent physical activity. Our Low-impact Athletic Functional programs help rebuild joint stability safely while burning fat."
      };
    }
  };

  const recommendation = getFitnessRecommendation();

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-md dark:border-slate-800/80 dark:bg-slate-900 transition-colors duration-300">
      <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 mb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-blue-400">
          <Calculator className="h-5.5 w-5.5" />
        </div>
        <div>
          <h3 className="text-lg font-bold tracking-tight text-slate-800 dark:text-white">Active BMI Calculator</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Instantly assess your body mass index and fitness goals.</p>
        </div>
      </div>

      {/* Metric vs Imperial Toggle */}
      <div className="grid grid-cols-2 gap-2 mb-5 rounded-xl bg-slate-100/85 p-1 dark:bg-slate-800/85">
        <button
          type="button"
          onClick={() => {
            setUnitSystem("metric");
            setCalculatedBmi(null);
          }}
          className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            unitSystem === "metric"
              ? "bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
          }`}
          id="btn-bmi-metric"
        >
          Metric (kg/cm)
        </button>
        
        <button
          type="button"
          onClick={() => {
            setUnitSystem("imperial");
            setCalculatedBmi(null);
          }}
          className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            unitSystem === "imperial"
              ? "bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
          }`}
          id="btn-bmi-imperial"
        >
          Imperial (lbs/ft-in)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Input fields */}
        <form onSubmit={calculateBmiScore} className="space-y-4">
          {unitSystem === "metric" ? (
            <>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Height (centimeters)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="100"
                    max="250"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 175"
                    required
                  />
                  <span className="absolute right-3.5 top-3 text-xs font-semibold text-slate-400">cm</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Weight (kilograms)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="30"
                    max="300"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 70"
                    required
                  />
                  <span className="absolute right-3.5 top-3 text-xs font-semibold text-slate-400">kg</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Height (Feet & Inches)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <input
                      type="number"
                      min="3"
                      max="8"
                      value={heightFt}
                      onChange={(e) => setHeightFt(e.target.value === "" ? "" : Number(e.target.value))}
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      placeholder="e.g. 5"
                      required
                    />
                    <span className="absolute right-3.5 top-3 text-xs font-semibold text-slate-400">ft</span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      max="11"
                      value={heightIn}
                      onChange={(e) => setHeightIn(e.target.value === "" ? "" : Number(e.target.value))}
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      placeholder="e.g. 9"
                      required
                    />
                    <span className="absolute right-3.5 top-3 text-xs font-semibold text-slate-400">in</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Weight (Pounds)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="50"
                    max="600"
                    value={weightLbs}
                    onChange={(e) => setWeightLbs(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 155"
                    required
                  />
                  <span className="absolute right-3.5 top-3 text-xs font-semibold text-slate-400">lbs</span>
                </div>
              </div>
            </>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 h-11 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              id="btn-bmi-submit"
            >
              <Calculator className="h-4 w-4" />
              Calculate Now
            </button>
            <button
              type="button"
              onClick={clearInputs}
              className="h-11 w-11 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
              title="Reset parameters"
              id="btn-bmi-reset"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Display Score details */}
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-5 flex flex-col justify-between border border-slate-100 dark:border-slate-900">
          {calculatedBmi === null ? (
            <div className="flex flex-col items-center justify-center text-center py-6 h-full text-slate-400">
              <HeartPulse className="h-10 w-10 text-slate-300 dark:text-slate-700 mb-2 animate-bounce" />
              <span className="text-sm font-medium">No calculation computed yet</span>
              <span className="text-xs text-slate-400 mt-1">Provide weight and height metrics to lock in assessment data.</span>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Your Metric BMI Score</span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${categoryBg}`}>
                  {bmiCategory}
                </span>
              </div>
              
              <div className="flex items-baseline gap-2.5">
                <span className="text-5xl font-black text-slate-800 dark:text-white tracking-tight">{calculatedBmi}</span>
                <span className="text-xs font-semibold text-slate-550 dark:text-slate-400">index ratio</span>
              </div>

              {/* Slider meter scale */}
              <div className="space-y-1.5">
                <div className="relative h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  {/* Underweight fill (blue) */}
                  <div className="absolute left-0 top-0 h-full w-[35%] bg-sky-400"></div>
                  {/* Normal fill (green) */}
                  <div className="absolute left-[35%] top-0 h-full w-[25%] bg-emerald-500"></div>
                  {/* Overweight fill (yellow) */}
                  <div className="absolute left-[60%] top-0 h-full w-[15%] bg-amber-400"></div>
                  {/* Obese fill (red) */}
                  <div className="absolute left-[75%] top-0 h-full w-[25%] bg-rose-500"></div>

                  {/* Marker overlay */}
                  <div 
                    className="absolute top-0 h-full w-1.5 bg-black dark:bg-white shadow-xl transition-all duration-300"
                    style={{
                      left: `${Math.min(Math.max(((calculatedBmi - 10) / 30) * 100, 0), 98)}%`
                    }}
                  />
                </div>
                <div className="flex justify-between text-[9px] font-bold text-slate-400 font-mono">
                  <span>10.0</span>
                  <span>18.5 (Normal)</span>
                  <span>25.0</span>
                  <span>30.0 (Obese)</span>
                  <span>40.0</span>
                </div>
              </div>

              {/* Recommendation Box */}
              {recommendation && typeof recommendation === "object" && (
                <div className="space-y-1.5 border-t border-slate-200 dark:border-slate-800 pt-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    PulseFit Personalized Advice:
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white">Active Focus:</strong> {recommendation.focus}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white">Nutrition Guide:</strong> {recommendation.nutrition}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed mt-1 italic">
                      &ldquo;{recommendation.advice}&rdquo;
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
