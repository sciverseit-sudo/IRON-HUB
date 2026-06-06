/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PricingPlan, Trainer, ClassProgram, BlogPost, Testimonial, GalleryItem, FAQItem } from "./types";

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "basic",
    name: "Basic Access Plan",
    priceMonthly: 29,
    priceAnnual: 22,
    popular: false,
    description: "Ideal for self-guided fitness enthusiasts looking for top-tier strength and cardio facilities.",
    benefits: [
      "Full access to strength and cardio zones",
      "Complimentary dynamic fitness assessment",
      "Premium locker room & rain shower facilities",
      "1 curated group class booking per month",
      "Free high-speed member Wi-Fi & device charging",
      "10% discount at the health juice bar"
    ]
  },
  {
    id: "standard",
    name: "Elite Performance Plan",
    priceMonthly: 59,
    priceAnnual: 45,
    popular: true,
    description: "Our most popular offering, designed for members looking for structure, guidance, and group energy.",
    benefits: [
      "Everything included in the Basic Access Plan",
      "Unlimited group fitness classes & yoga sessions",
      "2 personal trainer orientation & strategy sessions",
      "Access to dry sauna and cold plunge therapies",
      "Monthly body composition reports (InBody metrics)",
      "15% discount at the health juice bar & supplements",
      "Bring 1 complimentary guest friend per month"
    ]
  },
  {
    id: "premium",
    name: "Omni Wellness Platinum",
    priceMonthly: 99,
    priceAnnual: 75,
    popular: false,
    description: "The complete luxury fitness experience. All-inclusive coaching, bespoke recovery, and ultimate lifestyle integration.",
    benefits: [
      "Everything included in the Elite Performance Plan",
      "1 bespoke 1-on-1 personal coaching session/week",
      "Personalized nutrition coaching & menu design",
      "Unlimited access to sauna, cold plunge & hydro-massages",
      "Premium workspace access with charging ports",
      "Unlimited fresh towel & premium luxury laundry service",
      "25% discount at the health juice bar & apparel",
      "Flexible membership pausing up to 60 days per year"
    ]
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "trainer-1",
    name: "Marcus Vance",
    role: "Head Performance Coach & Biomechanist",
    photo: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop",
    specialization: "Hypertrophy, Powerlifting & Posture Correction",
    experience: "11+ Years Experience",
    bio: "Marcus combines an academic background in Kinesiology with competitive powerlifting insights to help you build functional mass, bulletproof joints, and break plateaus.",
    socialLinks: {
      instagram: "https://instagram.com/marcusfit_pulse",
      facebook: "https://facebook.com/marcusvancepulse",
      linkedin: "https://linkedin.com/in/marcus-vance-performance"
    }
  },
  {
    id: "trainer-2",
    name: "Aria Thorne",
    role: "Senior Yoga and Mobility Therapist",
    photo: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop",
    specialization: "Vinyasa, Yin Yoga, Advanced Breathwork & Mobility",
    experience: "8+ Years Experience",
    bio: "Aria infuses traditional eastern movement therapies with modern anatomical alignment models to ease muscle stiffness, improve flexibility, and restore nervous system balance.",
    socialLinks: {
      instagram: "https://instagram.com/ariayoga_pulse",
      twitter: "https://twitter.com/ariathornepulse"
    }
  },
  {
    id: "trainer-3",
    name: "Zackary Stone",
    role: "Head of CrossFit & Functional HIIT",
    photo: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=600&auto=format&fit=crop",
    specialization: "Olympic Weights, CrossFit Level 3, Metabolic Conditioning",
    experience: "9+ Years Experience",
    bio: "Zackary is a high-octane certified athlete who specializes in conditioning, stamina enhancement, and complex olympic lifts designed to push mental and physical capacities.",
    socialLinks: {
      instagram: "https://instagram.com/zackstone_pulse",
      linkedin: "https://linkedin.com/in/zack-stone-fit"
    }
  },
  {
    id: "trainer-4",
    name: "Elena Rostova",
    role: "Fat Loss & Metabolic Recomposition Specialist",
    photo: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop",
    specialization: "Body Recomposition, HIIT, Women's Fitness, Pre/Post-natal",
    experience: "7+ Years Experience",
    bio: "Elena focuses on actionable lifestyle upgrades, customized high-intensity intervals, and nutrient timing to guide clients toward sustainable, vital fitness transitions.",
    socialLinks: {
      instagram: "https://instagram.com/elenarost_pulse",
      facebook: "https://facebook.com/elena.rostova.pulse"
    }
  }
];

export const CLASS_PROGRAMS: ClassProgram[] = [
  {
    id: "class-1",
    name: "Strength Training & Hypertrophy",
    category: "Strength",
    duration: "60 mins",
    intensity: "Intermediate",
    description: "Structured muscular overload sessions utilizing progressive free weights, compound lifts, and machine mechanics to build muscle fiber density and general body strength.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
    schedule: ["Mon 9:00 AM", "Wed 9:00 AM", "Fri 9:00 AM", "Sat 11:00 AM"],
    trainerName: "Marcus Vance",
    spotsTotal: 15,
    spotsLeft: 4
  },
  {
    id: "class-2",
    name: "Metabolic Fat Loss Accelerator",
    category: "Weight Loss",
    duration: "45 mins",
    intensity: "All Levels",
    description: "High-intensity circuits fusing plyometrics, kettlebells, and battle ropes to create a supreme calorie deficit and trigger oxygen consumption benefits that last hours post-session.",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop",
    schedule: ["Tue 7:00 AM", "Thu 7:00 AM", "Sat 9:00 AM"],
    trainerName: "Elena Rostova",
    spotsTotal: 25,
    spotsLeft: 12
  },
  {
    id: "class-3",
    name: "Endurance & Speed Cardio Training",
    category: "Cardio",
    duration: "50 mins",
    intensity: "Intermediate",
    description: "Indoor rowing, assault bikes, and curved treadmills structured into endurance intervals. Designed to maximize aerobic fitness, stamina, and cardiopulmonary efficiency.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop",
    schedule: ["Mon 6:00 PM", "Wed 6:00 PM", "Fri 6:00 PM"],
    trainerName: "Elena Rostova",
    spotsTotal: 20,
    spotsLeft: 9
  },
  {
    id: "class-4",
    name: "CrossFit Box Synergy",
    category: "CrossFit",
    duration: "60 mins",
    intensity: "Advanced",
    description: "The ultimate workout of the day (WOD). Combines gymnastics, heavy barbell sequences, kettlebell snatches, and sandbag carries in a high-voltage team environment.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    schedule: ["Tue 6:30 PM", "Thu 6:30 PM", "Sat 8:00 AM", "Sun 10:00 AM"],
    trainerName: "Zackary Stone",
    spotsTotal: 12,
    spotsLeft: 2
  },
  {
    id: "class-5",
    name: "Deep Alignment Vinyasa Flow",
    category: "Yoga",
    duration: "75 mins",
    intensity: "Beginner",
    description: "Flowing dynamic sequences matching static poses with mindful breathing. Restores posture, centers focus, enhances deep core strength, and increases flexible range of motion.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    schedule: ["Mon 7:30 AM", "Tue 5:00 PM", "Thu 5:00 PM", "Sun 9:00 AM"],
    trainerName: "Aria Thorne",
    spotsTotal: 30,
    spotsLeft: 21
  },
  {
    id: "class-6",
    name: "Zumba Burn & Rhythm Fitness",
    category: "Zumba",
    duration: "55 mins",
    intensity: "All Levels",
    description: "High-energy dance workout fusing Latin and international music rhythms with motivational cardiovascular moves. Incredible sweat sessions full of pure entertainment.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
    schedule: ["Wed 7:30 PM", "Fri 7:30 PM", "Sun 11:30 AM"],
    trainerName: "Aria Thorne",
    spotsTotal: 30,
    spotsLeft: 18
  },
  {
    id: "class-7",
    name: "Athletic Functional Fitness",
    category: "Functional",
    duration: "60 mins",
    intensity: "Intermediate",
    description: "Multi-directional, core-first movements targeting agility, power balance, and grip. Prepares the body for outdoor athletics, climbing, and real-world physically active tasks.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop",
    schedule: ["Mon 5:00 PM", "Wed 5:00 PM", "Fri 5:00 PM"],
    trainerName: "Zackary Stone",
    spotsTotal: 18,
    spotsLeft: 7
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
    category: "Gym Floor",
    caption: "State-of-the-art strength lines with bespoke custom biomechanic dumbbells and free load barbell racks."
  },
  {
    id: "gal-2",
    imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    category: "Yoga Studio",
    caption: "Our quiet heated bamboo flooring Sanctuary for Yoga, Pilates, and meditative sound baths."
  },
  {
    id: "gal-3",
    imageUrl: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop",
    category: "Cardio",
    caption: "Premium interactive smart rowers, self-propelled treadmills, and high fidelity fitness consoles."
  },
  {
    id: "gal-5",
    imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
    category: "Gym Floor",
    caption: "Expansive power lifting rigs and olympic weightlifting zones designed to maximize secure output."
  },
  {
    id: "gal-6",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
    category: "Yoga Studio",
    caption: "Gentle aesthetic light, soft-touch premium cork mats, and restorative sound systems."
  },
  {
    id: "gal-7",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
    category: "Wellness & Cafe",
    caption: "Our Pulse Juice Bar serving organic raw recovery shakes, hydration cold brews, and whole food grain bowls."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Protein Timing: Scientific Truths & Myths Exposed",
    summary: "Discover the real science behind the mystical anabolic window, total daily protein thresholds, and how to optimally space amino acid ingestion for premium muscle tone.",
    content: [
      "For decades, gym locker rooms have been flooded with advice that you must consume protein within thirty minutes of dropping your last heavy weight or miss out on gains completely. Today, extensive metabolic research paints a far more nuanced picture.",
      "While immediate post-workout amino acid ingestion is highly advantageous, the absolute most critical metric for hypertrophy is meeting your optimal daily total protein allocation (typically 1.6 to 2.2 grams per kilogram of lean body weight).",
      "Rather than obsessing over a strict 30-minute window, focus instead on amino acid distribution. Spacing your protein intake into high-quality doses of 30-50 grams every 3.5 to 5 hours maximizes muscle protein synthesis (MPS) spikes throughout the 24-hour cycle.",
      "Furthermore, incorporating a slow-digesting protein like casein (found in organic cottage cheese or high-grade micellar casein shakes) right before restful sleep acts as a critical sustained source of nutrition to arrest overnight catabolism."
    ],
    date: "June 2, 2026",
    readTime: "5 min read",
    author: "Marcus Vance",
    category: "Nutrition",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-2",
    title: "The Heart Rate Game: Fusing HIIT and LISS Cardio",
    summary: "Failing to mix interval conditioning and low-pressure steady cardio is holding your physical stamina back. Learn the dual zones to build ultimate metabolic power.",
    content: [
      "The fitness split between high-intensity advocates and traditional jog-for-miles marathon runners is completely unnecessary. In truth, an elite athlete employs both HIIT (High-Intensity Interval Training) and LISS (Low-Intensity Steady State) cardio dynamically.",
      "HIIT operates principally in Zone 4 and Zone 5 (above 85% of your maximum heart rate), conditioning your body's anaerobical lactic acid clearance. It triggers great post-workout calorie burn and upgrades maximum peak performance speed.",
      "On the flip side, LISS operates in Zone 2 (60-70% max heart rate, a conversational pace). This is where aerobic mitochondria are built and capillary networks are expanded. Zone 2 serves as the primary engine that delivers oxygen to tissues and rapidly speeds your recovery from heavy lift sets.",
      "To optimize cardio, we recommend combining 2 sessions of HIIT (short, 20-minute routines) with 2 sessions of longer LISS (45-60 minutes) weekly. This ensures you build both a powerful sprint engine and a limitless aerobic fuel tank."
    ],
    date: "May 28, 2026",
    readTime: "4 min read",
    author: "Elena Rostova",
    category: "Workout",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-3",
    title: "Active Recovery Techniques That End Persistent Soreness",
    summary: "Don't just lay on the couch. Learn why gentle yoga, myofascial foam rolls, and cold-plunge intervals will double your progress rate.",
    content: [
      "Many athletes treat rest days as periods of absolute immobility. However, complete inactivity can worsen muscle stiffness, slow lactate clearance, and delay muscle tissue rebuild.",
      "Active recovery involves engaging in light, low-impact activities to increase blood circulation without adding physical stress. Increased blood flow is the primary mechanism that carries rich oxygen, amino acids, and nutrients into damaged muscle fibers.",
      "To recover effectively, incorporate a 30-minute easy restorative yoga session, gentle walking, or light mobility drills. Foam rolling (self-myofascial release) should target high-tension areas like the glutes, IT bands, and calves to break down micro-adhesions.",
      "Combine these movements with contrast therapy—alternating 2 minutes of dry sauna with 1 minute of 50-degree cold plunge. This acts as a vascular pump, systematically squeezing out waste products and recharging your energy for the next training day."
    ],
    date: "May 15, 2026",
    readTime: "6 min read",
    author: "Aria Thorne",
    category: "Recovery",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-4",
    title: "The Science of Hypertrophy: Progressive Overload",
    summary: "Master the mechanics of tension, muscle damage, and metabolic stress to design workout splits that trigger hyper-efficient adaptations.",
    content: [
      "Progressive overload is the absolute foundation of all muscle building. If you don't step outside your comfort zone, your muscular skeletal system has no biochemical incentive to adapt or grow.",
      "Muscle growth is stimulated through three primary triggers: mechanical tension (heavy loads), muscle damage (micro-tears from eccentric movements), and metabolic stress (the accumulation of metabolites during high-rep pump sets).",
      "To trigger hypertrophic adaptation, you must systematically increase the total volume of your lifts over time. This can be achieved by adding weight, performing more repetitions, increasing sets, or shortening inter-set rest intervals.",
      "Track your weights vigilantly inside a fitness journal. If you lifted 135 lbs for 8 repetitions last week, strive for 135 lbs for 9 reps or 140 lbs for 8 reps in your next session. Consistent fractional updates yield compound muscular dividends."
    ],
    date: "May 10, 2026",
    readTime: "7 min read",
    author: "Marcus Vance",
    category: "Workout",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-5",
    title: "Hydration Science: Electrolytes vs. Plain Filtered Water",
    summary: "Is your water balance holding you back? Dive into research on mineral ratios, sodium loading, and why cellular hydrations dictate strength.",
    content: [
      "During an intensive session, sweating drains your body of precious fluid and critical blood minerals—primarily sodium, potassium, and magnesium. Simply chugging huge amounts of plain filtered water can actually dilute these vital mineral counts.",
      "Diluted blood sodium (hyponatremia) impairs electrical pathways, resulting in sudden muscle cramps, systemic fatigue, and a severe drop in neuromuscular firing and power output.",
      "To sustain peak performance, integrate a precise electrolyte ratio in your pre-workout flask: roughly 500-1000mg of sodium, 200mg of potassium, and 50mg of bioavailable magnesium malate or glycinate.",
      "Adequate salt levels draw water deep into your intracellular compartments, generating a profound muscular 'pump', upgrading joint lubrication, and magnifying your muscular stamina by up to 20%."
    ],
    date: "May 03, 2026",
    readTime: "5 min read",
    author: "Elena Rostova",
    category: "Nutrition",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-6",
    title: "Mind-Muscle Connection: Neuromuscular Mastery",
    summary: "Unleash hidden athletic potentials by activating high-threshold motor units. Learn how conscious muscle focus accelerates fiber recruitment.",
    content: [
      "Lifting is just as much a neurological event as it is a muscular one. Your brain commands and coordinates every single muscle contraction through complex, micro-electrical motor pathways.",
      "The mind-muscle connection represents your conscious ability to isolate and contract target muscle fibers during movement. Studies show that focusing on the working muscle significantly intensifies fiber recruitment.",
      "During a row, don't merely pull the bar from Point A to Point B. Consciously visualize your latissimus dorsi squeezing and contracting to drive your shoulders back. Squeeze hard at the peak of the movement.",
      "By establishing this neural pathway, you maximize hypertrophic stimulation of the targeted muscle group while keeping secondary, synergistic muscle groups from taking over the lift."
    ],
    date: "April 29, 2026",
    readTime: "4 min read",
    author: "Aria Thorne",
    category: "Mindset",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-7",
    title: "Supplements That Work: Science-Backed Fitness Staples",
    summary: "Separate fitness marketing hype from biological absolute truths. Inspect the raw peer-reviewed evidence behind gold-standard staples.",
    content: [
      "The supplement market is saturated with overpriced, low-utility formulas. However, a select handful of compounds are backed by hundreds of independent, peer-reviewed clinical trials.",
      "Creatine Monohydrate of ultra-pure quality reigns supreme. It rapidly replenishes your cellular phosphocreatine pool, accelerating ATP regeneration during heavy lifts to produce direct increases in muscular power and cognitive sharpness.",
      "Beta-Alanine acts as a powerful intracellular buffer, boosting muscular carnosine reserves to delay the onset of muscle burn during high-intensity intervals.",
      "Lastly, high-quality Whey or plant-based isolates provide a bioavailable spectrum of Essential Amino Acids (EAAs), facilitating rapid tissue rebuild when real whole foods are unavailable."
    ],
    date: "April 20, 2026",
    readTime: "6 min read",
    author: "Marcus Vance",
    category: "Nutrition",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-8",
    title: "Sleep Architecture: The Ultimate Anabolic State",
    summary: "No amount of protein or lifting can override poor sleep. Discover how slow-wave sleep cycles stimulate growth hormones and repair tissues.",
    content: [
      "Sleep is the single most powerful performance enhancer in existence, yet it is regularly sacrificed. Deep, slow-wave sleep is the exact phase where substantial muscular reconstruction triggers.",
      "During Stage 3 and Stage 4 deep sleep, your endocrine system releases up to 75% of your total daily growth hormone (HGH), setting off rapid amino acid repair in micro-torn muscle tissues.",
      "Furthermore, chronic sleep deprivation leads to elevated levels of cortisol—a highly catabolic stress hormone that accelerates muscle breakdown while impairing your glucose tolerance.",
      "Establish a pristine sleep environment: dim all lights, cool your bedroom temperature to 65-68°F, avoid stimulating blue screens 60 minutes before bed, and target 7.5 to 9 hours of locked-in slumber."
    ],
    date: "April 11, 2026",
    readTime: "5 min read",
    author: "Aria Thorne",
    category: "Recovery",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-9",
    title: "Cold Plunges vs. Hot Saunas: Ideal Contrast Flow",
    summary: "Harness the power of rapid thermal shock. Unpack how precise cycles of vasoconstriction and dynamic vasodilation speed up recovery.",
    content: [
      "Thermal contrast therapy—alternating body exposure between hot saunas and freezing cold plunges—is an incredibly potent accelerator of muscular and cardiovascular restoration.",
      "The intense dry heat of a 180°F sauna triggers profound vasodilation, flooding your tissues with blood, easing muscular tension, and promoting deep, restorative sweating to flush built-up waste.",
      "Alternating into a 45-50°F cold plunge induces immediate, extreme vasoconstriction. This process actively pushes pooled venous blood back toward your core, reducing swelling and systemic inflammation.",
      "Cycle through 15 minutes of sauna followed by 3 minutes in the cold plunge for 3 total rounds. This muscular contrast pump flushes lymphatic systems, dramatically reduces delayed onset muscle soreness, and recharges nervous system acuity."
    ],
    date: "April 02, 2026",
    readTime: "6 min read",
    author: "Zackary Stone",
    category: "Recovery",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-10",
    title: "Spine Longevity: Core Biomechanics for Lifting",
    summary: "Say goodbye to chronic lower back tight spots. Learn the McGill Big Three movements and how an expansive core shield keeps you lifting longer.",
    content: [
      "Your spine is a highly sophisticated structural column, designed to bear immense loads when kept in a neutral, locked-in alignment. However, flexion or twisting under heavy weights can cause disk slippage.",
      "To protect your spine, you must build high-fidelity active core stiffness. Think of your core as a 360-degree cylindrical shield of muscle, stabilizing your lower back from every angle.",
      "Integrate the 'McGill Big Three' exercises into your warm-ups: the McGill Curl-Up, Side Planks, and the Bird-Dog movement. These build targeted endurance in core stabilizers without taxing the sensitive spine.",
      "Brace your abs before executing any major compound lifts. Pull in a deep diaphragmatic breath, pack it down into your stomach, and expand your core against your lifting belt to create solid abdominal pressure."
    ],
    date: "March 25, 2026",
    readTime: "5 min read",
    author: "Zackary Stone",
    category: "Workout",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-11",
    title: "Metabolic Adaptation: Strict Deficits Often Stall",
    summary: "Understand adaptive thermogenesis. Learn how to strategically use diet breaks, refeeds, and reverse dieting to sustain fat-loss momentum.",
    content: [
      "When you maintain a prolonged caloric deficit, your body undergoes adaptive thermogenesis—a natural survival mechanism that slows down your resting metabolic rate.",
      "This metabolic adaptation manifests as decreased energy levels, lower neat activity (NEAT), and hormonal shifts that trigger extreme hunger cravings and slower fat oxidation.",
      "To bypass this stall, schedule regular, planned refeed days where calories are raised back to maintenance levels—specifically through clean carbohydrates. This temporarily boosts thyroid hormones and keeps leptin signals high.",
      "For deep fat-loss phases, alternate 8-12 weeks in a calorie deficit with 1-2 weeks at maintenance. This maintains a healthy metabolism, protects hard-earned muscle tissue, and preserves mental sanity."
    ],
    date: "March 18, 2026",
    readTime: "5 min read",
    author: "Elena Rostova",
    category: "Nutrition",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "blog-12",
    title: "The Biomechanics of Squats: High Bar vs. Low Bar Positioning",
    summary: "Anatomical variances dictate your squatting path. Evaluate hip structures, tibia angles, and bar placement to choose your ultimate squat alignment.",
    content: [
      "There is no single 'correct' squat method. Your personal anatomical proportions—such as femur length, hip socket depth, and ankle mobility—dictate your ideal stance and bar placement.",
      "High Bar squats position the barbell directly on your upper trapezius muscles. This demands a highly upright torso angle, driving knee flexion forward to heavily load the quadriceps.",
      "Low Bar squats nestle the barbell lower on your posterior deltoids. This forces a forward torso lean, centering the load over your midfoot to activate the posterior chain muscles like the glutes and hamstrings.",
      "Experiment with different foot widths and bar placements. Choose the option that lets you hit full depth comfortably, maintains a flat neutral spine, and creates a clean transfer of vertical ground force."
    ],
    date: "March 05, 2026",
    readTime: "6 min read",
    author: "Marcus Vance",
    category: "Workout",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Sarah Jenkins",
    role: "Digital Executive",
    feedback: "PulseFit completely restructured my relation with weightlifting. The Elite Performance Plan has been a life saver—clean group classes, very high-quality air filtration, and Marcus is a literal guru. I lost 15 lbs of fat while gaining genuine strength and clarity.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "t-2",
    name: "Dr. David Cho",
    role: "Orthopedic Surgeon",
    feedback: "As a health practitioner, I am extremely demanding about lifting biomechanics and hygiene. The trainers here are scientifically solid and detail-oriented. The functional fitness gear and cold plunge restore my vitality after long operating hours.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "t-3",
    name: "Sophia Martinez",
    role: "Creative Designer",
    feedback: "The peaceful aesthetic of the Yoga Studio is my daily refuge. The warm, beautiful light, high-contrast clean towels, and Aria's calming guidance helped me eliminate chronic lower back pain from sitting at my laptop all day. Highly recommended!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Can I try out the gym before committing to a full membership?",
    answer: "Absolutely! We offer a completely complimentary guest pass for first-time local visitors. You can schedule a Free Trial day, which includes a personal tour, full gym floor access, and 1 group fitness class booking.",
    category: "Membership"
  },
  {
    question: "What is your cancellation and membership pause policy?",
    answer: "We strive to remain transparent and friendly. You can pause your membership for medical or travel reasons up to 30 days (Basic/Standard) or 60 days (Premium) annually. Ongoing monthly memberships can be cancelled with a simple 10-day notice prior to your next auto-billing cycle—no high-pressure hidden fees.",
    category: "Registration"
  },
  {
    question: "Are there dedicated lockers, towel service, and showers available?",
    answer: "Yes, our luxury locker rooms are stocked with combination-lock digital lockers, fresh clean towels (included in Standard and Premium plans, or available as a small add-on for Basic), fully private rain showers, premium organic botanical shampoos, and high-velocity hair dryers.",
    category: "Facilities"
  },
  {
    question: "How do I schedule personal sessions or group fitness classes?",
    answer: "You can book easily in real-time through our online scheduler! Simply log into your PulseFit portal, select your preferred time, class category, or individual coach, and lock in your spot instantly. If you need to cancel a class, please do so 12 hours prior to allow waitlist members access.",
    category: "Personal Training"
  }
];
