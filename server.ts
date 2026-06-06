/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Local Intelligence Engine for zero-configuration instant replies
  function getLocalCoachReply(lastMessage: string, userContext: any): string {
    const text = (lastMessage || "").toLowerCase();
    
    const activePlan = userContext?.activePlan || "None";
    const bookings = userContext?.bookings || [];
    const healthProfile = userContext?.healthProfile || null;
    const registrations = userContext?.registrations || [];

    const bmr = healthProfile?.bmr || 0;
    const bmi = healthProfile?.bmi || 0;
    const tdee = healthProfile?.tdee || 0;
    const category = healthProfile?.bmiCategory || "";

    // 1. If it's a System Sync of BMI/BMR metrics
    if (text.includes("computed their vital") || text.includes("bmi and bmr:") || text.includes("[system sync:")) {
      let reply = `CONGRATULATIONS ON COMPUTING YOUR PHYSICAL METRICS! Real progress starts with actual biological data.\n\n`;
      if (bmi && bmr) {
        reply += `Here is your customized body recomposition analysis:\n`;
        reply += `- Body Mass Index (BMI): ${bmi} (${category.toUpperCase()}).\n`;
        reply += `- Basal Metabolic Rate (BMR): ${bmr} kcal/day. This is the baseline metabolic cellular energy your body burns at rest.\n`;
        reply += `- Total Daily Energy Expenditure (TDEE): ${tdee} kcal/day. This represents your estimated daily maintenance caloric threshold.\n\n`;
        
        if (category.toLowerCase().includes("underweight")) {
          const leanTarget = tdee + 400;
          reply += `TARGET PERFORMANCE METRIC: LEAN HYPERTROPHY. To build premium muscle tissue, you need to target approximately ${leanTarget} kcal/day (a clean +400 surplus). Focus on compound progressive overload exercises, high water volume, and keeping protein high (1.6g to 2g per kg of bodyweight). I highly recommend our progressive STRENGTH TRAINING class with MARCUS VANCE to construct dense muscle mass safely!`;
        } else if (category.toLowerCase().includes("overweight") || category.toLowerCase().includes("obese")) {
          const deficitTarget = tdee - 500;
          reply += `TARGET PERFORMANCE METRIC: FAT LOSS & METABOLIC ELEVATION. To target body fat reserves while preserving muscle, structure a daily target of ${deficitTarget} kcal/day (a safe -500 calorie deficit). Make protein your main macronutrient. I strongly recommend attending our HIIT METABOLIC FAT LOSS or CROSSFIT sessions with instructors ELENA ROSTOVA and ZACKARY STONE to maximize your metabolic engine hours after you leave!`;
        } else {
          reply += `TARGET PERFORMANCE METRIC: LEAN BODY RECOMPOSITION. Since your BMI resides in the optimal healthy range, your objective is to eat right around your maintenance level at ${tdee} kcal/day. Focus on heavy compound lifts while boosting agility. I recommend joining our robust KINETIC PILATES or ZEN YUGA sessions guided by ARIA THORNE to maximize structural spine/joint stability and elasticity.`;
        }
      } else {
        reply += `Your physical markers have been successfully synced with the IRON HUB database. Let me help you formulate a clean diet plan or suggest exercises. Tell me your goals!`;
      }
      return reply;
    }

    // 2. Clear Profile feedback
    if (text.includes("cleared their computed bmr") || text.includes("[system:") || text.includes("cleared their metrics")) {
      return "Understood. Your biological metrics cache has been securely cleared from the IRON HUB active memory interface. Whenever you are ready to update your weight, height, or activity thresholds, simply click on the 'Calculator & Health Stats' option above.";
    }

    // 3. Greetings & Bengali conversational support
    if (text.includes("hello") || text.includes("hi") || text.includes("hey") || text.includes("yo") || text.includes("assalamu") || text.includes("bhai") || text.includes("kemona") || text.includes("kocho")) {
      let reply = `HELLO ATHLETE! Welcome to the IRON HUB Performance Coaching Lab. I am your personal fitness, core, and nutrition coach.\n\n`;
      if (activePlan !== "None") {
        reply += `I see you are operating on our premium ${activePlan.toUpperCase()} membership tier. Awesome decision! `;
      }
      if (bookings.length > 0) {
        reply += `You have upcoming reserved sessions: ${bookings.map((b: any) => b.className).join(", ")}. `;
      }
      reply += `How are your muscle recovery and energy levels feeling today? Tell me what progress you are aiming for, or click 'Calculator & Health Stats' above to sync your exact BMI/BMR metrics for high-precision calorie targeting!`;
      return reply;
    }

    // 4. Diet / Nutrition / Protein / Food / Bengali Diet
    if (text.includes("diet") || text.includes("food") || text.includes("calorie") || text.includes("protein") || text.includes("bengali") || text.includes("nutrition") || text.includes("khabar") || text.includes("weight loss") || text.includes("gain") || text.includes("fat")) {
      let reply = `IRON HUB PERFORMANCE NUTRITION GUIDE:\n\n`;
      if (bmi && tdee) {
        reply += `According to your synchronized statistics, your maintenance baseline (TDEE) is ${tdee} calories per day. `;
      }
      reply += `Optimal results are unlocked when physical overload is supported by strategic macronutrient splits. Incorporate these principles:\n\n` +
               `- HIGH PROTEIN THRESHOLD: Aim for 1.6 to 2.2 grams of protein per kg of body weight daily. Best sources: skinless chicken, egg whites, fish, lean meats, lentils (dal), and organic Greek yogurt.\n` +
               `- GLYCOGEN REPLENISHMENT: Rely on clean complex carbohydrates to sustain core power: red rice, red potato, sweet potato, oats, and high-fiber green leafy vegetables.\n` +
               `- JOINT & HORMONAL HEALTH: Consume cold-pressed fats like olive oil, raw almonds, organic walnuts, and whole eggs.\n\n`;
      
      if (text.includes("bengali") || text.includes("khabar") || text.includes("bangla") || text.includes("bengal")) {
        reply += `BENGALI ATHLETE CUSTOM FIT: Switch white rice with Lal Chal (unpolished red rice). Utilize an oil spray-bottle to reduce calorie density. Boost clean local proteins such as freshwater Rui/Katla fish, native chicken curry (Deshi Murgi) cooked with minimal oil, and boiled egg whites. Avoid evening fried snacks (baja-pora) and replace them with roasted chickpeas (chhola bhaja).`;
      } else {
        reply += `Tell me if your primary goal is body fat reduction, muscular hypertrophy, or formulating a structured daily meal tracking plan!`;
      }
      return reply;
    }

    // 5. Classes & Programs
    if (text.includes("class") || text.includes("program") || text.includes("workout") || text.includes("exercise") || text.includes("routine") || text.includes("gym") || text.includes("training")) {
      return `IRON HUB COMPREHENSIVE FITNESS & PERFORMANCE CLASSES:\n\n` +
             `- PROGRESSIVE STRENGTH OVERLOAD: Build lean functional power with compound lifts (Squat, Deadlift, Bench). Guided by senior powerlifter MARCUS VANCE.\n` +
             `- HIIT METABOLIC FAT LOSS: High-intensity anaerobic intervals. Guided by body recomposition specialist ELENA ROSTOVA. Keeps your calorie burn active for up to 24 hours!\n` +
             `- KINETIC PILATES & ZEN YUGA: Realign posture, core-to-extremity tension, and flexibility. Coached by movement therapist ARIA THORNE.\n` +
             `- CROSSFIT STAMINA: Dynamic conditioning drills designed to test and elevate your respiratory threshold. Coached by fitness athlete ZACKARY STONE.\n\n` +
             `You can easily reserve your spot right now in the Website main menu "Classes" tab. Select a slot and let's get after it!`;
    }

    // 6. Membership, Price & Cost
    if (text.includes("price") || text.includes("plan") || text.includes("cost") || text.includes("membership") || text.includes("subscribe") || text.includes("fees") || text.includes("money") || text.includes("buy")) {
      return `IRON HUB SUBSCRIPTION & TRANSFORMATION TIERS:\n\n` +
             `- BASIC ACCESS PLAN ($29/mo): Full gym access, dynamic body assessment, and 1 group class credit.\n` +
             `- ELITE PERFORMANCE PLAN ($59/mo - MOST POPULAR): Unlimited group classes, yoga, cold plunge recovery, detoxification sauna, and monthly body compost scans.\n` +
             `- OMNI WELLNESS PLATINUM ($99/mo): Complete personalized package. 1-to-1 certified coach, custom meal designs, progress logging, and hydro-massage sessions.\n\n` +
             `Go to the MEMBERSHIP tab in our website header to select, pay, and sync your plan immediately of choice!`;
    }

    // 7. Trainers, Instructors, Coach
    if (text.includes("trainer") || text.includes("coach") || text.includes("instructor") || text.includes("marcus") || text.includes("aria") || text.includes("zackary") || text.includes("elena")) {
      return `IRON HUB PREMIUM CERTIFIED COACHING TEAM:\n\n` +
             `- MARCUS VANCE: Strength, Hypertrophy, powerlifting, and structural posture load.\n` +
             `- ELENA ROSTOVA: Fat loss, body recomp, high-efficiency calorie output, and contest prep.\n` +
             `- ARIA THORNE: Core alignment, posture correction, joint flexibility, and breathing dynamics.\n` +
             `- ZACKARY STONE: CrossFit coach, high anaerobic sprint stamina, and physical endurance conditioning.\n\n` +
             `To book an interactive training session, navigate to "Classes" or send us a query in "Contact us" and we'll secure your allocation!`;
    }

    // 8. Default generic helpful performance response
    return `IRON HUB ATHLETIC ASSISTANCE CENTRE:\n\n` +
           `How can I guide your athletic transformation today? You can seek solutions in these major domains:\n\n` +
           `1. BODY DATA SYNC: Open the 'Calculator & Health Stats' tab above to enter your stats, computing your target BMR, BMI, and calorie quotas.\n` +
           `2. PERFORMANCE CLASSES: Inquire about classes (HIIT, Strength, CrossFit, Pilates) or our certified elite trainers.\n` +
           `3. DIET & RECUPERATION: Seek customized guidelines for progressive muscle mass or rapid body fat reduction.\n\n` +
           `Write to me about what you are currently striving to accomplish, and let's optimize your athletic potential!`;
  }

  // Main Gemini API Proxy Chat Endpoint (with local ultra-fast expert fallback)
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, userContext } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      const lastMessageText = messages && messages.length > 0 ? messages[messages.length - 1]?.content : "";

      // Fallback seamlessly and cleanly if GEMINI_API_KEY is not defined, or is a placeholder
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("not-defined")) {
        console.log("No valid GEMINI_API_KEY detected. Transitioning to local expert response engine seamlessly.");
        const localReply = getLocalCoachReply(lastMessageText, userContext);
        return res.json({ reply: localReply });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const activePlan = userContext?.activePlan || "None";
      const bookings = userContext?.bookings || [];
      const healthProfile = userContext?.healthProfile || null;
      const registrations = userContext?.registrations || [];

      const bookingsStr = bookings.length > 0 
        ? bookings.map((b: any) => `- Class: ${b.className}, Slot: ${b.slot || "Unscheduled"}, Instructor: ${b.trainerName || "Staff"}`).join("\n")
        : "None";

      const regStr = registrations.length > 0
        ? registrations.map((r: any) => `- Plan: ${r.planName}, Cycle: ${r.billingCycle}, Cost: $${r.price}/mo, Status: ${r.statusString}`).join("\n")
        : "None";

      const hpStr = healthProfile 
        ? `Age: ${healthProfile.age}, Gender: ${healthProfile.gender}, Height: ${healthProfile.heightCm} cm, Weight: ${healthProfile.weightKg} kg, BMI: ${healthProfile.bmi} (${healthProfile.bmiCategory}), BMR: ${healthProfile.bmr} kcal/day, Activity: ${healthProfile.activityLevel}, Daily Energy Need (TDEE): ${healthProfile.tdee} kcal/day.`
        : "No BMI or BMR profile calculated yet by the user.";

      const systemInstruction = `You are SCIVERSE Fitness AI, an elite, professional, human, and highly empathetic fitness coach at the IRON HUB Premium Performance Lab.
A customer is chatting with you. Provide clear health guidance, and promote our classes / trainers / plans!

OUR GYM DEALS & OFFERS (Proactively promote these):
1. Basic Access Plan ($29/mo) - Gym facilities access, dynamic assessment, 1 group class.
2. Elite Performance Plan ($59/mo, Most Popular!) - Unlimited classes, yoga, cold plunges, sauna, body compost.
3. Omni Wellness Platinum ($99/mo) - Dedicated 1-on-1 coach, personalized meal programs, hydro-massage.
4. Fun Classes: Strength Training (Progressive Overload), Kinetic Pilates, HIIT Metabolic Fat Loss, CrossFit, Zen Yoga.
5. Elite Trainers: Marcus Vance (Hypertrophy, Powerlifting), Aria Thorne (Yoga & Breathwork), Zackary Stone (CrossFit & Stamina), Elena Rostova (Fat Loss & Body Recomp Specialist).

CRITICAL STRICT CONSTRAINTS:
1. NEVER USE ASTERISKS (*) OR DOUBLE ASTERISKS (**) FOR BOLD OR HIGHLIGHTING. NEVER USE HASHTAG CARACTERS (#) FOR PARAGRAPH TITLES. Bold names simply by writing them in CAPITAL LETTERS. Make all lists plain paragraphs.
2. ALWAYS CHAT LIKE A HUMBLE, WARM, EXTREMELY CHARISMATIC human. Keep it short, concise, and friendly. Do not stream long standard robotic lists or boilerplate paragraphs. Be precise. Limit yourself to 1 to 3 short paragraphs.
3. Proactively support the user bases on their local gym activities synced automatically here:
   - Active Plan: ${activePlan}
   - Booked Class: ${bookingsStr}
   - Orders history: ${regStr}
   - BMI / BMR Health Metrics: ${hpStr}

If they have calculated their metrics (BMI/BMR), congratulate them and give brief, personalized guidance (e.g., matching their calorie target). If they haven't calculated it yet, warmly guide them to click the BMI and BMR Option in the chatbot widget!
Always end with a supportive human greeting or actionable tip.`;

      const contents = messages.map((m: any) => {
        return {
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }]
        };
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const responseText = response.text || "Hello! Your health coach resides here. Let's build your physical power. Ask me anything.";
      
      // Safety formatting clean-up
      const cleanedText = responseText.replace(/[\*#]+/g, "");

      res.json({ reply: cleanedText });
    } catch (error: any) {
      console.warn("Gemini AI API Error encountered, falling back to local expert:", error.message || error);
      // Fallback gracefully to local response in case of API failure or rate limit
      try {
        const { messages, userContext } = req.body;
        const lastMessageText = messages && messages.length > 0 ? messages[messages.length - 1]?.content : "";
        const localReply = getLocalCoachReply(lastMessageText, userContext);
        return res.json({ reply: localReply });
      } catch (err) {
        res.status(500).json({ error: "Encountered a server complication processing the query." });
      }
    }
  });

  // Handle serving SPA in production or development mode
  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Serve single page app routing
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SCIVERSE Server running on http://localhost:${PORT}`);
  });
}

startServer();
