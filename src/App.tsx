import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Trash2, 
  X, 
  Search, 
  Heart, 
  Home, 
  ChevronDown, 
  Star, 
  ShieldCheck, 
  Truck, 
  ThumbsUp, 
  Compass,
  Info,
  User,
  RefreshCcw
} from 'lucide-react';
import * as THREE from 'three';
import ProfileForm from './components/ProfileForm';

// Type declarations
interface CartItem {
  id: string;
  title: string;
  price: number;
  priceINR: number;
  qty: number;
}

interface Review {
  author: string;
  location: string;
  rating: number;
  comment: string;
}

interface OrderItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  priceINR: number;
  status: 'Delivered' | 'Returned';
  paymentMethod: 'Cash on Delivery (COD)';
  date: string;
}

interface Product {
  id: string;
  title: string;
  price: number;
  priceINR: number;
  description: string;
  category: 'tech' | 'useful' | 'kids';
  image: string;
  specs: string[];
  rating: number;
  badge?: string;
  cnOrigin: string;
  importEase: 'Smooth' | 'Easy' | 'Moderate' | 'BIS Required';
  customsDutyPercent: number;
  popularityIndia: string;
  reviews: Review[];
}

// 1. Concrete Products Database (China Ecosystem Hot Imports to India)
const PRODUCTS_DATABASE: Product[] = [
  {
    id: 'soundcore-pro',
    title: 'SoundCore Pro Spatial ANC Headphones',
    price: 149,
    priceINR: 12400,
    description: 'Immersive spatial sound engineered for quiet work and audiophiles. Features hybrid noise cancellation, dual micro-sensors, and pressure-free memory ear cups. High demand on tech forums.',
    category: 'tech',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNJH6d0R3o1Hwf7K213pvFaTOZsJ8M4rd7Mw06QRl5MslArvXDwYsvZlNnyRa-6Y5X7PAO8CC7li1lkTQNu5eqV7PO-1cO9kHXPrY-WjGcI9KaABBcS8tv742AcCX1SMgkjCi_sj3s8DtIOSwWGXgz0H7xIQFAtKZYjPt1Yqh0xy5lDo5NVwFscrheyChFa9N9zeIPnx6OiKtMPJfaynUOyLHz3VCw27MHNyxm6XV-Rk8VMYHWz5elsBmljS1K_X-d6qVyHSWyg0A',
    specs: ['Drivers: 40mm Bio-Cellulose Core', 'Dampening: Hybrid ANC up to 45dB', 'Battery Life: 55-Hour Playtime Runtime', 'Interface: Bluetooth 5.3 Multi-Connect'],
    rating: 4.9,
    badge: 'Trending Import',
    cnOrigin: 'Shenzhen Audio Lab',
    importEase: 'Smooth',
    customsDutyPercent: 10,
    popularityIndia: 'Extremely popular among Bangalore coders & remote workers',
    reviews: [
      { author: 'Rajesh Sharma', location: 'Bengaluru', rating: 5, comment: 'Immersive spatial ANC indeed works beautifully. ANC shuts out the traffic noise flawlessly.' },
      { author: 'Anjali Desai', location: 'Mumbai', rating: 4.8, comment: 'Very comfortable for continuous zoom call use. Highly recommended for remote workers.' }
    ]
  },
  {
    id: 'ocular-xr',
    title: 'Ocular Cinema VR Micro-OLED Headset',
    price: 599,
    priceINR: 49800,
    description: 'A pocket-sized 4K cinema projector for your eyes. Packs micro-OLED high-fidelity spatial lenses projecting a massive 120-inch digital field anywhere you lean back.',
    category: 'tech',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0oh3BDXY2n4M8ttog8Nc6Rk4jKqT9gf7j-SIBF_6W3CpunDtCERf_wyTlgWEs3-aZatTnZjr0gF7XTGF-Dkr7Wba7xS5ZFWWZ-Z_4PNHDO-VbvaRiRPoKxOCumR9BRJHOdKhm7McZy1snoCweCbU94qWmlxW1ZG-VyUScNPf3iH9PEmkvt-kFFonX8mkS7Bx8x-3JK5PaktsK0bQ_8b9Civf9-1jGD8ncUvP4OJX_DVZr8FSjV3_pnyglPh3Oa0NEjsAwnDli2oc',
    specs: ['Resolution: Dual Micro-OLED 4K Matrix', 'Optics: 110-Degree Spatial Field', 'Connectivity: Universal USB-C Display Link', 'Weight: Lightweight 125g Ergonomic Frame'],
    rating: 4.8,
    badge: 'Premium Find',
    cnOrigin: 'Dongguan AR Hub',
    importEase: 'Moderate',
    customsDutyPercent: 20,
    popularityIndia: 'Sought after by gaming enthusiasts in Pune, Mumbai & Gurugram',
    reviews: [
      { author: 'Karan Malhotra', location: 'Pune', rating: 4.8, comment: 'The micro-OLED density is wonderful. Connected with my MacBook immediately.' },
      { author: 'Siddharth Rao', location: 'Hyderabad', rating: 4.7, comment: 'Best theater headset for standard long travels, feels premium and weighs nothing!' }
    ]
  },
  {
    id: 'epomaker-keyboard',
    title: 'Epomaker Transparent Mechanical Keyboard',
    price: 109,
    priceINR: 9100,
    description: 'Stunning fully transparent hotswappable gaming/office deck. Pre-lubed linear switches offer a satisfying, non-distracting sound signature for typing circles.',
    category: 'tech',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjBUDAEV6sI0-TILPEcgRc_bE9cgqedx3hqOuSa13qeX3FY5kxdJgqLQYq9Ml-duHBoMvo3GJSDQte4f5HW6N9pVuGseHWxHQJm7iO3QBq6evD7u-KlxS3Ax_ynbwq6_rektKiNdgFfnvkPoVjfUqo-TrWe6TUEodME-nGv65AFv8UJ2fuAzcohc90HmpQoaGgkq2AHSQlvwU2ibvKlI6mMriAWtJrz27b4CH8kCfD1xQk7hKLDa1xzW-PQSZtp3ytLA6J0cm6um8',
    specs: ['Chassis: Polished Polycarbonate Structure', 'Switches: Pre-lubed Linear Silent Gears', 'Matrix: Tri-Mode (2.4Ghz/BT5/USB-C)', 'Layout: Tactile 75% Layout with Dial'],
    rating: 4.8,
    badge: 'Keyboard Cult',
    cnOrigin: 'Guangzhou Labs',
    importEase: 'Smooth',
    customsDutyPercent: 10,
    popularityIndia: 'High demand for custom office setups in Bangalore & Hyderabad',
    reviews: [
      { author: 'Meera Nair', location: 'Chennai', rating: 4.9, comment: 'Stunning crystalline keys! Out of the box linear keys feel extremely lubricated.' },
      { author: 'Vikram Grover', location: 'New Delhi', rating: 4.7, comment: 'Absolute typewriter bliss. The knob works great for system volume.' }
    ]
  },
  {
    id: 'anti-gravity-humidifier',
    title: 'Anti-Gravity Floating Droplet Humidifier',
    price: 39,
    priceINR: 3250,
    description: 'An enchanting optical illusion that coordinates water droplets to float upwards. Purifies dry workspace air silently while creating a calming cosmic desk view.',
    category: 'useful',
    image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?auto=format&fit=crop&q=80&w=400',
    specs: ['Mechanism: Reverse Optical Pulse Engine', 'Reservoir: 800ml Double Shield Tank', 'Noise Level: Active Dampened Sleep Safe <26dB', 'Safety: Heat-free Ultra-mist Shutdown Sensor'],
    rating: 4.9,
    badge: 'Viral Desk Tech',
    cnOrigin: 'Shenzhen Creative Zone',
    importEase: 'Smooth',
    customsDutyPercent: 10,
    popularityIndia: 'Highly viral on Indian tech Reels, heavily imported as home gifts',
    reviews: [
      { author: 'Nisha Sundaram', location: 'Bengaluru', rating: 5, comment: 'Looks enchanting on my desk, feels magical. Perfect humidity for winter months.' },
      { author: 'Rohan Gupta', location: 'Noida', rating: 4.8, comment: 'The optical water reverse pulse looks amazing. Sleek mist.' }
    ]
  },
  {
    id: 'mijia-inflator-2',
    title: 'Mijia Portable Electric Tire Compressor 2',
    price: 49,
    priceINR: 4100,
    description: 'The cult favorite compact multi-vehicle inflator. Quickly fills tyres of cars, sports bikes, and cycles in minutes with precision pressure stop settings.',
    category: 'useful',
    image: 'https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&q=80&w=400',
    specs: ['Pressure Range: 0.2 to 10.3 bar / 150 psi', 'Precision: ±1 psi Automatic Cutoff Sensor', 'Battery: 2000mAh Power Core Pack', 'Input: Interface USB Type-C High Power Feed'],
    rating: 4.9,
    badge: 'Must-Have Gear',
    cnOrigin: 'Xiaomi Youpin Platform',
    importEase: 'Easy',
    customsDutyPercent: 12,
    popularityIndia: 'The absolute #1 imported utility gadget by Indian road-trippers',
    reviews: [
      { author: 'Amit Saxena', location: 'Manali', rating: 4.9, comment: 'Lifesaver in high road trips! Extremely precise, solid build.' },
      { author: 'Divya Bhatia', location: 'Dehradun', rating: 4.9, comment: 'Automatic cutoff is accurate. Compact fits right in my scooters storage.' }
    ]
  },
  {
    id: 'heng-balance-lamp',
    title: 'Heng Balance Magnetic LED Lamp',
    price: 55,
    priceINR: 4600,
    description: 'A revolutionary designer table lamp activated by two hanging magnetic wooden spheres. Emits a smooth warm halo light ideal for cozy evening sessions.',
    category: 'useful',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=400',
    specs: ['Switching: Magnetic Levitation Switch', 'Lumen Array: 3000K Soft Warm LED Ring', 'Craft: Sustainable European Curved Beechwood', 'Anti-slip: Friction Bottom Base Weight Counter'],
    rating: 4.7,
    badge: 'RedDot Design Award',
    cnOrigin: 'Guangdong Design Alliance',
    importEase: 'Smooth',
    customsDutyPercent: 10,
    popularityIndia: 'WANTED for architectural study rooms in Mumbai, Bangalore & Chennai',
    reviews: [
      { author: 'Arjun Das', location: 'Kolkata', rating: 4.7, comment: 'A sculptural piece. Everyone who enters my workspace asks about the floating spheres.' },
      { author: 'Pooja Hegde', location: 'Mysore', rating: 4.7, comment: 'Provides a very warm, comforting ambiance for night book readings.' }
    ]
  },
  {
    id: 'mijia-lint-remover',
    title: 'Youpin Premium Micro-Arc Lint Shaver',
    price: 19,
    priceINR: 1580,
    description: 'A super-handy household gadget that instantly restores woolen sweaters, couches, and winter wear by cleanly removing lint without harming fabrics.',
    category: 'useful',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400',
    specs: ['Mesh: 0.35mm Honeycomb Steel Micro-Guard', 'Blades: 5-Blade Centrifugal Cyclone Rotor', 'Battery: USB Type-C 90-Minute Run Capacity', 'Debris: Removable See-Through Collection Box'],
    rating: 4.8,
    badge: 'Household Gold',
    cnOrigin: 'Xiaomi Youpin Platform',
    importEase: 'Smooth',
    customsDutyPercent: 10,
    popularityIndia: 'Highly sought after during winter months in Delhi, NCR, and Punjab',
    reviews: [
      { author: 'Sikhpreet Singh', location: 'Amritsar', rating: 4.8, comment: 'Extremely powerful fan and safety mesh. Completely shaved lint off my old wool jacket.' },
      { author: 'Garima Verma', location: 'Chandigarh', rating: 4.8, comment: 'Handy and rechargeable. Restored three of my cashmeres effortlessly.' }
    ]
  },
  {
    id: 'auto-thermal-mug',
    title: 'Youpin Smart Coaster Thermal Cup',
    price: 65,
    priceINR: 5400,
    description: 'Keep your coffee, tea or mocha at the precise degrees of heat you love. Includes an active heating coaster base and double insulated food-safe steel body.',
    category: 'useful',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUF19mZ51Ono8Zsfo96MKXNyczEm3iEojkRWvFqVMffn2k4b_d4nQqKYRmu9gndrwX88UrpZv1yHDk1hPtHZmEJsfegvPcsI0FIyu2rWSTVs3nuEkbW3cquc9cxITtYcsyBTUt7vjh9tRC0-CkIHRgTvHgg-ORcmSEug-S6sDcjGEAR5ga9J_7g9FwObSDinKIR7yoCIM0QzGzkgNuubtmWyOFc9g3-8mSsjlwrXwietNJvLqHgLkfhPdBkvJ24j7k03wxJ_Tng6Y',
    specs: ['Thermostat: 120°F to 145°F Stepless Dial', 'Vessel: 14oz Food-Grade Double Steel', 'Powerbase: Active Induction Charging Coaster', 'Protection: IPX7 Certified Double Safe Water-Shield'],
    rating: 4.8,
    badge: 'Best-Seller',
    cnOrigin: 'Xiaomi Youpin Platform',
    importEase: 'Easy',
    customsDutyPercent: 10,
    popularityIndia: 'Essential desktop luxury for developers working corporate night shifts',
    reviews: [
      { author: 'Kunal Kapoor', location: 'Gurugram', rating: 4.9, comment: 'Finally my tea remains consistently hot. The induction coaster charges my phone too!' },
      { author: 'Shreya Iyer', location: 'Kochi', rating: 4.7, comment: 'Exceptional build, completely leak-proof and solid steel.' }
    ]
  },
  {
    id: 'mitu-coding-robot',
    title: 'Mitu Kids Smart Assembly Robotics Kit',
    price: 85,
    priceINR: 7100,
    description: 'A heavy-duty magnetic brick building kit that introduces toddlers and kids to block code, robotic gearboxes, and obstacle navigation sensors.',
    category: 'kids',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEu7Yn_K38N7_yH_M77UqI6A_wT84YV_ZJ2X0XbM7N86Y_Vn6X-UvPn99L85X6Z-tL',
    specs: ['Bricks: 220 Heavy Magnetic Poly Bricks', 'On-board MCU: Smart ARM Dual-Core Microchip', 'App Link: Drag-and-Drop Scratch Coding Matrix', 'Ages: 6 to 14 Years Guided Block Manual'],
    rating: 4.9,
    badge: 'Edu-Tech Icon',
    cnOrigin: 'Xiaomi Kids Division',
    importEase: 'BIS Required',
    customsDutyPercent: 15,
    popularityIndia: 'Highly requested STEM toy model for coding schools across Pune & Gurgaon',
    reviews: [
      { author: 'Nidhi Tyagi', location: 'Noida', rating: 5, comment: 'The magnetic click blocks are highly satisfying. Teaches logic and gears flawlessly.' },
      { author: 'Dr. Vivek Swamy', location: 'Bengaluru', rating: 4.8, comment: 'No complex screws. Safe, clean plastic and high educational value.' }
    ]
  },
  {
    id: 'children-sketchpad',
    title: 'Smart Slate Kids Rainbow Digital Pad',
    price: 49,
    priceINR: 4100,
    description: 'An eye-safe, dust-free interactive scribble slate. Writes with high-precision pressure, wipes dry instantly with a tactile single action home key.',
    category: 'kids',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIu7Yn_K38N7_yH_M77UqI6A_wT84YV_ZJ2X0XbM7N86Y_Vn6X-UvPn99L85X6Z-tL',
    specs: ['Screen Specs: 11.5-inch Low-Reflect Clear LCD', 'Safety: Zero Emission Low Blue Spectrum', 'Pen: Stylus High Friction Touch Pen', 'Lock: Safety Prevent-Accidental-Delete Switch'],
    rating: 4.7,
    cnOrigin: 'Shenzhen Toy Alliance',
    importEase: 'Easy',
    customsDutyPercent: 10,
    popularityIndia: 'Favorite drawing companion for children during long trains & flights',
    reviews: [
      { author: 'Jasleen Kaur', location: 'Ludhiana', rating: 4.7, comment: 'Lightweight and clean. Saves paper and pencil dust completely!' },
      { author: 'Tanya Sen', location: 'Guwahati', rating: 4.7, comment: 'My son loves drawing on it during standard car travels. Tactile clear button is nice.' }
    ]
  },
  {
    id: 'galaxy-star-projector',
    title: 'Nebula Constellation Magnetic Projector',
    price: 45,
    priceINR: 3750,
    description: 'Cast beautiful cosmos clouds right on your ceiling. Comes with magnetic head orientation, multi-spectrum LED cycles, and intelligent auto slumber hours.',
    category: 'kids',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMu7Yn_K38N7_yH_M77UqI6A_wT84YV_ZJ2X0XbM7N86Y_Vn6X-UvPn99L85X6Z-tL',
    specs: ['Modes: 7 Organic Color Cosmos Matrices', 'Optics: High Definition Glass Lens', 'Timer: 45m and 90m Automatic Sleep Trigger', 'Remote: Wireless Infrared Controller Board'],
    rating: 4.8,
    badge: 'Cozy Living',
    cnOrigin: 'Dongguan Optics Zone',
    importEase: 'Smooth',
    customsDutyPercent: 10,
    popularityIndia: 'Top choice for newborn nurseries and calming spaces in NCR',
    reviews: [
      { author: 'Sonal Mittal', location: 'Faridabad', rating: 4.8, comment: 'Transformed my toddlers bedroom into a nebula! Sleep timer takes away the worry.' },
      { author: 'Aditya Roy', location: 'Secunderabad', rating: 4.8, comment: 'Highly beautiful aurora clouds. Smooth magnetic rotational head build.' }
    ]
  },
  {
    id: 'cyberpunk-prism-power',
    title: 'Cyberpunk OLED Transparent 100W Power Bank',
    price: 79,
    priceINR: 6500,
    description: 'A pocket-sized heavy duty transparent power hub with visual internal structural components, dual IPS digital display, and multi-protocol direct protocol power delivery.',
    category: 'tech',
    image: 'https://images.unsplash.com/photo-1624996379697-f01d168b1a52?auto=format&fit=crop&q=80&w=400',
    specs: ['Capacity: 20,000mAh Battery Cube', 'Max Wattage: 100W PD Bidirectional Flow', 'Screen: Built-in 1.3-inch OLED Status Panel', 'Safety: Multi-Layer Thermostat Protection Chip'],
    rating: 4.8,
    badge: 'EDC Essential',
    cnOrigin: 'Shenzhen Cyberpunk Lab',
    importEase: 'Easy',
    customsDutyPercent: 12,
    popularityIndia: 'A must-have everyday carry for tech vloggers in Mumbai and Gurugram',
    reviews: [
      { author: 'Vikram Sethi', location: 'Gurugram', rating: 4.9, comment: 'Pumping full 100W directly into my MacBook Pro on road! The display analytics are mindblowing.' },
      { author: 'Sneha Rao', location: 'Hyderabad', rating: 4.7, comment: 'Solid industrial aesthetic. Love looking at the gold-plated relays and transistors through the chassis.' }
    ]
  },
  {
    id: 'maglev-moon-glowing',
    title: 'Aura Maglev Levitating Glowing Moon Lamp',
    price: 89,
    priceINR: 7400,
    description: 'A miniature levitating lunar globe that hovers and spins smoothly in mid-air above its electromagnetic dark oak wood base. Glows warm lunar-white.',
    category: 'useful',
    image: 'https://images.unsplash.com/photo-1540200049848-d9813ea0e120?auto=format&fit=crop&q=80&w=400',
    specs: ['Tech: Automatic Magnetic Suspended Rotator', 'Surface: 3D-Printed High Fidelity Lunar Topography', 'Modes: Easy Touch Warm / Cool White Glows', 'Elevation: 15mm-20mm Levitation Gap Height'],
    rating: 4.9,
    badge: 'Artisan Decor',
    cnOrigin: 'Dongguan Craft Union',
    importEase: 'Smooth',
    customsDutyPercent: 10,
    popularityIndia: 'Very popular gift item among workspace designers in Bangalore and Chandigarh',
    reviews: [
      { author: 'Preeti Sharma', location: 'Noida', rating: 5, comment: 'Suspended in mid-air and lights up without wires! It feels like genuine futuristic magic on my bedside.' },
      { author: 'Manish Pal', location: 'Chennai', rating: 4.8, comment: 'The lunar texture is exact. Very calming rotation, works flawlessly.' }
    ]
  },
  {
    id: 'smart-scan-pen',
    title: 'Mitu Smart OCR Instant Translation Pen',
    price: 99,
    priceINR: 8200,
    description: 'An advanced smart optical pen that translates printed or digital text in seconds. Great for kids, college students, and readers studying multiple languages.',
    category: 'kids',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&q=80&w=400',
    specs: ['Scanner: High-Precision 120 FPS OCR Optical Lens', 'Languages: Realtime translation of 112+ languages', 'Audio: High fidelity speaker with TTS support', 'Dictation: Built-in dual Mic for speech recorder'],
    rating: 4.8,
    badge: 'Student Choice',
    cnOrigin: 'Shenzhen Educational Hub',
    importEase: 'Smooth',
    customsDutyPercent: 10,
    popularityIndia: 'In high demand by international students & corporate readers in Delhi and Pune',
    reviews: [
      { author: 'Deepak Saxena', location: 'Pune', rating: 4.8, comment: 'Scans straight off thick books and outputs correct English audio in seconds. Absolutely helps my children learn pronunciation.' },
      { author: 'Ridhima Gupta', location: 'Jaipur', rating: 4.8, comment: 'Very crisp text scanner. Battery survives for weeks of casual bookmark-scanning.' }
    ]
  },
  {
    id: 'smart-soil-sensor',
    title: 'FloraLink Wireless Bluetooth Plant Telemetry Sensor',
    price: 25,
    priceINR: 2100,
    description: 'Unlocks the secrets of your garden. Insert this compact waterproof sensor into the soil of any houseplant to monitor water moisture, fertilizer NPK ratio, temperature, and light levels in real time.',
    category: 'useful',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=400',
    specs: ['Sensors: Copper Nitrate Soil Salt Probe, Light Lux Sensor', 'Battery: 365-Day Ultra Low Power Cell (CR2032)', 'Casing: IP5 waterproof sealed design', 'App Link: Bluetooth 5.0 Global Plant Catalog'],
    rating: 4.7,
    badge: 'Eco Smart',
    cnOrigin: 'Hefei Smart Agriculture Platform',
    importEase: 'Easy',
    customsDutyPercent: 10,
    popularityIndia: 'Beloved by urban terrace gardener groups across Mumbai, Delhi, and Bangalore',
    reviews: [
      { author: 'Malini Iyer', location: 'Bengaluru', rating: 4.7, comment: 'My expensive Monstera plant was dying from overwatering, but this sensor instantly corrected my schedule! A lifesaver for plant lovers.' },
      { author: 'Abhinav Tyagi', location: 'Kolkata', rating: 4.7, comment: 'Syncs easily with the application. Shows soil mineral level clearly. Recommended.' }
    ]
  }
];

export default function App() {
  // Global Retail States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedItems, setSavedItems] = useState<string[]>([]); // Saved Product IDs
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'tech' | 'useful' | 'kids'>('all');
  
  // Panel Toggling
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);

  // Indian Buyer Specific States
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [pincode, setPincode] = useState('110001'); // default: New Delhi
  const [customsActiveProduct, setCustomsActiveProduct] = useState<Product>(PRODUCTS_DATABASE[0]);

  // Decorative three calculations
  const canvasRef = useRef<HTMLDivElement>(null);

  // User Profile States
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Gurudev',
    email: 'gurudevgurudev762@gmail.com',
    address: '12, MG Road, Ashok Nagar',
    pincode: '560001',
    phone: '+91 98765 43210'
  });

  // Placed Orders (For Cash on Delivery and Return workflows)
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);

  // Load persistent user data and order history
  useEffect(() => {
    const savedProfile = localStorage.getItem('techmart_user_profile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfile(parsed);
        if (parsed.pincode) {
          setPincode(parsed.pincode);
        }
      } catch (e) {
        console.error('Error parsing saved profile', e);
      }
    } else {
      // Save initial defaults
      localStorage.setItem('techmart_user_profile', JSON.stringify(profile));
    }

    const savedOrders = localStorage.getItem('techmart_completed_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error('Error parsing saved orders', e);
      }
    }
  }, []);

  const handleSaveProfile = (updatedProfile: typeof profile) => {
    setProfile(updatedProfile);
    localStorage.setItem('techmart_user_profile', JSON.stringify(updatedProfile));
    if (updatedProfile.pincode) {
      setPincode(updatedProfile.pincode);
    }
    setIsProfileOpen(false);
    alert('✅ Your delivery profile has been saved permanently!');
  };

  const handlePlaceOrderCOD = (product: Product) => {
    const newOrder: OrderItem = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      productId: product.id,
      title: product.title,
      price: product.price,
      priceINR: product.priceINR,
      status: 'Delivered', // Marked as Delivered so they got the product immediately for simulation
      paymentMethod: 'Cash on Delivery (COD)',
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('techmart_completed_orders', JSON.stringify(updatedOrders));
    setCheckoutProduct(null);
    setIsCartOpen(false); // Close cart on successful fast COD checkout
    alert(`🎉 Purchase Confirmed!\n\nYour Cash on Delivery (COD) order for "${product.title}" has been placed successfully!\n\nCustomer: ${profile.name}\nDelivery Address: ${profile.address}, PIN: ${profile.pincode}\nPhone: ${profile.phone}\n\nPay securely only when the package arrives at your door!`);
  };

  const handleReturnOrder = (orderId: string) => {
    const updatedOrders = orders.map(o => o.id === orderId ? { ...o, status: 'Returned' as const } : o);
    setOrders(updatedOrders);
    localStorage.setItem('techmart_completed_orders', JSON.stringify(updatedOrders));
    alert('🔄 Return Policy Initiated!\n\nAn executive from India import desk will be dispatched to pick up the product from your address:\n\n' + profile.address + '\n\nVerification code sent to your mobile. Quick refund processed on pickup.');
  };

  // Search filtering logic
  const filteredProducts = PRODUCTS_DATABASE.filter(product => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = product.title.toLowerCase().includes(query) || 
                          product.description.toLowerCase().includes(query) ||
                          product.category.toLowerCase().includes(query) ||
                          product.cnOrigin.toLowerCase().includes(query);
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Three JS ambient orbit background effect
  useEffect(() => {
    if (!canvasRef.current) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 100);
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    canvasRef.current.appendChild(renderer.domElement);

    // Light core ring geometry
    const geometry = new THREE.TorusGeometry(8, 0.25, 10, 80);
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x3b82f6, 
      wireframe: true, 
      transparent: true, 
      opacity: 0.12 
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Soft falling stars
    const starsCount = 120;
    const starGeoms = new THREE.BufferGeometry();
    const coords = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      coords[i] = (Math.random() - 0.5) * 35;
      coords[i+1] = (Math.random() - 0.5) * 35;
      coords[i+2] = (Math.random() - 0.5) * 35;
    }
    starGeoms.setAttribute('position', new THREE.BufferAttribute(coords, 3));
    const starMaterial = new THREE.PointsMaterial({ size: 0.08, color: 0xffffff, transparent: true, opacity: 0.2 });
    const stars = new THREE.Points(starGeoms, starMaterial);
    scene.add(stars);

    let frameId: number;
    let clock = new THREE.Clock();

    const renderLoop = () => {
      frameId = requestAnimationFrame(renderLoop);
      const elapsed = clock.getElapsedTime();

      mesh.rotation.x = elapsed * 0.15;
      mesh.rotation.y = elapsed * 0.25;

      const positionAttr = starGeoms.getAttribute('position') as THREE.BufferAttribute;
      const pos = positionAttr.array as Float32Array;
      for (let i = 1; i < pos.length; i += 3) {
        pos[i] -= 0.015;
        if (pos[i] < -18) pos[i] = 18;
      }
      positionAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    renderLoop();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && canvasRef.current) {
        renderer.dispose();
        while (canvasRef.current.firstChild) {
          canvasRef.current.removeChild(canvasRef.current.firstChild);
        }
      }
    };
  }, []);

  // Cart operations
  const handleAddToCart = (id: string, title: string, price: number, priceINR: number) => {
    setCart(prev => {
      const match = prev.find(item => item.id === id);
      if (match) {
        return prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id, title, price, priceINR, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const computeCartTotal = () => {
    return cart.reduce((add, item) => add + (item.price * item.qty), 0);
  };

  const computeCartTotalINR = () => {
    return cart.reduce((add, item) => add + (item.priceINR * item.qty), 0);
  };

  // Toggle saving
  const handleToggleSave = (id: string) => {
    setSavedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  // Scroll and filter triggers
  const executeFilterScroll = (cat: 'all' | 'tech' | 'useful' | 'kids') => {
    setActiveCategory(cat);
    setCategoryMenuOpen(false);
    const target = document.getElementById('catalog-arena');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#020205] text-white selection:bg-blue-500 selection:text-white min-h-screen relative font-sans overflow-x-hidden pb-24">
      <div className="bg-grain" />

      {/* Decorative Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {/* Glowing canvas decoration */}
      <div ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />

      {/* Header element */}
      <header className="fixed top-0 left-0 w-full z-40 bg-[#020205]/65 backdrop-blur-md border-b border-b-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center shadow-lg shadow-blue-500/10">
              <div className="w-4.5 h-4.5 bg-black rounded-sm flex items-center justify-center">
                <span className="text-[9px] font-bold text-blue-400 font-mono">IN</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight leading-none text-white">
                TECH<span className="text-blue-500 font-normal">MART</span>
              </span>
              <span className="text-[8px] font-mono tracking-widest text-[#00aaff] font-bold uppercase mt-1">CN-IN GATEWAY DESK</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-bold tracking-widest text-white/50 uppercase">
            <a className="hover:text-blue-400 transition-colors" href="#hero">HOME</a>
            <a className="hover:text-blue-400 transition-colors" href="#import-desk-arena">INDIA CUSTOMS DESK</a>
            <a className="hover:text-blue-400 transition-colors" href="#catalog-arena">ALL PRODUCTS</a>
            <a className="hover:text-blue-400 transition-colors" href="#quality-standards">QC STANDARDS</a>
            <a className="hover:text-blue-400 transition-colors" href="#service-verdicts">REVIEWS</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Inline Currency switcher */}
            <div className="flex bg-white/5 border border-white/10 rounded-full p-0.5 text-[10px] font-mono">
              <button 
                onClick={() => setCurrency('INR')}
                className={`px-3 py-1 rounded-full transition-all font-bold ${currency === 'INR' ? 'bg-blue-500 text-white shadow-md shadow-blue-500/25' : 'text-white/50 hover:text-white'}`}
                title="Convert all prices to Indian Rupees"
              >
                ₹ INR
              </button>
              <button 
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-full transition-all font-bold ${currency === 'USD' ? 'bg-blue-500 text-white shadow-md shadow-blue-500/25' : 'text-white/50 hover:text-white'}`}
                title="Convert all prices to US Dollars"
              >
                $ USD
              </button>
            </div>

            <button 
              className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 hover:bg-white/10 active-scale text-xs rounded-full cursor-pointer font-bold transition-all"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="w-4 h-4 text-blue-400" />
              <span className="hidden sm:inline">CART</span>
              <span className="bg-blue-500 text-white rounded-full px-2 py-0.5 text-[9px] font-mono">{cart.length}</span>
            </button>

            {/* Profile Action button */}
            <button 
              className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/25 px-4 py-2 hover:bg-blue-400/20 active-scale text-xs rounded-full cursor-pointer font-bold transition-all text-blue-300"
              onClick={() => setIsProfileOpen(true)}
              id="header-profile-btn"
              title="View your verified registered address profile"
            >
              <User className="w-4 h-4 text-blue-400" />
              <span>{profile.name ? profile.name.split(' ')[0].toUpperCase() : 'LOGIN'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Home section */}
      <section className="min-h-screen pt-36 pb-16 flex items-center px-6 max-w-7xl mx-auto" id="hero">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full relative z-10">
          <div className="flex flex-col gap-6 text-left">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-blue-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping" /> Premium Day-to-Day Essentials
            </span>
            <h1 className="text-5xl sm:text-[90px] font-bold leading-[0.95] tracking-tighter uppercase gradient-text">
              SMART DEVICE<br/><span className="text-white">EVOLUTION.</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-400 font-light max-w-lg leading-relaxed">
              We curate a refined selection of high-end consumer hardware, everyday helpers, and creative kids gadgets designed for smart modern living. Uncompromising quality. Clean utility.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#catalog-arena" 
                className="px-8 py-4 bg-white text-black font-semibold text-xs tracking-widest uppercase hover:bg-blue-105 active-scale transition-all"
              >
                BROWSE PRODUCTS
              </a>
              <a 
                href="#about-section" 
                className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-semibold tracking-widest uppercase active-scale transition-all"
              >
                OUR ESSENCE
              </a>
            </div>
          </div>

          <div className="relative flex justify-center items-center h-[350px] lg:h-[500px]">
            <img 
              alt="Feature SoundCore Headset" 
              className="max-h-[90%] object-contain drop-shadow-[0_25px_60px_rgba(30,58,138,0.4)] animate-float"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNJH6d0R3o1Hwf7K213pvFaTOZsJ8M4rd7Mw06QRl5MslArvXDwYsvZlNnyRa-6Y5X7PAO8CC7li1lkTQNu5eqV7PO-1cO9kHXPrY-WjGcI9KaABBcS8tv742AcCX1SMgkjCi_sj3s8DtIOSwWGXgz0H7xIQFAtKZYjPt1Yqh0xy5lDo5NVwFscrheyChFa9N9zeIPnx6OiKtMPJfaynUOyLHz3VCw27MHNyxm6XV-Rk8VMYHWz5elsBmljS1K_X-d6qVyHSWyg0A"
            />
            {/* Hero floating visual */}
          </div>
        </div>
      </section>

      {/* 4. India Import Customs, Logistics & Duty Explorer Gateway */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5 relative z-10" id="import-desk-arena">
        <div className="absolute top-0 left-12 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="flex flex-col items-center mb-14 gap-3 text-center">
          <div className="flex items-center space-x-3 justify-center">
            <div className="w-10 h-[1px] bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">INDIA GATEWAY DESK</span>
            <div className="w-10 h-[1px] bg-blue-500" />
          </div>
          <h2 className="text-3xl sm:text-[45px] font-extrabold tracking-tight text-white uppercase">INDIAN BUYER IMPORT & PATHWAY PORTAL</h2>
          <p className="text-sm text-gray-500 font-light mt-2 max-w-2xl leading-relaxed">
            Interested in high-quality gadgets and smart accessories that exist in the China market? Use our integrated tool to estimate customs tariffs, pathways, and courier clearances directly to India.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Column 1: Pincode Delivery Routing & Logistic Pathway */}
          <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between bg-[#04040a]/50 shadow-xl">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm font-mono tracking-wider text-blue-400 font-bold uppercase">PATHWAY ESTIMATOR</h3>
                  <h4 className="text-lg font-bold text-white uppercase leading-none">Pincode Logistics</h4>
                </div>
              </div>
              
              <p className="text-xs text-white/60 leading-relaxed mb-6 font-light">
                Calculate live transit tracks from our logistics warehouses in <strong className="text-white">Shenzhen (SZX)</strong> or <strong className="text-white">Hong Kong (HKG)</strong> directly to any doorstep in India.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1.5 font-bold">Enter Indian Pin-Code</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      placeholder="e.g. 110001 or 560001"
                      className="w-full bg-white/5 border border-white/10 focus:border-blue-500 rounded-lg px-4 py-3 text-xs text-white font-mono placeholder:text-white/20 focus:outline-none transition-all"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-mono text-blue-400 uppercase font-bold bg-blue-500/10 px-2 py-0.5 rounded">
                      INDIA
                    </span>
                  </div>
                </div>

                {/* Logistics Route calculation output */}
                <div className="bg-[#020205] border border-white/5 rounded-xl p-4.5 space-y-3 font-mono text-[11px]">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40">AIR PORT OF ORIGIN</span>
                    <span className="text-white font-bold">SZX (Shenzhen Baoan Int'l)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40">DESTINATION METRO</span>
                    <span className="text-blue-400 font-bold uppercase">
                      {pincode.startsWith('1') || pincode.startsWith('2') || pincode.startsWith('3') ? 'DELHI GATEWAY (DEL)' :
                       pincode.startsWith('4') ? 'MUMBAI GATEWAY (BOM)' :
                       pincode.startsWith('5') || pincode.startsWith('6') ? 'BANGALORE PORT (BLR)' :
                       pincode.startsWith('7') || pincode.startsWith('8') ? 'KOLKATA RECEPTACLE (CCU)' :
                       'BOMBAY PORT SECURE (BOM)'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40">EST. TRANSIT SPEED</span>
                    <span className="text-white font-bold">
                      {pincode.startsWith('1') || pincode.startsWith('2') || pincode.startsWith('3') ? '6-8 Business Days' :
                       pincode.startsWith('4') ? '5-7 Business Days' :
                       pincode.startsWith('5') || pincode.startsWith('6') ? '4-6 Business Days' :
                       pincode.startsWith('7') || pincode.startsWith('8') ? '7-9 Business Days' :
                       '5-8 Business Days'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">PREFERRED COURIER</span>
                    <span className="text-[#00ffaa] font-bold">DHL / Aramex Express (Duty Paid)</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-2 items-center text-[10px] font-mono text-white/30 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Customs clearing channels active
            </div>
          </div>
          
          {/* Column 2: Live Customs Duty Tariff Estimator */}
          <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between bg-[#04040a]/50 shadow-xl">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm font-mono tracking-wider text-blue-400 font-bold uppercase">TARIFF MAPPING</h3>
                  <h4 className="text-lg font-bold text-white uppercase leading-none">India Duty Calculator</h4>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1.5 font-bold">Select China Market Gadget</label>
                  <select 
                    value={customsActiveProduct.id}
                    onChange={(e) => {
                      const match = PRODUCTS_DATABASE.find(p => p.id === e.target.value);
                      if (match) setCustomsActiveProduct(match);
                    }}
                    className="w-full bg-[#020205] border border-white/10 focus:border-blue-500 rounded-lg p-3 text-xs text-white uppercase focus:outline-none font-mono cursor-pointer"
                  >
                    {PRODUCTS_DATABASE.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({currency === 'INR' ? `₹${p.priceINR.toLocaleString()}` : `$${p.price} USD`})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2 bg-[#020205]/80 border border-white/5 rounded-xl p-4.5 font-mono text-xs">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40">FOB EXCHANGE VALUE</span>
                    <span className="text-white">
                      {currency === 'INR' ? `₹${customsActiveProduct.priceINR.toLocaleString()}` : `$${customsActiveProduct.price} USD`}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40">BASIC INDIAN DUTY ({customsActiveProduct.customsDutyPercent}%)</span>
                    <span className="text-white">
                      {currency === 'INR' ? `₹${Math.round(customsActiveProduct.priceINR * (customsActiveProduct.customsDutyPercent / 100)).toLocaleString()}` : `$${Math.round(customsActiveProduct.price * (customsActiveProduct.customsDutyPercent / 100))} USD`}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40">IGST & CLR SURCH. (3%)</span>
                    <span className="text-white">
                      {currency === 'INR' ? `₹${Math.round(customsActiveProduct.priceINR * 0.03).toLocaleString()}` : `$${Math.round(customsActiveProduct.price * 0.03)} USD`}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40">METRO DELIVERY FEE</span>
                    <span className="text-[#00ffaa]">FREE COURIER</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-blue-400 font-bold">TOTAL DOMESTIC COST</span>
                    <span className="text-blue-400 font-bold">
                      {currency === 'INR' ? `₹${Math.round(customsActiveProduct.priceINR * (1 + customsActiveProduct.customsDutyPercent / 100 + 0.03)).toLocaleString()}` : `$${Math.round(customsActiveProduct.price * (1 + customsActiveProduct.customsDutyPercent / 100 + 0.03))} USD`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-between items-center bg-blue-500/5 border border-blue-500/10 p-3 rounded">
              <span className="text-[10px] font-mono text-white/50">Willing to buy?</span>
              <button 
                onClick={() => handleAddToCart(customsActiveProduct.id, customsActiveProduct.title, customsActiveProduct.price, customsActiveProduct.priceINR)}
                className="bg-white hover:bg-neutral-200 text-black px-3.5 py-1.5 text-[10px] font-bold uppercase rounded font-mono transition-all cursor-pointer"
              >
                Add To Cart
              </button>
            </div>
          </div>
          
          {/* Column 3: Indian Regulatory Compliance and Shipping Notice */}
          <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between bg-[#04040a]/50 shadow-xl">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm font-mono tracking-wider text-blue-400 font-bold uppercase">IMPORT CLEARANCES</h3>
                  <h4 className="text-lg font-bold text-white uppercase leading-none">Indian Regulations</h4>
                </div>
              </div>
              
              <ul className="space-y-4 text-xs text-white/70 font-light leading-relaxed">
                <li className="flex gap-2.5 items-start">
                  <span className="text-blue-400 mt-1">✔</span>
                  <div>
                    <strong className="text-white font-semibold">BIS Standard Certified:</strong> Electronic goods such as smart keypads, headphones, and humidifiers flow through standard simplified clearance easily.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="text-blue-400 mt-1">✔</span>
                  <div>
                    <strong className="text-white font-semibold">No Hidden Charges:</strong> All basic customs clearance tariffs are pre-calculated. We collect clearance pre-payments to assure 100% zero payment demands at standard doorstep arrival.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="text-blue-400 mt-1">✔</span>
                  <div>
                    <strong className="text-white font-semibold">Trackable Logistic Air Logs:</strong> High-priority air waybill codes are issued within 24 hours of checkout. Detailed tracking updates map every border checkpoint.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="text-blue-400 mt-1">✔</span>
                  <div>
                    <strong className="text-white font-semibold">Kids Toy Safety Protocols:</strong> Educational STEM robots undergo custom certified toxic-free plastic checking according to rigorous Indian standards.
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/5 text-[9px] font-mono text-white/30 uppercase tracking-widest text-center">
              SECURE DOORSTEP LOGISTICS COOPERATION // 2026 SERVICES
            </div>
          </div>
          
        </div>
      </section>

      {/* Top Search & Category Selectors Banner */}
      <section className="py-12 px-6 max-w-7xl mx-auto border-t border-white/5 bg-[#040409]/30 rounded-3xl" id="search-banner">
        <div className="max-w-3xl mx-auto flex flex-col gap-6 text-center">
          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white/90">
            What are you looking for today?
          </h2>
          {/* 2. Top-of-Page Search Tool */}
          <div className="relative shadow-2xl rounded-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5 pointer-events-none" />
            <input 
              type="text"
              placeholder="Search gadgets, thermal mugs, STEM robot kits, custom keypads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-blue-500 rounded-full py-4.5 pl-14 pr-12 text-sm text-white focus:outline-none transition-all placeholder:text-white/30"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            <span className="text-xs text-white/40 self-center">Quick tags:</span>
            {['all', 'tech', 'useful', 'kids'].map(tag => (
              <button
                key={tag}
                onClick={() => setActiveCategory(tag as any)}
                className={`px-3.5 py-1.5 text-xs uppercase font-mono tracking-wider transition-all rounded-full ${activeCategory === tag ? 'bg-blue-500 text-white font-bold' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
              >
                {tag === 'all' ? 'All Needs' : tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Catalog Showroom Arena */}
      <section className="py-24 px-6 max-w-7xl mx-auto" id="catalog-arena">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-8 mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-[1px] bg-blue-500" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">ACTIVE HANDPICKED CATALOG</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase">
              {activeCategory === 'all' ? 'Everyday Needs & Tech' : `${activeCategory} products`}
            </h2>
          </div>
          
          {/* Quick toggle category pills */}
          <div className="flex flex-wrap gap-2.5">
            <button 
              className={`py-2 px-5 text-[11px] font-bold tracking-widest uppercase transition-all ${activeCategory === 'all' ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'}`}
              onClick={() => setActiveCategory('all')}
            >
              All Items
            </button>
            <button 
              className={`py-2 px-5 text-[11px] font-bold tracking-widest uppercase transition-all ${activeCategory === 'tech' ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'}`}
              onClick={() => setActiveCategory('tech')}
            >
              Core Tech
            </button>
            <button 
              className={`py-2 px-5 text-[11px] font-bold tracking-widest uppercase transition-all ${activeCategory === 'useful' ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'}`}
              onClick={() => setActiveCategory('useful')}
            >
              Useful Gadgets
            </button>
            <button 
              className={`py-2 px-5 text-[11px] font-bold tracking-widest uppercase transition-all ${activeCategory === 'kids' ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'}`}
              onClick={() => setActiveCategory('kids')}
            >
              For Kids
            </button>
          </div>
        </div>

        {/* Dynamic products presentation list */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 glass rounded-3xl border border-white/5 font-mono text-white/40 space-y-3">
            <Info className="w-10 h-10 mx-auto text-blue-400" />
            <p className="uppercase text-sm font-bold">No products matched current search query</p>
            <p className="text-xs text-white/20">Try clearing details or click some different core category tags.</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-4 px-6 py-2.5 bg-white text-black text-xs uppercase font-bold hover:bg-neutral-200"
            >
              Reset Search Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => {
              const isSaved = savedItems.includes(product.id);
              return (
                <div 
                  key={product.id} 
                  className="glass-panel p-6 rounded-2xl flex flex-col justify-between relative group hover:border-blue-500/30 overflow-hidden bg-[#04040a]/40 shadow-xl"
                >
                  {/* Badge & Favorite toggle */}
                  <div className="flex justify-between items-center mb-4 z-10">
                    <span className="text-[9px] font-mono tracking-widest text-[#00aaff] bg-[#00aaff]/10 px-3 py-1 uppercase rounded-sm font-bold">
                      {product.badge || `${product.category} product`}
                    </span>
                    <button
                      onClick={() => handleToggleSave(product.id)}
                      className={`p-2 rounded-full border transition-all cursor-pointer ${isSaved ? 'bg-pink-500/10 border-pink-500/40 text-pink-400' : 'bg-white/5 border-white/10 text-white/40 hover:text-white'}`}
                      title={isSaved ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart className="w-3.5 h-3.5 fill-current stroke-[1.5]" />
                    </button>
                  </div>

                  {/* Image product wrapper */}
                  <div className="h-44 w-full flex items-center justify-center relative mb-4">
                    <img 
                      alt={product.title}
                      className="max-h-full max-w-[80%] object-contain group-hover:scale-105 transition-transform duration-500 pointer-events-none" 
                      src={product.image}
                    />
                  </div>

                  {/* Body elements */}
                  <div className="flex flex-col gap-2.5 z-10">
                    <div className="flex flex-col">
                      <h3 className="text-base font-extrabold tracking-tight text-white group-hover:text-blue-400 transition-colors uppercase leading-tight">
                        {product.title}
                      </h3>
                      {/* China Marketplace Origin Origin */}
                      <span className="text-[10px] font-mono text-white/40 mt-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Origin: {product.cnOrigin}
                      </span>
                    </div>
                    
                    {/* Primary description under layout actions */}

                    {/* India specific details */}
                    <div className="bg-white/5 border border-white/5 p-2 rounded-lg font-mono text-[10px] space-y-1 mt-1">
                      <div className="flex justify-between">
                        <span className="text-white/30">CLEARANCE:</span>
                        <span className={`font-bold uppercase ${
                          product.importEase === 'Smooth' || product.importEase === 'Easy' ? 'text-green-400' :
                          product.importEase === 'Moderate' ? 'text-amber-400' : 'text-blue-400'
                        }`}>
                          {product.importEase} ({product.customsDutyPercent}% Duty)
                        </span>
                      </div>
                      <div className="text-white/40 text-[9px] uppercase leading-none truncate pt-0.5" title={product.popularityIndia}>
                        🇮🇳 {product.popularityIndia}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 mt-1">
                      <div className="flex text-[#00aaff]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-2.5 h-2.5 fill-current text-blue-400 stroke-none" />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-white/30">({product.rating} Rating)</span>
                    </div>

                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-lg font-extrabold font-sans text-white leading-none">
                          {currency === 'INR' ? `₹${product.priceINR.toLocaleString()}` : `$${product.price} USD`}
                        </span>
                        <span className="text-[9px] font-mono text-white/30 mt-1">
                          {currency === 'INR' ? `~ $${product.price} USD` : `~ ₹${product.priceINR.toLocaleString()}`}
                        </span>
                      </div>
                      <div className="flex gap-1.5">
                        <button 
                          className="glass text-white/80 hover:text-white px-2.5 py-2 hover:bg-white/10 text-[9px] uppercase font-bold tracking-wider rounded transition-all cursor-pointer font-mono"
                          onClick={() => setSelectedProduct(product)}
                        >
                          Specs
                        </button>
                        <button 
                          className="bg-blue-500 hover:bg-blue-450 text-white px-4 py-2 text-[10px] uppercase font-bold tracking-wider rounded transition-all cursor-pointer hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 text-center font-sans"
                          onClick={() => setCheckoutProduct(product)}
                        >
                          BUY NOW
                        </button>
                      </div>
                    </div>

                    {/* Specifications, Description & Verified Reviews Block under each card */}
                    <div className="mt-5 pt-4 border-t border-white/5 text-left space-y-4">
                      {/* Description */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-[#00aaff] font-mono uppercase tracking-widest font-bold block">
                          Product Overview
                        </span>
                        <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                          {product.description}
                        </p>
                      </div>

                      {/* Technical specifications */}
                      <div className="space-y-1.5">
                        <span className="text-[9px] text-[#00aaff] font-mono uppercase tracking-widest font-bold block">
                          Device Specifications
                        </span>
                        <ul className="grid grid-cols-1 gap-1 pl-1">
                          {product.specs.map((spec, specIdx) => (
                            <li key={specIdx} className="text-[10px] text-white/75 font-mono truncate flex items-center gap-1.5">
                              <span className="text-blue-500 text-[10px]">■</span> {spec}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Verified India Reviews block */}
                      <div className="space-y-2">
                        <span className="text-[9px] text-[#00aaff] font-mono uppercase tracking-widest font-bold block">
                          Verified Consumer Critiques ({product.reviews.length})
                        </span>
                        <div className="space-y-2">
                          {product.reviews.map((rev, revIdx) => (
                            <div key={revIdx} className="p-2 border border-white/5 rounded bg-white/[0.01] space-y-1">
                              <div className="flex justify-between text-[9px] font-mono">
                                <span className="text-white/85 font-semibold">{rev.author}</span>
                                <span className="text-white/40">{rev.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <div className="flex text-blue-400">
                                  {[...Array(5)].map((_, starIdx) => (
                                    <span key={starIdx} className="text-[8px] leading-none">★</span>
                                  ))}
                                </div>
                                <span className="text-[7.5px] font-mono text-[#00aaff] bg-[#00aaff]/10 px-1 py-0.2 rounded-sm uppercase tracking-wider font-bold">VERIFIED ENTRY</span>
                              </div>
                              <p className="text-[10px] text-white/50 leading-relaxed italic">
                                "{rev.comment}"
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Dynamic Spec Matrix Modal overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="glass p-8 max-w-xl w-full flex flex-col gap-6 relative rounded-2xl"
            >
              <button 
                className="absolute top-6 right-6 text-white/50 hover:text-white cursor-pointer"
                onClick={() => setSelectedProduct(null)}
              >
                <X className="w-5 h-5" />
              </button>
              <span className="font-mono text-[10px] tracking-widest text-[#00aaff] uppercase font-semibold">DYNAMIC SPECS MATRIX</span>
              <h3 className="text-2xl font-extrabold tracking-tight uppercase leading-none">{selectedProduct.title}</h3>
              
              <div className="border border-white/10 font-mono text-xs divide-y divide-white/10 mt-2 bg-[#040409]/60 rounded-lg">
                {selectedProduct.specs.map((spec, index) => {
                  const [term, val] = spec.split(': ');
                  return (
                    <div key={index} className="flex flex-col sm:flex-row justify-between p-4 gap-1">
                      <span className="text-white/40 tracking-wider font-semibold font-mono text-[10px] uppercase">{term}</span>
                      <span className="text-white font-medium text-right text-xs">{val || term}</span>
                    </div>
                  );
                })}
              </div>
              
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs mt-3 bg-blue-500/5 border border-blue-500/10 p-4 rounded text-white/70">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>100% Guaranteed Materials Standard</span>
                </div>
                <button 
                  onClick={() => {
                    handleAddToCart(selectedProduct.id, selectedProduct.title, selectedProduct.price, selectedProduct.priceINR);
                    setSelectedProduct(null);
                  }}
                  className="bg-white text-black font-bold uppercase text-[10px] tracking-wider px-4 py-2 hover:bg-neutral-200 rounded font-mono transition-colors"
                >
                  ADD TO BASKET
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Quality Specifications Block */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/10" id="quality-standards">
        <div className="flex flex-col items-center mb-16 gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-[1px] bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">SECURE QUALITY ASSURANCE</span>
          </div>
          <h2 className="text-3xl sm:text-[45px] font-extrabold tracking-tight text-white uppercase text-center">Uncompromising Quality Standards</h2>
          <p className="text-sm text-gray-500 font-light mt-2 max-w-lg text-center leading-relaxed">
            Every product engineered or curated under the TechMart badge is subjected to rigorous physical and thermal diagnostics for premium long-term endurance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass p-8 rounded-2xl flex flex-col justify-between border border-white/10">
            <div>
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-6">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-white uppercase mb-3">Premium Material Stack</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                We select anodized space-grade silver alloys, sustainable solid walnut woods, non-toxic BPA-free children safe composites, and long-lasting safety components. No cheap fillers, ever.
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 mt-6 text-[10px] font-mono text-white/30 tracking-wider">
              MATERIAL CERTIFIED: ASTM-F963 & ISO-LEVEL9
            </div>
          </div>

          <div className="glass p-8 rounded-2xl flex flex-col justify-between border border-white/10">
            <div>
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-6">
                <Trash2 className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-white uppercase mb-3">Rigorous Stress-Testing</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                All digital sketchpads, headphones, and mugs survive continuous 2-meter physical drop tests, extensive pressure fluctuations, and active heat-cycling to perform flawlessly in busy, demanding households.
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 mt-6 text-[10px] font-mono text-white/30 tracking-wider">
              DIAGNOSTIC TEST STACK RATE: 100% COMPLIANT
            </div>
          </div>

          <div className="glass p-8 rounded-2xl flex flex-col justify-between border border-white/10">
            <div>
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-6">
                <Compass className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-white uppercase mb-3">Continuous Safety Circuit</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                Our active tech items use double protection chips that continuously regulate electric flux. Overcharge regulators automatically cut charging, guaranteeing safety for kids and device longevity alike.
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 mt-6 text-[10px] font-mono text-white/30 tracking-wider">
              SAFE CHARGING SHIELD: EN62133 ACCREDITATION
            </div>
          </div>
        </div>
      </section>

      {/* Our Service Review Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/10" id="service-verdicts">
        <div className="flex flex-col items-center mb-16 gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-[1px] bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">OUR SERVICE REVIEW</span>
          </div>
          <h2 className="text-3xl sm:text-[45px] font-extrabold tracking-tight text-white uppercase text-center">Verified Client Feedback</h2>
          <p className="text-sm text-gray-500 font-light mt-2 max-w-md text-center leading-relaxed">
            Real feedback logs from professionals, parent educators, and daily home workspace curators.
          </p>
        </div>

        {/* Global Dispatch Service Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass p-6 text-center border border-white/10">
            < Star className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <span className="text-3xl font-extrabold block text-white font-mono">4.9 / 5.0</span>
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase mt-1">Average Star Rating Verified</span>
          </div>
          <div className="glass p-6 text-center border border-white/10">
            < Truck className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <span className="text-3xl font-extrabold block text-white font-mono">45 MIN</span>
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase mt-1">Average Warehouses Dispatch Rate</span>
          </div>
          <div className="glass p-6 text-center border border-white/10">
            < ThumbsUp className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <span className="text-3xl font-extrabold block text-white font-mono">99.4%</span>
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase mt-1">Satisfied Returns Resolution Rate</span>
          </div>
        </div>

        {/* Testimonials Review Feed */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex text-blue-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-current text-blue-400 stroke-none" />
                ))}
              </div>
              <p className="text-sm text-gray-300 italic font-light leading-relaxed">
                "The Smart Auto-Thermal Mug completely transformed how I work. My morning tea stays perfectly hot, even with endless video calls interrupting my focus. Beautiful craftsmanship, robust base and quick cleaning."
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/5 flex flex-col font-mono text-[11px]">
              <span className="font-bold text-white">Audrey Chen</span>
              <span className="text-white/40">Verified Buyer / Creative Director</span>
            </div>
          </div>

          <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex text-blue-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-current text-blue-400 stroke-none" />
                ))}
              </div>
              <p className="text-sm text-gray-300 italic font-light leading-relaxed">
                "I bought the STEM assembly bot for my 8-year-old daughter. She spent the entire weekend building it and testing blocks on the app. It is very educational, doesn’t need screws, and the magnetic connectors are highly smart."
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/5 flex flex-col font-mono text-[11px]">
              <span className="font-bold text-white">Dr. Thomas Harrison</span>
              <span className="text-white/40">Verified Buyer / Science Educator</span>
            </div>
          </div>

          <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex text-blue-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-current text-blue-400 stroke-none" />
                ))}
              </div>
              <p className="text-sm text-gray-300 italic font-light leading-relaxed">
                "The SoundCore Pro headphones sound unbelievably rich. ANC silences my noisy household completely. The leather feels incredibly high-end, and the battery really did outlive a whole week of heavy video conference workloads!"
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/5 flex flex-col font-mono text-[11px]">
              <span className="font-bold text-white">Kevin Thorne</span>
              <span className="text-white/40">Verified Buyer / Lead Software Architect</span>
            </div>
          </div>
        </div>
      </section>

      {/* About TechMart Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/10" id="about-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-[1px] bg-blue-500" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">ABOUT TECHMART DIRECTORY</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-none">
              Dedicated to Practical, Reliable Hardware Essentials
            </h2>
            <p className="text-base text-gray-400 leading-relaxed font-light">
              Founded in 2024, TechMart was established with a singular focus: to filter out the noise of disposable, poorly crafted consumer hardware and deliver products that combine lasting durability and real everyday value.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed font-light">
              We curate across three main priorities: core tech modules for modern office productivity, helpful smart accessories for active schedules, and safety-certified STEM devices to inspire younger minds. Your trust and product durability are our absolute metrics of success.
            </p>
            <div className="flex gap-10 mt-4 border-t border-white/5 pt-6 font-mono text-xs">
              <div className="flex flex-col">
                <span className="text-blue-400 text-xl font-bold">12,000+</span>
                <span className="text-white/40 mt-1 uppercase text-[9px] tracking-wider">Clients Worldwide</span>
              </div>
              <div className="flex flex-col">
                <span className="text-blue-400 text-xl font-bold">100%</span>
                <span className="text-white/40 mt-1 uppercase text-[9px] tracking-wider">QC Tested Units</span>
              </div>
              <div className="flex flex-col">
                <span className="text-blue-400 text-xl font-bold">24-Month</span>
                <span className="text-white/40 mt-1 uppercase text-[9px] tracking-wider">Standard Warranty</span>
              </div>
            </div>
          </div>

          <div className="relative h-[380px] lg:h-[450px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex items-center justify-center group hover:border-blue-500/20 transition-all">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity hover:scale-105 transition-transform duration-1000" 
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div className="relative z-10 p-10 text-center flex flex-col justify-between h-full w-full">
              <span className="font-mono text-[9px] tracking-widest text-white/30 uppercase">CURATED HUB COORDINATES</span>
              <div>
                <h4 className="text-3xl font-extrabold text-white tracking-widest uppercase mb-2">TECHMART LABS</h4>
                <p className="text-xs text-white/60 font-light select-none">Continuous inspections, material analysis and fast worldwide logistics.</p>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-[#00aaff] font-bold">ESTD. 2024 / WORLDWIDE DISPATCH</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer copyright block */}
      <footer className="border-t border-white/10 bg-black py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 font-mono text-[11px] text-white/30 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <span className="font-extrabold text-white uppercase text-base">TECHMART</span>
            <p>© 2026 TechMart Gadgets. All product material premium certified. Active Warranty Covered.</p>
          </div>
          <div className="flex gap-4">
            <a className="hover:text-white" href="#hero">Terms of Service</a>
            <a className="hover:text-white" href="#hero">Privacy Policy</a>
          </div>
        </div>
      </footer>

      {/* 3. Persistent Sticky Bottom Slide bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black/75 backdrop-blur-xl border border-white/10 px-6 py-4.5 rounded-full flex items-center gap-8 shadow-2xl z-40 max-w-md w-[92%] justify-between shadow-blue-500/5 select-none font-sans">
        
        {/* Home Button */}
        <button 
          onClick={() => {
            setSearchQuery('');
            setActiveCategory('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col items-center gap-1.5 focus:outline-none hover:text-blue-400 text-white/50 hover:opacity-100 transition-all cursor-pointer group"
          title="Return to Home"
        >
          <Home className="w-5 h-5 group-hover:scale-110 transition-transform text-white/70 group-hover:text-blue-400" />
          <span className="text-[9px] font-bold tracking-widest uppercase">HOME</span>
        </button>

        {/* Dynamic Category button with toggled micro overlay */}
        <div className="relative">
          <button 
            onClick={() => setCategoryMenuOpen(!categoryMenuOpen)}
            className={`flex flex-col items-center gap-1.5 focus:outline-none transition-all cursor-pointer group ${categoryMenuOpen ? 'text-blue-400' : 'text-white/50 hover:text-blue-400'}`}
            title="Browse categories"
          >
            <Compass className={`w-5 h-5 group-hover:scale-110 transition-transform ${categoryMenuOpen ? 'text-blue-400' : 'text-white/70 group-hover:text-blue-400'}`} />
            <span className="text-[9px] font-bold tracking-widest uppercase flex items-center gap-0.5">
              CATEGORY <ChevronDown className={`w-2.5 h-2.5 transition-transform ${categoryMenuOpen ? 'rotate-180' : ''}`} />
            </span>
          </button>

          {/* Bottom Popover Subcategories Selection overlay */}
          <AnimatePresence>
            {categoryMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setCategoryMenuOpen(false)} />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: -160 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  className="absolute right-1/2 translate-x-1/2 bottom-0 w-48 bg-[#040409] border border-white/10 rounded-2xl p-3 z-50 shadow-2xl flex flex-col gap-1 gap-y-1.5"
                >
                  <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase text-center py-1 font-bold border-b border-white/5">SELECT CATEGORY</span>
                  <button 
                    onClick={() => executeFilterScroll('tech')}
                    className="w-full text-left text-xs font-semibold hover:text-blue-400 p-2.5 hover:bg-white/5 rounded-lg uppercase tracking-wider font-mono cursor-pointer"
                  >
                    🚀 Core Tech
                  </button>
                  <button 
                    onClick={() => executeFilterScroll('useful')}
                    className="w-full text-left text-xs font-semibold hover:text-blue-400 p-2.5 hover:bg-white/5 rounded-lg uppercase tracking-wider font-mono cursor-pointer"
                  >
                    Smart Useful
                  </button>
                  <button 
                    onClick={() => executeFilterScroll('kids')}
                    className="w-full text-left text-xs font-semibold hover:text-blue-400 p-2.5 hover:bg-white/5 rounded-lg uppercase tracking-wider font-mono cursor-pointer"
                  >
                    👶 Kids Gadget
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Saved List toggler button */}
        <button 
          onClick={() => setIsSavedOpen(true)}
          className="flex flex-col items-center gap-1.5 focus:outline-none hover:text-blue-400 text-white/50 hover:opacity-100 transition-all cursor-pointer relative group"
          title="Open Saved Wishlist"
        >
          <Heart className="w-5 h-5 group-hover:scale-110 transition-transform text-white/70 group-hover:text-blue-400" />
          <span className="text-[9px] font-bold tracking-widest uppercase">SAVED</span>
          {savedItems.length > 0 && (
            <span className="absolute -top-1 -right-2 bg-pink-500 text-white text-[8px] font-mono px-1.5 py-0.5 rounded-full font-bold animate-pulse">
              {savedItems.length}
            </span>
          )}
        </button>

        {/* Dynamic Cart tracker button */}
        <button 
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center gap-1.5 focus:outline-none hover:text-blue-400 text-white/50 hover:opacity-100 transition-all cursor-pointer relative group"
          title="Open Shopping Cart"
        >
          <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform text-white/70 group-hover:text-blue-400" />
          <span className="text-[9px] font-bold tracking-widest uppercase">CART</span>
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-2 bg-blue-500 text-white text-[8px] font-mono px-1.5 py-0.5 rounded-full font-bold">
              {cart.length}
            </span>
          )}
        </button>
      </div>

      {/* Bottom sliding Cart Tray Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative h-full w-full max-w-md bg-black border-l border-white/10 flex flex-col justify-between p-10 z-10 shadow-2xl"
            >
              <div>
                <div className="flex justify-between items-center border-b border-white/10 pb-6 mb-8">
                  <span className="font-bold text-lg tracking-wider uppercase font-mono">YOUR SHOPPING BASKET</span>
                  <button className="text-white/50 hover:text-white cursor-pointer" onClick={() => setIsCartOpen(false)}>
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="flex flex-col gap-5 overflow-y-auto max-h-[60vh] pr-2">
                  {cart.length === 0 ? (
                    <div className="text-center font-mono py-16 text-white/30 text-xs uppercase flex flex-col gap-3">
                      <ShoppingBag className="w-10 h-10 mx-auto text-white/10" />
                      <span>Workspace Basket Empty</span>
                    </div>
                  ) : (
                    cart.map((item, index) => (
                      <div key={index} className="flex justify-between items-center bg-white/5 border border-white/10 p-4 font-mono text-xs">
                        <div className="flex flex-col gap-1">
                          <span className="text-white font-bold uppercase">{item.title}</span>
                          <span className="text-white/40">
                            QTY: {item.qty} x {currency === 'INR' ? `₹${item.priceINR.toLocaleString()}` : `$${item.price}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-white font-semibold">
                            {currency === 'INR' ? `₹${(item.priceINR * item.qty).toLocaleString()}` : `$${item.price * item.qty}`}
                          </span>
                          <button 
                            className="text-white/30 hover:text-white cursor-pointer"
                            onClick={() => handleRemoveFromCart(item.id)}
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* DELIVERED ORDERS & RETURN INTERACTION SYSTEM */}
                <div className="mt-8 pt-6 border-t border-white/10 text-left">
                  <h4 className="font-bold text-xs tracking-wider uppercase font-mono text-white/50 mb-3 flex items-center gap-1.5">
                    <RefreshCcw className="w-3.5 h-3.5 text-blue-400" />
                    DELIVERED PARCELS & RETURNS
                  </h4>
                  <div className="space-y-3 max-h-[22vh] overflow-y-auto pr-1">
                    {orders.length === 0 ? (
                      <p className="text-[10px] text-white/20 font-mono text-center py-4 uppercase">
                        ZERO SHIPMENTS ON CURRENT PROFILE RECORD
                      </p>
                    ) : (
                      orders.map((order, orderIdx) => (
                        <div key={orderIdx} className="p-3 bg-white/[0.02] border border-white/5 rounded-lg space-y-2 text-xs font-mono">
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <div className="text-white font-bold leading-tight uppercase text-[11px]">{order.title}</div>
                              <span className="text-[9px] text-white/40 block mt-1">{order.id} | Paid: {order.paymentMethod}</span>
                            </div>
                            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wide leading-none ${
                              order.status === 'Delivered' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-[10px] pt-1 border-t border-white/5 mt-1.5">
                            <span className="text-white/50">DELIVERED: {order.date}</span>
                            {order.status === 'Delivered' && (
                              <button
                                onClick={() => handleReturnOrder(order.id)}
                                className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 px-2 py-0.5 text-[9px] font-bold uppercase rounded cursor-pointer transition-all flex items-center gap-1"
                                id={`return-order-${order.id}`}
                                title="Initiate returns pick-up"
                              >
                                <RefreshCcw className="w-2.5 h-2.5" /> Return
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
              <div className="border-t border-white/10 pt-6">
                <div className="flex justify-between font-mono text-xs text-white mb-6 uppercase">
                  <span>TOTAL ESTIMATED DELIVERED</span>
                  <span className="font-bold text-lg text-blue-400">
                    {currency === 'INR' ? `₹${computeCartTotalINR().toLocaleString()} INR` : `$${computeCartTotal().toLocaleString()} USD`}
                  </span>
                </div>
                <button 
                  className="w-full bg-white text-black font-semibold text-xs tracking-widest py-4 hover:bg-neutral-200 transition-colors uppercase cursor-pointer text-center"
                  onClick={() => {
                    if (cart.length === 0) {
                      alert('Cart is empty.');
                      return;
                    }
                    alert(`Order of ${currency === 'INR' ? `₹${computeCartTotalINR().toLocaleString()}` : `$${computeCartTotal().toLocaleString()}`} holds secured. Our customs broker team will clear duties and courier shipping logs to your India pin-code (${pincode}) within 24 hours!`);
                    setCart([]);
                    setIsCartOpen(false);
                  }}
                >
                  SECURE IMPORT CHECKOUT
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom sliding Saved Items (Wishlist) Tray Drawer */}
      <AnimatePresence>
        {isSavedOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSavedOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative h-full w-full max-w-md bg-black border-l border-white/10 flex flex-col justify-between p-10 z-10 shadow-2xl"
            >
              <div>
                <div className="flex justify-between items-center border-b border-white/10 pb-6 mb-8">
                  <span className="font-bold text-lg tracking-wider uppercase font-mono text-white">YOUR WISHLIST</span>
                  <button className="text-white/50 hover:text-white cursor-pointer" onClick={() => setIsSavedOpen(false)}>
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="flex flex-col gap-5 overflow-y-auto max-h-[65vh] pr-2">
                  {savedItems.length === 0 ? (
                    <div className="text-center font-mono py-16 text-white/30 text-xs uppercase flex flex-col gap-3">
                      <Heart className="w-10 h-10 mx-auto text-white/10" />
                      <span>No saved items currently</span>
                    </div>
                  ) : (
                    savedItems.map(id => {
                      const product = PRODUCTS_DATABASE.find(p => p.id === id);
                      if (!product) return null;
                      return (
                        <div key={id} className="flex justify-between items-center bg-white/5 border border-white/10 p-4 font-mono text-xs">
                          <div className="flex flex-col gap-1 max-w-[60%]">
                            <span className="text-white font-bold uppercase truncate">{product.title}</span>
                            <span className="text-blue-400 font-bold">
                              {currency === 'INR' ? `₹${product.priceINR.toLocaleString()}` : `$${product.price} USD`}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              className="bg-white hover:bg-neutral-200 text-black px-3 py-1.5 text-[9px] uppercase font-bold tracking-wider cursor-pointer font-mono"
                              onClick={() => {
                                handleAddToCart(product.id, product.title, product.price, product.priceINR);
                                handleToggleSave(product.id);
                              }}
                            >
                              BUY
                            </button>
                            <button 
                              className="text-white/30 hover:text-white cursor-pointer p-1.5"
                              onClick={() => handleToggleSave(product.id)}
                              title="Remove"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
              <div className="border-t border-white/10 pt-6">
                <button 
                  className="w-full bg-white/5 border border-white/10 text-white font-bold text-xs tracking-widest py-4 hover:bg-white/10 transition-colors uppercase cursor-pointer"
                  onClick={() => setIsSavedOpen(false)}
                >
                  KEEP SHOPPING
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Profile/Identity Modal */}
      <AnimatePresence>
        {isProfileOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsProfileOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              id="profile-modal-backdrop"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-[#0b0c16] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10"
              id="profile-modal-content"
            >
              <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <div className="flex items-center gap-2.5">
                  <User className="w-5 h-5 text-blue-400" />
                  <h3 className="text-sm font-bold tracking-wider uppercase text-white font-sans">
                    YOUR COURIER IDENTITY
                  </h3>
                </div>
                <button 
                  onClick={() => setIsProfileOpen(false)}
                  className="p-1 px-2.5 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all text-xs flex items-center gap-1.5"
                  id="close-profile-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="bg-blue-500/5 p-3 rounded-lg border border-blue-500/10 text-[9.5px] text-blue-300 font-mono leading-relaxed uppercase tracking-wider">
                  ▲ SECURE CUSTOMS NOTE: Enter your direct delivery address details inside India below to automatically route and estimated check logistics correctly!
                </div>

                <ProfileForm 
                  initialProfile={profile} 
                  onSave={handleSaveProfile} 
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout Direct Buy Modal */}
      <AnimatePresence>
        {checkoutProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCheckoutProduct(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
              id="checkout-modal-backdrop"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-[#0b0c16] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 text-left"
              id="checkout-modal-content"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <div className="flex items-center gap-2.5">
                  <Truck className="w-5 h-5 text-blue-400" />
                  <h3 className="text-sm font-bold tracking-wider uppercase text-white font-sans">
                    SECURE AIR LOGISTICS CHECKOUT
                  </h3>
                </div>
                <button 
                  onClick={() => setCheckoutProduct(null)}
                  className="p-1 px-2.5 rounded-lg text-white/50 hover:text-white"
                  id="close-checkout-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form & details */}
              <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
                {/* Specifics summary */}
                <div className="flex gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <img 
                    alt={checkoutProduct.title} 
                    src={checkoutProduct.image} 
                    className="w-20 h-20 object-contain bg-white/5 rounded-lg p-1.5"
                  />
                  <div className="flex-1 space-y-1">
                    <span className="text-[8px] font-mono text-blue-400 font-bold uppercase tracking-widest bg-blue-500/10 px-2 py-0.5 rounded-sm">
                      {checkoutProduct.badge || 'SELECTED DEAL'}
                    </span>
                    <h4 className="text-sm font-bold text-white font-sans tracking-tight uppercase leading-snug">
                      {checkoutProduct.title}
                    </h4>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-xs text-white/50">Origin: {checkoutProduct.cnOrigin}</span>
                      <span className="text-base font-extrabold text-[#00aaff]">
                        {currency === 'INR' ? `₹${checkoutProduct.priceINR.toLocaleString()}` : `$${checkoutProduct.price} USD`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Logistics details */}
                <div className="space-y-2">
                  <h5 className="text-[10px] font-mono uppercase tracking-widest text-[#00aaff] font-bold">
                    Customs Duty & Air waybill info
                  </h5>
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono bg-white/[0.01] border border-white/5 p-3 rounded-lg">
                    <div className="space-y-1 text-white/50">
                      <div>IMPORT PROTOCOL:</div>
                      <div>BASIC CUSTOMS TARIFF:</div>
                      <div>LOGISTIC TIME TO PIN:</div>
                    </div>
                    <div className="space-y-1 text-right text-white font-semibold">
                      <div className="text-[#00aaff]">{checkoutProduct.importEase} Clearance Check</div>
                      <div>{checkoutProduct.customsDutyPercent}% ({currency === 'INR' ? `₹${Math.round(checkoutProduct.priceINR * (checkoutProduct.customsDutyPercent/100))}` : `$${Math.round(checkoutProduct.price * (checkoutProduct.customsDutyPercent/100))}`} Duty Included)</div>
                      <div>3-5 Working Days (Delhi Customs Airport Transits)</div>
                    </div>
                  </div>
                </div>

                {/* Delivery User Information pre-filled */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-[#00aaff] font-bold">
                    <span>Shipping Credentials (India Address)</span>
                    <button 
                      onClick={() => { setCheckoutProduct(null); setIsProfileOpen(true); }}
                      className="text-[#00aaff] text-[9px] hover:underline cursor-pointer"
                      id="edit-shipping-lnk"
                    >
                      [Edit Profile]
                    </button>
                  </div>
                  <div className="p-3 bg-[#131424] border border-white/5 rounded-lg space-y-2 text-xs">
                    <div>
                      <span className="text-white/40 block text-[9px] uppercase tracking-wider">Receiver name:</span>
                      <div className="text-white font-bold">{profile.name}</div>
                    </div>
                    <div>
                      <span className="text-white/40 block text-[9px] uppercase tracking-wider">Contact details:</span>
                      <div className="text-white/90">{profile.phone} | {profile.email}</div>
                    </div>
                    <div>
                      <span className="text-white/40 block text-[9px] uppercase tracking-wider">Doorstep Parcel address:</span>
                      <div className="text-white/90 leading-relaxed">{profile.address}, PIN Code: <strong className="text-[#00aaff] font-bold">{profile.pincode}</strong></div>
                    </div>
                  </div>
                </div>

                {/* COD payment button action element */}
                <div className="space-y-3 pt-3 border-t border-white/5">
                  <button
                    onClick={() => handlePlaceOrderCOD(checkoutProduct)}
                    className="w-full bg-[#00dd88] hover:bg-[#00cc77] text-black font-extrabold text-xs uppercase tracking-widest py-4.5 px-4 rounded-xl transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-2.5 cursor-pointer"
                    id="checkout-cod-action"
                  >
                    <ShieldCheck className="w-4.5 h-4.5 stroke-[2] text-black" />
                    CONFIRM CASH ON DELIVERY (COD) ORDER
                  </button>
                  <p className="text-[10px] text-white/40 font-mono text-center leading-relaxed">
                    * PAY IN CASH ONLY WHEN OUR DELIVERING AGENT PLACES THIS HARDWARE AT YOUR HANDS (NO ONLINE TRANSIT TRUST ISSUES).
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
