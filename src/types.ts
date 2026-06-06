/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  popular: boolean;
  benefits: string[];
  description: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  photo: string;
  specialization: string;
  experience: string;
  bio: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface ClassProgram {
  id: string;
  name: string;
  category: "Strength" | "Cardio" | "CrossFit" | "Yoga" | "Zumba" | "Functional" | "Weight Loss";
  duration: string;
  intensity: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  description: string;
  image: string;
  schedule: string[];
  trainerName: string;
  spotsTotal: number;
  spotsLeft: number;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string[];
  date: string;
  readTime: string;
  author: string;
  category: "Nutrition" | "Workout" | "Mindset" | "Recovery";
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  feedback: string;
  rating: number;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: "Gym Floor" | "Yoga Studio" | "Cardio" | "Wellness & Cafe";
  caption: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "Registration" | "Facilities" | "Personal Training" | "Membership";
}

export interface Booking {
  id: string;
  className: string;
  trainerName: string;
  slot: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  status: "Confirmed" | "Cancelled";
  date: string;
}

export interface MembershipRegistration {
  id: string;
  planName: string;
  billingCycle: "1 Month" | "3 Months" | "6 Months" | "1 Year";
  price: number;
  fullName: string;
  email: string;
  phone: string;
  statusString: "Active" | "Pending Payment";
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: "Supplements" | "Apparel" | "Equipment" | "Accessories" | "Beverages";
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  rating: number;
}

export interface ShopOrder {
  id: string;
  productNames: string;
  totalAmount: number;
  fullName: string;
  email: string;
  phone: string;
  shippingAddress: string;
  orderNotes?: string;
  paymentMethod: "Credit Card" | "Pay on Delivery" | "Bkash" | "Nagad";
  status: "Pending" | "Completed" | "Processing";
  date: string;
}

