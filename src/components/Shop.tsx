/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ShoppingBag, Trash2, CheckCircle2, Search, SlidersHorizontal, 
  ArrowUpDown, Plus, Minus, CreditCard, Ship, Landmark, RefreshCw 
} from "lucide-react";
import { Product, ShopOrder } from "../types";

// 30 Premium curated products with high-resolution Unsplash health and fitness imagery
const PRODUCTS_DATABASE: Product[] = [
  {
    id: "prod-1",
    name: "Bespoke Iso-Whey Isolate (Chocolate)",
    category: "Supplements",
    price: 59,
    image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=605&auto=format&fit=crop&q=80",
    description: "Pure grass-fed cross-flow microfiltered isolate with 26g muscle-building protein per scoop.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-2",
    name: "Pre-Workout Ignition Nitric Oxide Blast",
    category: "Supplements",
    price: 45,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=605&auto=format&fit=crop&q=80",
    description: "High-octane energetic booster for hyper focus, cellular hydration, and absolute vascular pump.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-3",
    name: "Creapure Micronized Creatine Powder",
    category: "Supplements",
    price: 35,
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=605&auto=format&fit=crop&q=80",
    description: "99.9% premium German micronized monohydrate to optimize overall ATP muscular output.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-4",
    name: "Essential Omega-3 Fish Oil Core",
    category: "Supplements",
    price: 24,
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=605&auto=format&fit=crop&q=80",
    description: "High-potency molecularly distilled capsules rich in EPA and DHA to aid soft joint recovery.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-5",
    name: "Nighttime Micellar Casein Recovery",
    category: "Supplements",
    price: 49,
    image: "https://images.unsplash.com/photo-1546483875-5f01450a83d4?w=605&auto=format&fit=crop&q=80",
    description: "Sustained-release amino acid matrices guarding lean recovery while sleeping.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-6",
    name: "Intra-Workout EAA Complex (Watermelon)",
    category: "Supplements",
    price: 39,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=605&auto=format&fit=crop&q=80",
    description: "All 9 essential aminos loaded with organic coconut water powder for rehydration.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-7",
    name: "Zinc & Magnesium Active Formulation",
    category: "Supplements",
    price: 18,
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=605&auto=format&fit=crop&q=80",
    description: "Optimal muscular recovery support supporting deep sleep and healthy hormone levels.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-8",
    name: "Joint Recovery Glucosamine Complex",
    category: "Supplements",
    price: 22,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=605&auto=format&fit=crop&q=80",
    description: "Enriched with Chondroitin and MSM to safeguard flexibility and cartilage cushioning.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-9",
    name: "Iron-Hub Performance Compression Tee",
    category: "Apparel",
    price: 32,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=605&auto=format&fit=crop&q=80",
    description: "Chafe-free ergonomic fit with targeted athletic ventilation to keep muscles warm.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-10",
    name: "Premium Quad-Stretch Training Shorts",
    category: "Apparel",
    price: 38,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=605&auto=format&fit=crop&q=80",
    description: "Constructed using lightweight, split outer shell matrices with internal compression lining.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-11",
    name: "Heavy-Duty Lifting Knee Sleeves (Pair)",
    category: "Apparel",
    price: 45,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=605&auto=format&fit=crop&q=80",
    description: "7mm anatomical neoprene sleeves ensuring maximum joint stabilization during squats.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-12",
    name: "Elite Sweat-Wicking Power Hoodie",
    category: "Apparel",
    price: 55,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=605&auto=format&fit=crop&q=80",
    description: "Perfect layer for outdoor sessions or training warmups. Spacious hood with drawcords.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-13",
    name: "Precision-Fit Grip Gloves",
    category: "Apparel",
    price: 22,
    image: "https://images.unsplash.com/photo-1562088287-bde35a1ea917?w=605&auto=format&fit=crop&q=80",
    description: "Padded double-seam palms to prevent dynamic callus formation while deadlifting.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-14",
    name: "Heavy Athletic Tank Top (White)",
    category: "Apparel",
    price: 25,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=605&auto=format&fit=crop&q=80",
    description: "Premium breathable organic cotton blend with open back detailing and flat seams.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-15",
    name: "Performance Workout Socks (3-Pack)",
    category: "Apparel",
    price: 15,
    image: "https://images.unsplash.com/photo-1582966772680-860e372bb558?w=605&auto=format&fit=crop&q=80",
    description: "High-density arch compression cushioning preventing slippage during sprints.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-16",
    name: "Elite Lifting Leather Belt (10mm)",
    category: "Equipment",
    price: 75,
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=605&auto=format&fit=crop&q=80",
    description: "Full-grain genuine leather belt with heavy dual-prong steel buckles for total core brace.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-17",
    name: "Premium Heavy Resistance Bands (Set)",
    category: "Equipment",
    price: 29,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=605&auto=format&fit=crop&q=80",
    description: "Five modular progressive latex bands with custom travel carry pouch.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-18",
    name: "Challenger Portable Push-Up Bars",
    category: "Equipment",
    price: 19,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=605&auto=format&fit=crop&q=80",
    description: "Ergonomically tilted design which isolates pectoral strain and mitigates wrist load.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-19",
    name: "Heavy Leather Speed Jump Rope",
    category: "Equipment",
    price: 24,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=605&auto=format&fit=crop&q=80",
    description: "Speed bearing mechanisms inside premium wood grips for lightning footwork conditioning.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-20",
    name: "High-Density Foam Roller (Grid)",
    category: "Equipment",
    price: 28,
    image: "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=605&auto=format&fit=crop&q=80",
    description: "Multi-density grid design triggers tissue release, advancing dynamic blood circulation.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-21",
    name: "Liquid Chalk Grip Boost (250ml)",
    category: "Accessories",
    price: 12,
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=605&auto=format&fit=crop&q=80",
    description: "Dust-free formulation drying in seconds to secure dry firm hold on bar knurling.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-22",
    name: "Insulated Stainless Steel Shaker (750ml)",
    category: "Accessories",
    price: 29,
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=605&auto=format&fit=crop&q=80",
    description: "Double-walled vacuum seal keeping shake cold up to 24 hours. Leakproof lid.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-23",
    name: "Athletic Hydration Straw Bottle (1.2L)",
    category: "Accessories",
    price: 25,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=605&auto=format&fit=crop&q=80",
    description: "BPA-free impact-resistant bottle containing motivational time water marks.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-24",
    name: "Quick-Dry Microfiber Gym Towel",
    category: "Accessories",
    price: 14,
    image: "https://images.unsplash.com/photo-1583431692480-3c584797970a?w=605&auto=format&fit=crop&q=80",
    description: "Ultra-absorbent matrix locking 4x its weight in sweat. Instantly dries.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-25",
    name: "Waterproof Gym Duffle Pack (45L)",
    category: "Accessories",
    price: 59,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=605&auto=format&fit=crop&q=80",
    description: "Spacious compartmentalization with individual shoe tunnel ventilation and secure tech sleeves.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-26",
    name: "Magnetic Phone Mount for Equipment",
    category: "Accessories",
    price: 19,
    image: "https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?w=605&auto=format&fit=crop&q=80",
    description: "Mounts to any metal beam structure. Enables frictionless recording of lift form.",
    inStock: true,
    rating: 4
  },
  {
    id: "prod-27",
    name: "Active Electro-lyte Hydration Pods",
    category: "Beverages",
    price: 18,
    image: "https://images.unsplash.com/photo-1546241072-48010ad2862c?w=605&auto=format&fit=crop&q=80",
    description: "Zero calorie trace mineral pods balancing cellular potassium and fluid retention.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-28",
    name: "Revolute BCAA Fuel Can (12 Pack)",
    category: "Beverages",
    price: 30,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=605&auto=format&fit=crop&q=80",
    description: "Carbonated sugar-free energy fuel cans with 5g BCAAs and green coffee extracts.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-29",
    name: "Nitro-Cold Brew Espresso (6 Pack)",
    category: "Beverages",
    price: 18,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=605&auto=format&fit=crop&q=80",
    description: "Velvety nitrogen-infused organic cold brew containing 180mg natural clean energy.",
    inStock: true,
    rating: 5
  },
  {
    id: "prod-30",
    name: "Super-Greens Antioxidant (12 Pack)",
    category: "Beverages",
    price: 32,
    image: "https://images.unsplash.com/photo-1610970881699-44a5587caa9e?w=605&auto=format&fit=crop&q=80",
    description: "Cold-pressed active shots containing organic wheatgrass, blue spirulina, and ginger root.",
    inStock: true,
    rating: 4
  }
];

interface CartItem {
  product: Product;
  quantity: number;
}

export default function Shop() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<"none" | "low-high" | "high-low" | "rating">("none");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // States for Order placing form (checkout process)
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "form" | "success">("cart");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"Credit Card" | "Pay on Delivery" | "Bkash" | "Nagad">("Credit Card");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<ShopOrder | null>(null);

  const categories = ["All", "Supplements", "Apparel", "Equipment", "Accessories", "Beverages"];

  // Cart operations
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const triggerCheckoutForm = () => {
    if (cart.length === 0) return;
    setCheckoutStep("form");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !address) return;

    setIsPlacingOrder(true);
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

    // Simulate backend payment process
    setTimeout(() => {
      const pNames = cart.map((c) => `${c.product.name} (x${c.quantity})`).join(", ");
      const orderCode = "ORD-" + Math.floor(400000 + Math.random() * 599999);

      const newOrder: ShopOrder = {
        id: orderCode,
        productNames: pNames,
        totalAmount: subtotal,
        fullName,
        email,
        phone,
        shippingAddress: address,
        orderNotes: notes,
        paymentMethod,
        status: "Processing",
        date: new Date().toLocaleDateString()
      };

      // Save to localStorage
      const ordersRaw = localStorage.getItem("ironhub-shop-orders");
      const existingOrders: ShopOrder[] = ordersRaw ? JSON.parse(ordersRaw) : [];
      existingOrders.push(newOrder);
      localStorage.setItem("ironhub-shop-orders", JSON.stringify(existingOrders));

      setPlacedOrder(newOrder);
      setIsPlacingOrder(false);
      setCheckoutStep("success");
      setCart([]); // Reset Cart
    }, 1600);
  };

  const getFilteredProducts = () => {
    let result = PRODUCTS_DATABASE.filter((prod) => {
      const matchCat = selectedCategory === "All" || prod.category === selectedCategory;
      const matchSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });

    if (sortOrder === "low-high") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-low") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortOrder === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  };

  const filteredList = getFilteredProducts();
  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <section className="py-16 md:py-24 bg-transparent transition-colors duration-300" id="shop-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        
        {/* Head Header layout of Shop */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-white/10 pb-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-flex items-center gap-1 bg-white/10 text-orange-400 px-3.5 py-1 rounded-full text-2xs font-extrabold uppercase tracking-widest font-mono">
              ⚡ IRON HUB Pro Shop
            </span>
            <h2 className="text-3xl font-black text-white uppercase tracking-tight sm:text-5xl font-display">
              PERFORMANCE CORNER 30
            </h2>
            <p className="text-xs text-zinc-300 font-sans max-w-xl">
              Unlock maximum capability. Hand-picked, elite Supplements, Apparel, Training Gear, and recovery drinks fully geared for high performance.
            </p>
          </div>

          {/* Cart triggers */}
          <button
            onClick={() => { setIsCartOpen(true); setCheckoutStep("cart"); }}
            className="flex items-center gap-2.5 h-12 px-6 rounded-2xl bg-gradient-to-r from-orange-600 to-red-600 text-white font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-600/20 transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
            id="btn-trigger-cart"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            <span>Bag</span>
            <span className="bg-white text-zinc-900 h-5 w-5 rounded-full flex items-center justify-center font-bold text-[10px]">
              {cart.reduce((count, item) => count + item.quantity, 0)}
            </span>
          </button>
        </div>

        {/* Filters Controls panel (Bento-styled) */}
        <div className="p-4 bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-850 rounded-2xl mb-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4 font-sans shadow-xs">
          
          {/* Category selection */}
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`h-9 px-3.5 rounded-lg text-2xs uppercase font-extrabold tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-orange-500 text-white"
                    : "bg-slate-100 hover:bg-slate-150 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search inputs & Sorting Options */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Bar */}
            <div className="relative flex-1 sm:w-60">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9.5 pl-10 pr-4 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white"
              />
            </div>

            {/* Sorting controls */}
            <div className="relative">
              <select
                value={sortOrder}
                onChange={(e: any) => setSortOrder(e.target.value)}
                className="h-9.5 px-3.5 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl text-2xs uppercase font-extrabold tracking-wider text-slate-700 dark:text-zinc-300 focus:outline-none focus:border-orange-500 cursor-pointer w-full sm:w-44"
              >
                <option value="none">Sort Options...</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="rating">Rating Priority</option>
              </select>
            </div>
          </div>
        </div>

        {/* 30 Products Cards Grid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
          {filteredList.map((prod) => (
            <div
              key={prod.id}
              className="bg-white/90 border border-slate-150 rounded-2xl p-4 transition-all duration-300 hover:shadow-md hover:border-orange-500/20 dark:bg-zinc-900/40 dark:border-zinc-850 flex flex-col justify-between"
            >
              <div>
                {/* Photo frame */}
                <div className="h-44 w-full bg-slate-100 rounded-xl overflow-hidden relative mb-4">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-103"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-zinc-900/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider font-mono">
                    {prod.category}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: prod.rating }).map((_, sI) => (
                      <span key={sI} className="text-xs">★</span>
                    ))}
                    {Array.from({ length: 5 - prod.rating }).map((_, sI) => (
                      <span key={sI} className="text-zinc-300 text-xs">★</span>
                    ))}
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 dark:text-white hover:text-orange-500 transition-colors line-clamp-1">
                    {prod.name}
                  </h4>
                  <p className="text-4xs font-sans text-slate-450 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>
                </div>
              </div>

              {/* Price and triggers bottom */}
              <div className="flex items-center justify-between gap-2.5 pt-4 border-t border-slate-100 dark:border-zinc-850/80 mt-4.5">
                <span className="text-base font-black text-slate-900 dark:text-white font-mono">
                  ${prod.price} <span className="text-[10px] text-zinc-400 font-normal">USD</span>
                </span>
                
                <button
                  type="button"
                  onClick={() => addToCart(prod)}
                  className="h-8.5 px-3 rounded-lg bg-zinc-900 text-white hover:bg-orange-600 text-4xs font-bold uppercase tracking-wider cursor-pointer duration-200"
                  id={`btn-add-cart-${prod.id}`}
                >
                  Add To Bag
                </button>
              </div>
            </div>
          ))}

          {filteredList.length === 0 && (
            <div className="col-span-full py-16 text-center border-2 border-dashed border-slate-200 dark:border-zinc-800 rounded-3xl p-6">
              <ShoppingBag className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-xs text-slate-500 dark:text-zinc-400">No products match your query parameters.</p>
            </div>
          )}
        </div>

        {/* Dynamic Cart Sidebar / Checkout overlay */}
        {isCartOpen && (
          <div className="fixed inset-0 z-100 bg-slate-950/60 backdrop-blur-xs flex justify-end">
            <div className="w-full max-w-md bg-white dark:bg-zinc-900 border-l border-slate-150 dark:border-zinc-850 h-full flex flex-col justify-between shadow-2xl relative">
              
              {/* Sidebar Header */}
              <div className="p-5 border-b border-slate-150 dark:border-zinc-850 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-orange-500" />
                  <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                    My Order Bag
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs font-bold uppercase tracking-wider h-8 w-18 border border-slate-200 dark:border-zinc-800 rounded-lg cursor-pointer"
                  id="btn-close-cart-nav"
                >
                  Close
                </button>
              </div>

              {/* Panel Views */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                
                {checkoutStep === "cart" && (
                  <>
                    {cart.length === 0 ? (
                      <div className="text-center py-20 text-slate-450 dark:text-zinc-500">
                        <ShoppingBag className="h-10 w-10 mx-auto text-zinc-300 mb-2" />
                        <p className="text-xs">Your order bag is currently empty.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {cart.map((item) => (
                          <div
                            key={item.product.id}
                            className="flex items-center justify-between p-3 border border-slate-150 dark:border-zinc-800/80 rounded-xl bg-slate-100/30 gap-3"
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="h-12 w-12 rounded-lg object-cover shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="text-2xs font-extrabold text-slate-800 dark:text-white truncate">
                                {item.product.name}
                              </h5>
                              <p className="text-3xs text-orange-500 font-bold font-mono">
                                ${item.product.price} USD each
                              </p>
                            </div>

                            {/* Qty selectors */}
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                onClick={() => updateQuantity(item.product.id, -1)}
                                className="h-6 w-6 rounded bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-slate-550 flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-bold font-mono w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, 1)}
                                className="h-6 w-6 rounded bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-slate-550 flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              
                              <button
                                onClick={() => removeFromCart(item.product.id)}
                                className="h-6 w-6 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded flex items-center justify-center cursor-pointer ml-1"
                                title="Remove item"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {checkoutStep === "form" && (
                  <form onSubmit={handlePlaceOrder} className="space-y-4 text-left">
                    <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest pb-2 border-b border-slate-100 dark:border-zinc-850">
                      Shipping & Payment Gateway
                    </h4>

                    {/* Inputs */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        className="w-full h-10 px-3 border border-slate-200 dark:border-zinc-800 bg-transparent rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-orange-500"
                        placeholder="John Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Email</label>
                        <input
                          type="email"
                          required
                          className="w-full h-10 px-3 border border-slate-200 dark:border-zinc-800 bg-transparent rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-orange-500"
                          placeholder="john@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Phone</label>
                        <input
                          type="tel"
                          required
                          className="w-full h-10 px-3 border border-slate-200 dark:border-zinc-800 bg-transparent rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-orange-500"
                          placeholder="(555) 123-4567"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Shipping Destination Address</label>
                      <input
                        type="text"
                        required
                        className="w-full h-10 px-3 border border-slate-200 dark:border-zinc-800 bg-transparent rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-orange-500"
                        placeholder="Suite 3A, Block-E, Road 14, Banani, Dhaka"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Order Notes (Optional)</label>
                      <input
                        type="text"
                        className="w-full h-10 px-3 border border-slate-200 dark:border-zinc-800 bg-transparent rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-orange-500"
                        placeholder="Deliver at evening..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>

                    {/* Payment methods list */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-2">Select Payment Method</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { value: "Credit Card", label: "Card Portal", icon: CreditCard },
                          { value: "Pay on Delivery", label: "Cash Delivery", icon: Ship },
                          { value: "Bkash", label: "bKash wallet", icon: Landmark },
                          { value: "Nagad", label: "Nagad wallet", icon: Landmark }
                        ].map((m) => {
                          const MIcon = m.icon;
                          const isSel = paymentMethod === m.value;
                          return (
                            <button
                              key={m.value}
                              type="button"
                              onClick={() => setPaymentMethod(m.value as any)}
                              className={`flex items-center gap-2 p-2.5 rounded-lg border text-3xs font-extrabold uppercase tracking-wide cursor-pointer text-left ${
                                isSel
                                  ? "border-orange-500 bg-orange-500/5 text-orange-500"
                                  : "border-slate-200 bg-slate-50 dark:border-zinc-800 dark:bg-zinc-850 text-slate-600 dark:text-zinc-300"
                              }`}
                            >
                              <MIcon className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">{m.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isPlacingOrder}
                      className="w-full h-11 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer mt-4 flex items-center justify-center gap-1.5 disabled:opacity-50"
                      id="btn-submit-checkout"
                    >
                      {isPlacingOrder ? (
                        <>
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          Processing Order fee...
                        </>
                      ) : (
                        <span>Confirm Place Order (${totalPrice} USD)</span>
                      )}
                    </button>
                  </form>
                )}

                {checkoutStep === "success" && placedOrder && (
                  <div className="text-center py-10 space-y-5">
                    <div className="h-16 w-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-tight">Order Placed Successfully!</h4>
                      <p className="text-xs text-slate-500 dark:text-zinc-400">Order Reference: {placedOrder.id}</p>
                    </div>

                    <div className="bg-slate-50 dark:bg-zinc-950 p-4 rounded-xl border border-slate-150 dark:border-zinc-850 text-left space-y-2.5 text-2xs">
                      <p className="flex justify-between">
                        <span className="text-slate-400">Products Ordered:</span>
                        <strong className="text-slate-900 dark:text-white truncate max-w-[200px]" title={placedOrder.productNames}>
                          {placedOrder.productNames}
                        </strong>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-slate-400">Paid Total:</span>
                        <strong className="text-emerald-500 font-mono text-xs">${placedOrder.totalAmount} USD</strong>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-slate-400">Payment Option:</span>
                        <strong className="text-slate-800 dark:text-white capitalize">{placedOrder.paymentMethod}</strong>
                      </p>
                      <p className="flex justify-between border-t border-slate-150/50 dark:border-zinc-800/50 pt-2 text-slate-450 dark:text-zinc-400">
                        <span>Recipient Member:</span>
                        <strong>{placedOrder.fullName}</strong>
                      </p>
                    </div>

                    <button
                      onClick={() => { setCheckoutStep("cart"); setIsCartOpen(false); }}
                      className="w-full h-11 bg-zinc-900 hover:bg-orange-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                    >
                      Return to Performance Shop
                    </button>
                  </div>
                )}

              </div>

              {/* Sidebar Footer checkout triggers */}
              {checkoutStep === "cart" && cart.length > 0 && (
                <div className="p-5 border-t border-slate-150 dark:border-zinc-850 bg-slate-50 dark:bg-zinc-950 flex flex-col gap-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs uppercase font-extrabold tracking-widest text-slate-400 block font-mono">Bag Total:</span>
                    <strong className="text-xl font-bold font-mono text-slate-900 dark:text-white">
                      ${totalPrice} USD
                    </strong>
                  </div>
                  
                  <button
                    onClick={triggerCheckoutForm}
                    className="w-full h-11 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center gap-1.5"
                    id="btn-checkout-form-trigger"
                  >
                    Proceed to Delivery Checkout
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
