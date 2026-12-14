import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  Menu,
  X,
  Minus,
  Plus,
  Trash2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  MessageCircle,
  Copy,
  Sun,
  Moon,
  Home,
  Leaf,
  Heart,
  Flame,
  Sparkles,
  Gift,
  RotateCcw,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

// ============================================================================
// 1. CENTRALIZED CONFIGURATION & MEDIA
// ============================================================================
const SITE_CONFIG = {
  brandName: 'STILL',
  tagline: 'Thoughtfully Yours',
  currency: 'EGP',
  announcementBar: {
    enabled: true,
    text: '100% NATURAL SOY CANDLES • FREE GIFT WRAP ON ORDERS OVER 1,200 EGP',
  },
  hero: {
    imageCaption: 'CHAPTER ONE — 100% NATURAL SOY',
  },
  contact: {
    whatsappNumber: '201097009037',
    displayPhone: '+20 109 700 9037',
    instagramHandle: '@eg.still',
    instagramUrl: 'https://instagram.com/eg.still',
    location: 'Giza, Egypt',
  },
  payment: {
    transferNumber: '01097009037',
    transferDisplay: '0109 700 9037',
    // Set to false anytime if you want Cash on Delivery without a shipping deposit
    codDepositRequired: true,
  },
  shipping: {
    freeGiftWrapThreshold: 1200,
    governorates: [
      { id: 'cairo', label: 'Cairo', fee: 75 },
      { id: 'giza', label: 'Giza', fee: 75 },
      { id: 'alexandria', label: 'Alexandria', fee: 95 },
      { id: 'delta', label: 'Delta & Canal Cities', fee: 105 },
      { id: 'upper-egypt', label: 'Upper Egypt & Red Sea', fee: 120 },
    ],
  },
  webhookUrl: '',
};

const MEDIA = {
  heroImage:
    'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1400&q=85',
  bespokeEventsImage:
    'https://images.unsplash.com/photo-1760804876380-9a98aabb8ed4?auto=format&fit=crop&w=1200&q=85',
  fallbackImage:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='1000' viewBox='0 0 800 1000'%3E%3Crect width='800' height='1000' fill='%23EDE7DD'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239A7B4F' font-family='Georgia, serif' font-size='28' letter-spacing='8'%3ESTILL%3C/text%3E%3C/svg%3E",
};

// ============================================================================
// 2. PRODUCT CATALOG & CONTENT DATA
// ============================================================================
const PRODUCTS = [
  {
    id: 'chapter-one-lavender-daisy',
    slug: 'chapter-one-lavender-daisy',
    name: 'Chapter One: Lavender & Daisy',
    subtitle: 'Fresh & Relaxing',
    category: 'Signature Chapters',
    mood: 'Calming',
    price: 420,
    inStock: true,
    isVisible: true,
    badge: 'Bestseller',
    weight: '220g',
    burnTime: '45–50 hrs',
    shortNotes: 'Lavender • White Daisy • Cedarwood',
    description:
      'A relaxing blend of fresh lavender and white daisy. Handmade with 100% natural soy wax for a clean, slow burn.',
    scentPyramid: {
      top: 'Fresh Bergamot, Morning Dew',
      heart: 'French Lavender, White Daisy',
      base: 'Soft White Musk, Cedarwood',
    },
    images: [
      'https://images.unsplash.com/photo-1623018119974-db8706b15148?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 'chapter-two-strawberry-cheesecake',
    slug: 'chapter-two-strawberry-cheesecake',
    name: 'Chapter Two: Strawberry Cheesecake',
    subtitle: 'Sweet & Creamy',
    category: 'Artisan Menu',
    mood: 'Sweet & Gourmand',
    price: 450,
    inStock: true,
    isVisible: true,
    badge: 'Artisan Pour',
    weight: '240g',
    burnTime: '45–50 hrs',
    shortNotes: 'Wild Strawberry • Vanilla Bean • Warm Amber',
    description:
      'Sweet ripe strawberries, smooth Madagascar vanilla, and warm biscuit crust. Cozy and sweet without feeling too heavy.',
    scentPyramid: {
      top: 'Ripe Wild Strawberry, Soft Raspberry',
      heart: 'Whipped Cream Cheese, Vanilla Bean',
      base: 'Toasted Biscuit Crust, Warm Amber',
    },
    images: [
      'https://images.unsplash.com/photo-1620915789294-c972b1b1af7c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 'cloud-piece-of-sky',
    slug: 'cloud-a-little-piece-of-the-sky',
    name: 'Cloud — A Little Piece of the Sky',
    subtitle: 'Light & Clean',
    category: 'Artisan Menu',
    mood: 'Calming',
    price: 430,
    inStock: true,
    isVisible: true,
    badge: 'New',
    weight: '220g',
    burnTime: '40–45 hrs',
    shortNotes: 'Crisp Linen • Soft Iris • Cashmere Wood',
    description:
      'Topped with handmade wax clouds. Fresh clean linen and soft white tea for a light, airy room scent.',
    scentPyramid: {
      top: 'Crisp Linen, Ozone Mist',
      heart: 'Soft Iris, White Tea',
      base: 'Sandalwood, Cashmere Wood',
    },
    images: [
      'https://images.unsplash.com/photo-1771911434558-6b85496cf608?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1674812709785-9497062872d0?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 'vanilla-and-oud',
    slug: 'vanilla-and-oud-two-scents-two-moods',
    name: 'Vanilla & Oud — Two Scents, Two Moods',
    subtitle: 'Fluted Matte Jar',
    category: 'Signature Chapters',
    mood: 'Woody & Warm',
    price: 580,
    inStock: true,
    isVisible: true,
    badge: 'Signature Vessel',
    weight: '280g',
    burnTime: '55–60 hrs',
    shortNotes: 'Cardamom • Smoked Oud • Madagascar Vanilla',
    description:
      'Poured in minimalist fluted jars. Pick warm Madagascar vanilla, rich smoked oud, or get both together as a set.',
    scentPyramid: {
      top: 'Green Cardamom, Warm Spice',
      heart: 'Smoked Oud Wood, Night Orchid',
      base: 'Madagascar Vanilla, Resin Amber',
    },
    variants: [
      { id: 'warm-vanilla', label: 'Warm Vanilla Jar', price: 580 },
      { id: 'smoked-oud', label: 'Smoked Oud Jar', price: 580 },
      {
        id: 'duo-set',
        label: 'The Duo Set (Both Jars)',
        price: 1050,
        compareAtPrice: 1160,
      },
    ],
    images: [
      'https://images.unsplash.com/photo-1603905179139-db12ab535ca9?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1595055301976-21a16cf33e67?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 'christmas-customizable-collection',
    slug: 'christmas-collection-customizable',
    name: 'The Christmas Collection — Custom Editions',
    subtitle: 'Made to Order',
    category: 'Seasonal',
    mood: 'Festive',
    price: 460,
    compareAtPrice: 520,
    inStock: true,
    isVisible: true,
    badge: 'Limited Edition',
    weight: '220g',
    burnTime: '40–45 hrs',
    shortNotes: 'Spiced Orange • Cinnamon Bark • Roasted Chestnut',
    description:
      'Warm winter spices with orange peel and cinnamon. Made to order with your choice of festive shape and wax color.',
    scentPyramid: {
      top: 'Spiced Orange Peel, Clove Bud',
      heart: 'Cinnamon Bark, Siberian Pine',
      base: 'Roasted Chestnut, Warm Vanilla',
    },
    customOptions: {
      designs: ['Santa Hat', 'Snowflake', 'Christmas Tree', 'Gingerbread'],
      waxColors: [
        { name: 'Crimson Red', hex: '#8B2626' },
        { name: 'Winter Ivory', hex: '#EFECE4' },
        { name: 'Forest Pine', hex: '#2D4233' },
        { name: 'Spiced Cinnamon', hex: '#8C5230' },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1609962798614-97bddfd3d685?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1608485044216-1579a9b44cf8?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 'bespoke-event-favors',
    slug: 'bespoke-event-baby-shower-favors',
    name: 'Bespoke Event & Baby Shower Favors',
    subtitle: 'Set of 12 Hand-Painted Minis',
    category: 'Bespoke Events',
    mood: 'Custom',
    price: 1200,
    inStock: true,
    isVisible: true,
    badge: 'Set of 12',
    weight: '12 × 60g',
    burnTime: '15 hrs each',
    shortNotes: 'Custom Scent • Hand-Painted • Gift Ready',
    requiresCustomNote: true,
    description:
      'Set of 12 handmade and hand-painted mini candles (including our Safari Giraffe & Lion designs) for baby showers, weddings, and gifts.',
    scentPyramid: {
      top: 'Custom Choice',
      heart: 'Made for Your Event',
      base: '100% Natural Soy Wax',
    },
    images: [
      'https://images.unsplash.com/photo-1760804876380-9a98aabb8ed4?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1602028915047-37269d1a73f7?auto=format&fit=crop&w=1000&q=85',
    ],
  },
];

const CATEGORIES = [
  'All',
  'Signature Chapters',
  'Artisan Menu',
  'Seasonal',
  'Bespoke Events',
];

const SCENT_MOODS = [
  'All Moods',
  'Calming',
  'Sweet & Gourmand',
  'Woody & Warm',
  'Festive',
];

const RITUAL_CONTENT = {
  eyebrow: '✦ CANDLE CARE',
  heading: 'How to Make Your Candle Last Longer',
  body: [
    '100% natural soy wax burns slower and cleaner than regular paraffin candles with no dark smoke.',
  ],
  steps: [
    {
      number: '01',
      title: 'Trim the Wick',
      description:
        'Cut the wick to 5mm before lighting for a clean, steady flame.',
    },
    {
      number: '02',
      title: 'First Burn Matters',
      description:
        'Let the top layer melt completely to the edges on your first burn (2–3 hours).',
    },
    {
      number: '03',
      title: 'Burn Safely',
      description:
        'Keep away from open windows or fans, and burn for up to 4 hours at a time.',
    },
  ],
};

const BESPOKE_EVENTS_CONTENT = {
  eyebrow: '✦ CUSTOM ORDERS',
  heading: 'Events & Custom Gifts',
  description:
    'Handmade mini candle favors for baby showers, weddings, engagements, and special gifts.',
  ctaLabel: 'Order via WhatsApp',
  eventTypes: [
    'Baby Shower (Safari / Custom Theme)',
    'Wedding & Engagement Favors',
    'Corporate & VIP Gifts',
    'Private Dinner / Party',
  ],
};

const QUIZ_STEPS = [
  {
    id: 'time',
    question: 'When do you usually light a candle?',
    options: [
      { id: 'morning', label: 'Morning', icon: Sun },
      { id: 'evening', label: 'Night', icon: Moon },
      { id: 'hosting', label: 'With Guests', icon: Home },
    ],
  },
  {
    id: 'atmosphere',
    question: 'What kind of scent do you like?',
    options: [
      { id: 'botanical', label: 'Fresh & Calm', icon: Leaf },
      { id: 'gourmand', label: 'Sweet & Warm', icon: Heart },
      { id: 'woody', label: 'Woody & Cozy', icon: Flame },
      { id: 'festive', label: 'Winter & Spiced', icon: Sparkles },
    ],
  },
  {
    id: 'occasion',
    question: 'Who is it for?',
    options: [
      { id: 'self', label: 'For Myself', icon: Home },
      { id: 'gift', label: 'A Gift', icon: Gift },
      { id: 'event', label: 'An Event', icon: Sparkles },
    ],
  },
];

// ============================================================================
// 3. UTILITIES & HEAD ASSETS (ZERO CSS FLASH)
// ============================================================================
const STORAGE_KEY = 'still_cart_v1';
const PRESS_CLS =
  'active:scale-[0.96] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]';

const STILL_CSS = `
  .still-root { font-family: 'DM Sans', system-ui, sans-serif; }
  .font-editorial { font-family: 'Cormorant Garamond', Georgia, serif; }
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

  @keyframes stillVeilLine {
    0% { transform: scaleX(0); opacity: 0.4; }
    100% { transform: scaleX(1); opacity: 1; }
  }
  @keyframes stillHeroSettle {
    0% { transform: scale(1.09); opacity: 0.85; }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes stillAuraBreathe {
    0%, 100% { opacity: 0.14; transform: scale(1); }
    50% { opacity: 0.28; transform: scale(1.06); }
  }
  @keyframes stillCaptionIn {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes stillStarBreathe {
    0%, 100% { opacity: 0.55; transform: scale(0.92); }
    50% { opacity: 1; transform: scale(1.12); }
  }
  @keyframes stillCartPulse {
    0% { transform: scale(1); color: #1C1917; }
    40% { transform: scale(1.18); color: #9A7B4F; }
    100% { transform: scale(1); color: #1C1917; }
  }
  @keyframes stillModalIn {
    0% { opacity: 0; transform: scale(0.97) translateY(20px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes stillDrawerIn {
    0% { transform: translateX(100%); }
    100% { transform: translateX(0); }
  }
  @keyframes stillSearchIn {
    0% { opacity: 0; transform: translateY(-18px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes stillFadeSoft {
    0% { opacity: 0; transform: translateY(8px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes stillSlideFromRight {
    0% { opacity: 0; transform: translateX(22px); }
    100% { opacity: 1; transform: translateX(0); }
  }
  @keyframes stillSlideFromLeft {
    0% { opacity: 0; transform: translateX(-22px); }
    100% { opacity: 1; transform: translateX(0); }
  }
  @keyframes stillPricePop {
    0% { opacity: 0; transform: translateY(-8px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes stillBackdropIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes stillBronzePulse {
    0% { box-shadow: 0 0 0 0 rgba(154, 123, 79, 0.38); }
    100% { box-shadow: 0 0 0 9px rgba(154, 123, 79, 0); }
  }
  @keyframes stillFlameSway {
    0%, 100% { transform: scaleY(1) rotate(-1.5deg); }
    35% { transform: scaleY(1.05) rotate(1.8deg); }
    70% { transform: scaleY(0.97) rotate(-0.8deg); }
  }
  @keyframes stillRippleBreathe {
    0%, 100% { opacity: 0.45; transform: scale(0.98); }
    50% { opacity: 0.95; transform: scale(1.03); }
  }
  @keyframes stillShimmerSweep {
    0% { transform: translateX(-120%); }
    100% { transform: translateX(220%); }
  }

  .anim-veil-line {
    transform-origin: center;
    animation: stillVeilLine 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-hero-settle {
    animation: stillHeroSettle 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-aura-breathe {
    animation: stillAuraBreathe 5.5s ease-in-out infinite;
  }
  .anim-caption-in {
    opacity: 0;
    animation: stillCaptionIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.35s forwards;
  }
  .anim-star-breathe {
    display: inline-block;
    animation: stillStarBreathe 3.2s ease-in-out infinite;
  }
  .anim-cart-pulse {
    animation: stillCartPulse 0.56s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .anim-modal-in {
    animation: stillModalIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-drawer-in {
    animation: stillDrawerIn 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-search-in {
    animation: stillSearchIn 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-fade-soft {
    animation: stillFadeSoft 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-slide-right {
    animation: stillSlideFromRight 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-slide-left {
    animation: stillSlideFromLeft 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-price-pop {
    animation: stillPricePop 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .anim-backdrop-in {
    animation: stillBackdropIn 0.3s ease-out forwards;
  }
  .anim-bronze-pulse {
    animation: stillBronzePulse 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .anim-flame-sway {
    transform-box: fill-box;
    transform-origin: 50% 95%;
    animation: stillFlameSway 3.4s ease-in-out infinite;
  }
  .anim-ripple-breathe {
    transform-box: fill-box;
    transform-origin: center;
    animation: stillRippleBreathe 3.8s ease-in-out infinite;
  }
  .anim-shimmer::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgba(247,244,239,0.55), transparent);
    animation: stillShimmerSweep 2.6s ease-in-out infinite;
  }

  .sheen-btn {
    position: relative;
    overflow: hidden;
  }
  .sheen-btn::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(120deg, transparent, rgba(247,244,239,0.22), transparent);
    transition: left 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }
  .sheen-btn:hover::after {
    left: 140%;
  }

  .care-draw-path {
    stroke-dasharray: 520;
    stroke-dashoffset: 520;
    transition: stroke-dashoffset 1.25s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .care-drawn .care-draw-path {
    stroke-dashoffset: 0;
  }
`;

function ensureStillHeadAssets() {
  if (typeof document === 'undefined') return;

  if (!document.getElementById('still-google-fonts')) {
    const link = document.createElement('link');
    link.id = 'still-google-fonts';
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap';
    document.head.appendChild(link);
  }

  if (!document.getElementById('still-luxury-styles')) {
    const style = document.createElement('style');
    style.id = 'still-luxury-styles';
    style.textContent = STILL_CSS;
    document.head.appendChild(style);
  }
}

function formatCurrency(amount) {
  return `${Number(amount || 0).toLocaleString('en-US')} ${SITE_CONFIG.currency}`;
}

function handleImgError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = MEDIA.fallbackImage;
}

function generateOrderId() {
  return `STL-${Math.floor(1000 + Math.random() * 9000)}`;
}

function normalizeArabicDigits(value) {
  return String(value || '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776));
}

function isValidEgyptianMobile(phone) {
  const normalized = normalizeArabicDigits(phone);
  const cleaned = normalized.replace(/[\s\-()]/g, '');
  return /^(?:\+?20)?0?1[0125][0-9]{8}$/.test(cleaned);
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}

function getQuizRecommendation(answers) {
  if (answers.occasion === 'event') {
    return {
      productId: 'bespoke-event-favors',
      reason:
        'Made for special occasions — our hand-painted mini candle sets make memorable favors for every guest.',
    };
  }
  if (answers.atmosphere === 'festive') {
    return {
      productId: 'christmas-customizable-collection',
      reason:
        'Warm spiced orange and cinnamon bark with your choice of winter design and wax color.',
    };
  }
  if (answers.atmosphere === 'woody' || answers.time === 'evening') {
    if (answers.atmosphere === 'gourmand') {
      return {
        productId: 'chapter-two-strawberry-cheesecake',
        reason:
          'Creamy vanilla and roasted biscuit notes make your space feel warm, cozy, and sweet.',
      };
    }
    return {
      productId: 'vanilla-and-oud',
      reason:
        'Rich smoked oud paired with warm vanilla creates a cozy, relaxing scent for quiet nights.',
    };
  }
  if (answers.atmosphere === 'gourmand') {
    return {
      productId: 'chapter-two-strawberry-cheesecake',
      reason:
        'A fun, comforting mix of ripe strawberry and vanilla bean made for cozy mornings and hosting.',
    };
  }
  if (answers.time === 'hosting' || answers.occasion === 'gift') {
    return {
      productId: 'cloud-piece-of-sky',
      reason:
        'Clean linen and soft white tea make a fresh, easy-to-love scent and a thoughtful gift for any home.',
    };
  }
  return {
    productId: 'chapter-one-lavender-daisy',
    reason:
      'Our bestseller — fresh lavender and white daisy for a calm, relaxing start to your day.',
  };
}

function buildOrderWhatsAppText(order) {
  const itemLines = order.items
    .map((item, idx) => {
      const details = [];
      if (item.selectedVariant) details.push(item.selectedVariant.label);
      if (item.selectedDesign) details.push(`Design: ${item.selectedDesign}`);
      if (item.selectedWaxColor)
        details.push(`Wax: ${item.selectedWaxColor.name}`);
      if (item.customNote) details.push(`Note: "${item.customNote}"`);
      const specText = details.length ? ` (${details.join(' | ')})` : '';
      return `${idx + 1}. ${item.quantity}x ${item.name}${specText} — ${formatCurrency(
        item.unitPrice * item.quantity
      )}`;
    })
    .join('\n');

  const isDigital =
    order.customer.paymentMethod === 'InstaPay' ||
    order.customer.paymentMethod === 'Digital Wallet';
  const isCodDeposit =
    order.customer.paymentMethod === 'Cash on Delivery' &&
    order.codDepositApplied;

  const paymentLines = isDigital
    ? [
        `Payment: ${order.customer.paymentMethod}`,
        `Screenshot: Sending now 👇`,
      ]
    : isCodDeposit
    ? [
        `Payment: Cash on Delivery`,
        `Shipping Deposit (Now): ${formatCurrency(order.shippingFee)}`,
        `Remaining on Delivery: ${formatCurrency(order.subtotal)}`,
        `Deposit Screenshot: Sending now 👇`,
      ]
    : [`Payment: Cash on Delivery`];

  return [
    `*${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}*`,
    `New Order: *${order.orderId}*`,
    ``,
    `*Items:*`,
    itemLines,
    ``,
    `Subtotal: ${formatCurrency(order.subtotal)}`,
    `Shipping (${order.customer.governorateLabel}): ${formatCurrency(
      order.shippingFee
    )}`,
    `*Total: ${formatCurrency(order.grandTotal)}*`,
    order.freeGiftWrapUnlocked ? `✦ Free Signature Gift Wrap Included` : '',
    order.giftNote?.trim()
      ? `Gift Card Message: "${order.giftNote.trim()}"`
      : '',
    ``,
    `*Delivery Details:*`,
    `Name: ${order.customer.fullName}`,
    `Mobile: ${order.customer.mobile}`,
    `Governorate: ${order.customer.governorateLabel}`,
    `Address: ${order.customer.address}`,
    order.customer.deliveryNotes?.trim()
      ? `Delivery Notes: ${order.customer.deliveryNotes.trim()}`
      : '',
    ``,
    ...paymentLines,
  ]
    .filter((line) => line !== '')
    .join('\n');
}

function buildOrderWhatsAppUrl(order) {
  return `https://wa.me/${
    SITE_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(buildOrderWhatsAppText(order))}`;
}

function buildEventInquiryWhatsAppUrl(eventData) {
  const lines = [
    `*${SITE_CONFIG.brandName} — Custom Event Order*`,
    eventData.requestId ? `Request Reference: *${eventData.requestId}*` : '',
    ``,
    `Name: ${eventData.name}`,
    `Event Type: ${eventData.eventType}`,
    `How Many Pieces: ${eventData.quantity || 'To be discussed'}`,
    `Event Date: ${eventData.eventDate || 'Flexible'}`,
    eventData.themeNotes?.trim()
      ? `Colors & Notes: ${eventData.themeNotes.trim()}`
      : '',
  ]
    .filter((line) => line !== '')
    .join('\n');

  return `https://wa.me/${
    SITE_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(lines)}`;
}

// ============================================================================
// 4. QUIET LUXURY MOTION PRIMITIVES
// ============================================================================
function useInViewOnce() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, y = 20, className = '' }) {
  const [ref, visible] = useInViewOnce();
  return (
    <div
      ref={ref}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '720ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : `translateY(${y}px)`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

function MaskedTitle({ children, delay = 0, className = '' }) {
  const [ref, visible] = useInViewOnce();
  return (
    <div ref={ref} className="overflow-hidden">
      <div
        style={{
          transitionProperty: 'transform, opacity',
          transitionDuration: '780ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          transitionDelay: `${delay}ms`,
          transform: visible ? 'translateY(0%)' : 'translateY(105%)',
          opacity: visible ? 1 : 0,
        }}
        className={className}
      >
        {children}
      </div>
    </div>
  );
}

function DrawingHairline({ delay = 120, className = '' }) {
  const [ref, visible] = useInViewOnce();
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={{
          transitionProperty: 'transform',
          transitionDuration: '850ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          transitionDelay: `${delay}ms`,
          transformOrigin: 'left center',
          transform: visible ? 'scaleX(1)' : 'scaleX(0)',
        }}
        className="h-[1px] w-full bg-[#DDD4C7]"
      />
    </div>
  );
}

// ============================================================================
// 5. MODULAR UI COMPONENTS
// ============================================================================

/**
 * Living Architectural Candle Care SVG Diagram
 */
function CandleCareDiagram() {
  const [diagramRef, visible] = useInViewOnce();

  return (
    <div
      ref={diagramRef}
      className={`w-full overflow-hidden border border-[#DDD4C7] bg-[#EDE7DD] ${
        visible ? 'care-drawn' : ''
      }`}
    >
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label="STILL Candle Care Diagram: 01 Trim wick to 5mm, 02 Allow full melt pool for 2 to 3 hours, 03 Burn safely up to 4 hours"
        className="block h-auto w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="stillFlameGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D8A762" stopOpacity="0.44" />
            <stop offset="55%" stopColor="#9A7B4F" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#EDE7DD" stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id="stillVesselShade"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#EFE9DF" />
            <stop offset="35%" stopColor="#F7F4EF" />
            <stop offset="100%" stopColor="#E6DDD0" />
          </linearGradient>
        </defs>

        <rect width="640" height="400" fill="#EDE7DD" />
        <rect
          x="18"
          y="18"
          width="604"
          height="364"
          fill="none"
          stroke="#DDD4C7"
          strokeWidth="1"
        />

        <text
          x="36"
          y="44"
          fill="#6B6259"
          fontFamily="'DM Sans', sans-serif"
          fontSize="9"
          letterSpacing="2.4"
        >
          STILL — CARE GUIDE
        </text>
        <text
          x="604"
          y="44"
          textAnchor="end"
          fill="#9A7B4F"
          fontFamily="'DM Sans', sans-serif"
          fontSize="9"
          letterSpacing="2.4"
        >
          ✦ 100% NATURAL SOY
        </text>

        <circle
          cx="320"
          cy="112"
          r="82"
          fill="url(#stillFlameGlow)"
          className="anim-aura-breathe"
        />

        <ellipse
          cx="320"
          cy="326"
          rx="84"
          ry="11"
          fill="#1C1917"
          fillOpacity="0.08"
        />

        <path
          d="M252 162 L252 318 C252 325 282 330 320 330 C358 330 388 325 388 318 L388 162 Z"
          fill="url(#stillVesselShade)"
          stroke="#1C1917"
          strokeWidth="1.2"
          className="care-draw-path"
        />

        <g stroke="#1C1917" strokeOpacity="0.1" strokeWidth="1">
          <line x1="274" y1="175" x2="274" y2="324" />
          <line x1="296" y1="178" x2="296" y2="327" />
          <line x1="344" y1="178" x2="344" y2="327" />
          <line x1="366" y1="175" x2="366" y2="324" />
        </g>

        <rect
          x="280"
          y="214"
          width="80"
          height="62"
          fill="#F7F4EF"
          stroke="#DDD4C7"
          strokeWidth="1"
        />
        <text
          x="320"
          y="243"
          textAnchor="middle"
          fill="#1C1917"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="16"
          letterSpacing="4"
        >
          STILL
        </text>
        <line
          x1="298"
          y1="252"
          x2="342"
          y2="252"
          stroke="#9A7B4F"
          strokeWidth="0.8"
        />
        <text
          x="320"
          y="265"
          textAnchor="middle"
          fill="#6B6259"
          fontFamily="'DM Sans', sans-serif"
          fontSize="6.5"
          letterSpacing="1.8"
        >
          PURE SOY WAX
        </text>

        <ellipse
          cx="320"
          cy="162"
          rx="68"
          ry="14"
          fill="#F3EBDD"
          stroke="#1C1917"
          strokeWidth="1.2"
          className="care-draw-path"
        />
        <ellipse
          cx="320"
          cy="162"
          rx="58"
          ry="10"
          fill="none"
          stroke="#9A7B4F"
          strokeWidth="1"
          strokeDasharray="3 3"
          className="anim-ripple-breathe"
        />

        <line
          x1="320"
          y1="142"
          x2="320"
          y2="162"
          stroke="#1C1917"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <g className="anim-flame-sway">
          <path
            d="M320 96 C332 115 333 134 320 143 C307 134 308 115 320 96 Z"
            fill="#C6934B"
          />
          <path
            d="M320 112 C326 124 326 136 320 141 C314 136 314 124 320 112 Z"
            fill="#F7F4EF"
          />
        </g>

        {/* Callout 01 */}
        <g>
          <line
            x1="176"
            y1="149"
            x2="306"
            y2="149"
            stroke="#9A7B4F"
            strokeWidth="0.9"
            className="care-draw-path"
          />
          <circle
            cx="308"
            cy="149"
            r="3"
            fill="#9A7B4F"
            className="anim-star-breathe"
          />
          <text
            x="38"
            y="138"
            fill="#9A7B4F"
            fontFamily="'DM Sans', sans-serif"
            fontSize="9.5"
            letterSpacing="2"
          >
            01 · TRIM WICK
          </text>
          <text
            x="38"
            y="156"
            fill="#1C1917"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="17"
          >
            Keep at 5mm
          </text>
          <text
            x="38"
            y="172"
            fill="#6B6259"
            fontFamily="'DM Sans', sans-serif"
            fontSize="10"
          >
            Clean, steady flame
          </text>
        </g>

        {/* Callout 02 */}
        <g>
          <line
            x1="382"
            y1="162"
            x2="462"
            y2="162"
            stroke="#9A7B4F"
            strokeWidth="0.9"
            className="care-draw-path"
          />
          <circle cx="380" cy="162" r="2.8" fill="#9A7B4F" />
          <text
            x="472"
            y="152"
            fill="#9A7B4F"
            fontFamily="'DM Sans', sans-serif"
            fontSize="9.5"
            letterSpacing="2"
          >
            02 · FIRST BURN
          </text>
          <text
            x="472"
            y="170"
            fill="#1C1917"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="17"
          >
            Full Melt Pool
          </text>
          <text
            x="472"
            y="186"
            fill="#6B6259"
            fontFamily="'DM Sans', sans-serif"
            fontSize="10"
          >
            2–3 hrs to the edge
          </text>
        </g>

        {/* Callout 03 */}
        <g>
          <line
            x1="392"
            y1="268"
            x2="462"
            y2="268"
            stroke="#9A7B4F"
            strokeWidth="0.9"
            className="care-draw-path"
          />
          <circle cx="390" cy="268" r="2.8" fill="#9A7B4F" />
          <text
            x="472"
            y="258"
            fill="#9A7B4F"
            fontFamily="'DM Sans', sans-serif"
            fontSize="9.5"
            letterSpacing="2"
          >
            03 · BURN SAFELY
          </text>
          <text
            x="472"
            y="276"
            fill="#1C1917"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="17"
          >
            Max 4 Hours
          </text>
          <text
            x="472"
            y="292"
            fill="#6B6259"
            fontFamily="'DM Sans', sans-serif"
            fontSize="10"
          >
            Away from drafts
          </text>
        </g>

        <line
          x1="36"
          y1="354"
          x2="604"
          y2="354"
          stroke="#DDD4C7"
          strokeWidth="0.8"
        />
        <text
          x="320"
          y="370"
          textAnchor="middle"
          fill="#6B6259"
          fontFamily="'DM Sans', sans-serif"
          fontSize="8.5"
          letterSpacing="2.6"
        >
          SOOT-FREE BURN • NATURAL SOY WAX • HANDMADE IN EGYPT
        </text>
      </svg>
    </div>
  );
}

/**
 * Product Detail Modal with Directional Swipe Gallery & Sticky Buy Now / Add to Cart Bar
 */
function ProductModal({ product, onClose, onAddToCart, onBuyNow }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageDirection, setImageDirection] = useState(1);
  const touchStartXRef = useRef(null);

  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0]);
  const [selectedDesign, setSelectedDesign] = useState(
    product.customOptions?.designs[0]
  );
  const [selectedWaxColor, setSelectedWaxColor] = useState(
    product.customOptions?.waxColors[0]
  );
  const [customNote, setCustomNote] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [careOpen, setCareOpen] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setImageDirection(1);
    setSelectedVariant(product.variants?.[0]);
    setSelectedDesign(product.customOptions?.designs[0]);
    setSelectedWaxColor(product.customOptions?.waxColors[0]);
    setCustomNote('');
    setQuantity(1);
    setCareOpen(false);
  }, [product]);

  const activePrice = selectedVariant ? selectedVariant.price : product.price;
  const activeCompare = selectedVariant
    ? selectedVariant.compareAtPrice
    : product.compareAtPrice;

  const handlePrevImage = () => {
    if (product.images.length <= 1) return;
    setImageDirection(-1);
    setActiveImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    if (product.images.length <= 1) return;
    setImageDirection(1);
    setActiveImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const configuredOptions = {
    quantity,
    variant: selectedVariant,
    design: selectedDesign,
    waxColor: selectedWaxColor,
    customNote,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
      className="anim-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/50 p-0 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="anim-modal-in relative flex max-h-[100svh] w-full max-w-5xl flex-col overflow-hidden border border-[#DDD4C7] bg-[#F7F4EF] sm:max-h-[90vh]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className={`absolute top-3 right-3 z-30 flex h-10 w-10 items-center justify-center border border-[#DDD4C7] bg-[#F7F4EF]/90 text-[#1C1917] backdrop-blur-sm hover:border-[#1C1917] sm:top-4 sm:right-4 sm:h-11 sm:w-11 ${PRESS_CLS}`}
        >
          <X strokeWidth={1.25} className="h-4 w-4" />
        </button>

        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12 md:overflow-hidden">
          {/* Left Column: Directional Swipeable Image Gallery */}
          <div className="bg-[#EDE7DD] md:col-span-6 md:flex md:flex-col md:justify-between">
            <div
              className="relative aspect-[4/5] max-h-[340px] w-full select-none overflow-hidden sm:max-h-[440px] md:max-h-none md:flex-1"
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartXRef.current === null) return;
                const diff =
                  touchStartXRef.current - e.changedTouches[0].clientX;
                touchStartXRef.current = null;
                if (Math.abs(diff) > 40) {
                  if (diff > 0) handleNextImage();
                  else handlePrevImage();
                }
              }}
            >
              <img
                key={`${product.id}-img-${activeImageIndex}`}
                src={product.images[activeImageIndex] || MEDIA.fallbackImage}
                onError={handleImgError}
                alt={product.name}
                className={`h-full w-full object-cover ${
                  imageDirection >= 0 ? 'anim-slide-right' : 'anim-slide-left'
                }`}
              />

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous image"
                    className={`absolute top-1/2 left-2.5 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDD4C7]/80 bg-[#F7F4EF]/85 text-[#1C1917] backdrop-blur-sm hover:border-[#1C1917] hover:bg-[#F7F4EF] sm:left-3.5 ${PRESS_CLS}`}
                  >
                    <ChevronLeft strokeWidth={1.4} className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next image"
                    className={`absolute top-1/2 right-2.5 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDD4C7]/80 bg-[#F7F4EF]/85 text-[#1C1917] backdrop-blur-sm hover:border-[#1C1917] hover:bg-[#F7F4EF] sm:right-3.5 ${PRESS_CLS}`}
                  >
                    <ChevronRight strokeWidth={1.4} className="h-4 w-4" />
                  </button>

                  <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#DDD4C7]/80 bg-[#F7F4EF]/85 px-3 py-1.5 backdrop-blur-sm">
                    {product.images.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setImageDirection(idx >= activeImageIndex ? 1 : -1);
                          setActiveImageIndex(idx);
                        }}
                        aria-label={`Go to image ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeImageIndex === idx
                            ? 'w-4 bg-[#1C1917]'
                            : 'w-1.5 bg-[#6B6259]/45 hover:bg-[#1C1917]/70'
                        }`}
                      />
                    ))}
                    <span className="ml-1 text-[9px] tabular-nums tracking-[0.12em] text-[#6B6259]">
                      {activeImageIndex + 1} / {product.images.length}
                    </span>
                  </div>
                </>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-2 border-t border-[#DDD4C7] bg-[#F7F4EF] px-3 py-2.5">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setImageDirection(idx >= activeImageIndex ? 1 : -1);
                      setActiveImageIndex(idx);
                    }}
                    aria-label={`View image ${idx + 1}`}
                    className={`aspect-[4/5] w-12 overflow-hidden border sm:w-14 ${PRESS_CLS} ${
                      activeImageIndex === idx
                        ? 'border-[#1C1917] ring-1 ring-[#1C1917]'
                        : 'border-[#DDD4C7] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      onError={handleImgError}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Scrollable Details */}
          <div className="flex flex-col p-5 pb-6 sm:p-8 md:col-span-6 md:overflow-y-auto">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              {product.category} • {product.mood}
            </p>

            <h2 className="font-editorial mt-1.5 text-2xl font-light text-[#1C1917] sm:mt-2 sm:text-4xl">
              {product.name}
            </h2>

            <div
              key={`price-${activePrice}`}
              className="anim-price-pop mt-2.5 flex items-baseline gap-3 tabular-nums"
            >
              <span className="text-lg font-medium text-[#1C1917]">
                {formatCurrency(activePrice)}
              </span>
              {activeCompare && activeCompare > activePrice && (
                <span className="text-sm text-[#8C8277] line-through">
                  {formatCurrency(activeCompare)}
                </span>
              )}
            </div>

            <div className="mt-3.5 flex items-center gap-4 border-t border-b border-[#DDD4C7] py-2 text-[11px] uppercase tracking-[0.14em] text-[#6B6259]">
              <span>Size: {product.weight}</span>
              <span>•</span>
              <span>Burn Time: {product.burnTime}</span>
            </div>

            <p className="mt-4 text-xs font-light leading-[1.7] text-[#6B6259] sm:text-[13px]">
              {product.description}
            </p>

            {/* Scent Notes */}
            <div className="mt-5 border-t border-b border-[#DDD4C7] py-3.5">
              <p className="mb-2.5 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                Scent Notes
              </p>
              <div className="divide-y divide-[#DDD4C7]/70">
                {[
                  { label: 'Top', value: product.scentPyramid.top },
                  { label: 'Middle', value: product.scentPyramid.heart },
                  { label: 'Base', value: product.scentPyramid.base },
                ].map((tier) => (
                  <div
                    key={tier.label}
                    className="flex flex-col justify-between gap-0.5 py-2 sm:flex-row sm:items-center"
                  >
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#6B6259]">
                      {tier.label}
                    </span>
                    <span className="font-editorial text-base text-[#1C1917]">
                      {tier.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#1C1917]">
                  Choose Option
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`min-h-[44px] rounded-[2px] border px-3.5 py-2 text-xs ${PRESS_CLS} ${
                          isSelected
                            ? 'border-[#1C1917] bg-[#1C1917] text-[#F7F4EF]'
                            : 'border-[#DDD4C7] bg-transparent text-[#1C1917] hover:border-[#9A7B4F]'
                        }`}
                      >
                        {variant.label} — {formatCurrency(variant.price)}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom Designs & Wax Colors */}
            {product.customOptions && (
              <div className="mt-5 space-y-4">
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#1C1917]">
                    Choose Design:{' '}
                    <span className="text-[#9A7B4F]">{selectedDesign}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {product.customOptions.designs.map((design) => (
                      <button
                        key={design}
                        type="button"
                        onClick={() => setSelectedDesign(design)}
                        className={`min-h-[44px] rounded-[2px] border px-3 py-2 text-left text-xs ${PRESS_CLS} ${
                          selectedDesign === design
                            ? 'border-[#1C1917] bg-[#1C1917] text-[#F7F4EF]'
                            : 'border-[#DDD4C7] text-[#1C1917] hover:border-[#9A7B4F]'
                        }`}
                      >
                        {design}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#1C1917]">
                    Choose Wax Color:{' '}
                    <span className="text-[#9A7B4F]">
                      {selectedWaxColor?.name}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {product.customOptions.waxColors.map((color) => {
                      const isSelected = selectedWaxColor?.name === color.name;
                      return (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setSelectedWaxColor(color)}
                          title={color.name}
                          aria-label={`Select wax color ${color.name}`}
                          className={`flex h-11 w-11 items-center justify-center rounded-full border p-1 ${PRESS_CLS} ${
                            isSelected
                              ? 'anim-bronze-pulse border-[#9A7B4F] ring-1 ring-[#9A7B4F]'
                              : 'border-[#DDD4C7]'
                          }`}
                        >
                          <span
                            className="h-full w-full rounded-full border border-black/10"
                            style={{ backgroundColor: color.hex }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Custom Event Note */}
            {product.requiresCustomNote && (
              <div className="mt-5">
                <label
                  htmlFor="bespoke-note"
                  className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#1C1917]"
                >
                  Event Date, Theme & Ribbon Color
                </label>
                <textarea
                  id="bespoke-note"
                  rows={3}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g. Baby Shower on May 14 — Safari Giraffe & Lion theme with sage green ribbon"
                  className="w-full rounded-[2px] border border-[#DDD4C7] bg-[#EDE7DD]/40 p-3 text-base text-[#1C1917] placeholder:text-[#6B6259]/70 focus:border-[#9A7B4F] focus:outline-none sm:text-xs"
                />
              </div>
            )}

            {/* Collapsible Candle Care Accordion */}
            <div className="mt-6 border-t border-[#DDD4C7]">
              <button
                type="button"
                onClick={() => setCareOpen((prev) => !prev)}
                aria-expanded={careOpen}
                className="flex min-h-[44px] w-full items-center justify-between py-3 text-left text-[10px] uppercase tracking-[0.18em] text-[#1C1917]"
              >
                <span>How to Care for Your Candle</span>
                <ChevronDown
                  strokeWidth={1.25}
                  className={`h-4 w-4 text-[#6B6259] transition-transform duration-300 ${
                    careOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  careOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-2 pb-4 text-xs font-light leading-relaxed text-[#6B6259]">
                    {RITUAL_CONTENT.steps.map((step) => (
                      <p key={step.number}>
                        <span className="font-medium text-[#1C1917]">
                          {step.number}. {step.title}:
                        </span>{' '}
                        {step.description}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Purchase Bar: Qty + Add to Cart + Primary Buy Now */}
        <div className="sticky bottom-0 shrink-0 border-t border-[#DDD4C7] bg-[#F7F4EF]/95 px-3.5 py-3 backdrop-blur-md sm:px-6 sm:py-4">
          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
            <div className="flex h-11 shrink-0 items-center border border-[#DDD4C7] bg-[#F7F4EF] sm:h-12">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className={`flex h-full w-9 items-center justify-center text-[#1C1917] hover:bg-[#EDE7DD] sm:w-10 ${PRESS_CLS}`}
              >
                <Minus strokeWidth={1.25} className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-xs tabular-nums sm:w-8">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className={`flex h-full w-9 items-center justify-center text-[#1C1917] hover:bg-[#EDE7DD] sm:w-10 ${PRESS_CLS}`}
              >
                <Plus strokeWidth={1.25} className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => onAddToCart(product, configuredOptions)}
              className={`flex h-11 flex-1 items-center justify-center rounded-[2px] border border-[#1C1917] bg-transparent px-3 text-[10px] uppercase tracking-[0.14em] text-[#1C1917] hover:bg-[#EDE7DD] disabled:cursor-not-allowed disabled:opacity-50 sm:h-12 sm:text-[11px] sm:tracking-[0.18em] ${PRESS_CLS}`}
            >
              Add to Cart
            </button>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => onBuyNow(product, configuredOptions)}
              className={`sheen-btn flex h-11 flex-[1.35] items-center justify-center rounded-[2px] border border-[#1C1917] bg-[#1C1917] px-3 text-[10px] uppercase tracking-[0.14em] text-[#F7F4EF] hover:border-[#9A7B4F] hover:bg-[#9A7B4F] disabled:cursor-not-allowed disabled:opacity-50 sm:h-12 sm:text-[11px] sm:tracking-[0.18em] ${PRESS_CLS}`}
            >
              {!product.inStock
                ? 'Sold Out'
                : `Buy Now • ${formatCurrency(activePrice * quantity)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Center-Screen Added-to-Cart Confirmation Modal
 */
function AddedToCartModal({
  prompt,
  freeGiftWrapUnlocked,
  remainingForFreeGiftWrap,
  freeGiftWrapProgress,
  onGoToCart,
  onKeepShopping,
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Added to Cart"
      onClick={onKeepShopping}
      className="anim-backdrop-in fixed inset-0 z-[60] flex items-center justify-center bg-[#1C1917]/50 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="anim-modal-in w-full max-w-md border border-[#DDD4C7] bg-[#F7F4EF] p-5 sm:p-6"
      >
        <div className="flex items-start gap-3.5">
          <div className="aspect-[4/5] w-16 shrink-0 overflow-hidden border border-[#DDD4C7] bg-[#EDE7DD]">
            <img
              src={prompt.image || MEDIA.fallbackImage}
              onError={handleImgError}
              alt={prompt.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              <Check strokeWidth={1.6} className="h-3.5 w-3.5" />
              <span>Added to your cart</span>
            </p>
            <h3 className="font-editorial mt-1 text-xl leading-snug text-[#1C1917]">
              {prompt.name}
            </h3>
            <p className="mt-0.5 text-xs tabular-nums text-[#6B6259]">
              Qty {prompt.quantity} •{' '}
              {formatCurrency(prompt.unitPrice * prompt.quantity)}
            </p>
          </div>
        </div>

        {/* Live Free Gift Wrap Upsell Progress */}
        <div className="mt-4 border border-[#DDD4C7] bg-[#EDE7DD]/60 px-3.5 py-2.5">
          <p className="text-[11px] text-[#1C1917]">
            {freeGiftWrapUnlocked ? (
              <span className="inline-flex items-center gap-1.5 text-[#9A7B4F]">
                <span className="anim-star-breathe">✦</span>
                <span>Free gift wrap unlocked</span>
              </span>
            ) : (
              <>
                Add{' '}
                <span className="font-medium tabular-nums">
                  {formatCurrency(remainingForFreeGiftWrap)}
                </span>{' '}
                more for free gift wrap
              </>
            )}
          </p>
          <div className="relative mt-2 h-[2px] w-full overflow-hidden bg-[#DDD4C7]">
            <div
              className={`relative h-full bg-[#9A7B4F] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                freeGiftWrapUnlocked ? 'anim-shimmer' : ''
              }`}
              style={{ width: `${freeGiftWrapProgress}%` }}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onKeepShopping}
            className={`flex h-11 items-center justify-center rounded-[2px] border border-[#DDD4C7] bg-transparent text-[10px] uppercase tracking-[0.16em] text-[#1C1917] hover:border-[#1C1917] sm:text-[11px] ${PRESS_CLS}`}
          >
            Keep Shopping
          </button>
          <button
            type="button"
            onClick={onGoToCart}
            className={`sheen-btn flex h-11 items-center justify-center rounded-[2px] border border-[#1C1917] bg-[#1C1917] text-[10px] uppercase tracking-[0.16em] text-[#F7F4EF] hover:border-[#9A7B4F] hover:bg-[#9A7B4F] sm:text-[11px] ${PRESS_CLS}`}
          >
            Go to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Slide-Over Cart Drawer
 */
function CartDrawer({
  items,
  itemCount,
  subtotal,
  giftNote,
  setGiftNote,
  freeGiftWrapUnlocked,
  remainingForFreeGiftWrap,
  freeGiftWrapProgress,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
  onCheckout,
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={onClose}
      className="anim-backdrop-in fixed inset-0 z-50 flex justify-end bg-[#1C1917]/45 backdrop-blur-sm"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="anim-drawer-in flex h-full w-full max-w-md flex-col border-l border-[#DDD4C7] bg-[#F7F4EF]"
      >
        <div className="flex items-center justify-between border-b border-[#DDD4C7] px-5 py-4 sm:px-6 sm:py-5">
          <h2 className="font-editorial text-2xl font-light text-[#1C1917]">
            Your Cart ({itemCount})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className={`flex h-11 w-11 items-center justify-center text-[#1C1917] hover:text-[#9A7B4F] ${PRESS_CLS}`}
          >
            <X strokeWidth={1.25} className="h-5 w-5" />
          </button>
        </div>

        {/* Free Gift Wrap Progress */}
        <div className="border-b border-[#DDD4C7] bg-[#EDE7DD]/55 px-5 py-3 sm:px-6 sm:py-3.5">
          <p className="text-[11px] text-[#1C1917]">
            {freeGiftWrapUnlocked ? (
              <span className="inline-flex items-center gap-1.5 text-[#9A7B4F]">
                <span className="anim-star-breathe">✦</span>
                <span>Free gift wrap unlocked</span>
              </span>
            ) : (
              <>
                Add{' '}
                <span className="font-medium tabular-nums">
                  {formatCurrency(remainingForFreeGiftWrap)}
                </span>{' '}
                more for free gift wrap
              </>
            )}
          </p>
          <div className="relative mt-2 h-[2px] w-full overflow-hidden bg-[#DDD4C7]">
            <div
              className={`relative h-full bg-[#9A7B4F] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                freeGiftWrapUnlocked ? 'anim-shimmer' : ''
              }`}
              style={{ width: `${freeGiftWrapProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-editorial text-2xl font-light text-[#1C1917]">
                Your cart is empty.
              </p>
              <p className="mt-2 max-w-xs text-xs font-light text-[#6B6259]">
                Browse our handmade soy candles or take the Scent Quiz to find
                your favorite.
              </p>
              <a
                href="#collections"
                onClick={onClose}
                className={`mt-6 inline-flex min-h-[44px] items-center rounded-[2px] border border-[#1C1917] px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F7F4EF] ${PRESS_CLS}`}
              >
                Shop Candles
              </a>
            </div>
          ) : (
            <div className="space-y-5 sm:space-y-6">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="anim-fade-soft flex gap-3.5 border-b border-[#DDD4C7] pb-5 sm:gap-4 sm:pb-6"
                >
                  <div className="aspect-[4/5] w-20 shrink-0 overflow-hidden border border-[#DDD4C7] bg-[#EDE7DD]">
                    <img
                      src={item.image || MEDIA.fallbackImage}
                      onError={handleImgError}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-editorial text-lg leading-snug text-[#1C1917]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Remove ${item.name}`}
                          className={`-mt-1 -mr-1 flex h-9 w-9 items-center justify-center text-[#6B6259] hover:text-[#1C1917] ${PRESS_CLS}`}
                        >
                          <Trash2 strokeWidth={1.25} className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-1 space-y-0.5 text-[11px] text-[#6B6259]">
                        {item.selectedVariant && (
                          <p>{item.selectedVariant.label}</p>
                        )}
                        {item.selectedDesign && (
                          <p>Design: {item.selectedDesign}</p>
                        )}
                        {item.selectedWaxColor && (
                          <p className="flex items-center gap-1.5">
                            <span>Wax: {item.selectedWaxColor.name}</span>
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full border border-black/15"
                              style={{
                                backgroundColor: item.selectedWaxColor.hex,
                              }}
                            />
                          </p>
                        )}
                        {item.customNote && (
                          <p className="italic">
                            Note: &ldquo;{item.customNote}&rdquo;
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex h-9 items-center border border-[#DDD4C7]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.cartItemId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className={`flex h-full w-8 items-center justify-center text-[#1C1917] hover:bg-[#EDE7DD] ${PRESS_CLS}`}
                        >
                          <Minus strokeWidth={1.25} className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-[11px] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.cartItemId, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className={`flex h-full w-8 items-center justify-center text-[#1C1917] hover:bg-[#EDE7DD] ${PRESS_CLS}`}
                        >
                          <Plus strokeWidth={1.25} className="h-3 w-3" />
                        </button>
                      </div>

                      <p className="text-xs font-medium tabular-nums text-[#1C1917]">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-1">
                <label
                  htmlFor="gift-card-note"
                  className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#1C1917]"
                >
                  Add a Gift Card Message (Optional)
                </label>
                <textarea
                  id="gift-card-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write a personal message to include on your gift card..."
                  className="w-full rounded-[2px] border border-[#DDD4C7] bg-[#EDE7DD]/40 p-3 text-base text-[#1C1917] placeholder:text-[#6B6259]/70 focus:border-[#9A7B4F] focus:outline-none sm:text-xs"
                />
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#DDD4C7] bg-[#F7F4EF] px-5 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.16em] text-[#6B6259]">
                Subtotal
              </span>
              <span className="text-sm font-medium tabular-nums text-[#1C1917]">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#6B6259]">
              Shipping calculated at checkout.
            </p>

            <button
              type="button"
              onClick={onCheckout}
              className={`sheen-btn mt-4 flex h-12 w-full items-center justify-center rounded-[2px] border border-[#1C1917] bg-[#1C1917] text-[11px] uppercase tracking-[0.2em] text-[#F7F4EF] hover:bg-transparent hover:text-[#1C1917] ${PRESS_CLS}`}
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

/**
 * Checkout & Locked WhatsApp Receipt Modal (No Image Upload, Deposit-Ready)
 */
function CheckoutModal({
  cartItems,
  subtotal,
  giftNote,
  freeGiftWrapUnlocked,
  onClose,
  onOrderCompleteCleanup,
}) {
  const defaultGov = SITE_CONFIG.shipping.governorates[0];
  const checkoutScrollRef = useRef(null);
  const checkoutErrorRef = useRef(null);

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [governorateId, setGovernorateId] = useState(defaultGov.id);
  const [address, setAddress] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [copied, setCopied] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [errorField, setErrorField] = useState(null);
  const [errorPulseKey, setErrorPulseKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [whatsappClicked, setWhatsappClicked] = useState(false);

  const selectedGov =
    SITE_CONFIG.shipping.governorates.find((g) => g.id === governorateId) ??
    defaultGov;
  const shippingFee = selectedGov.fee;
  const grandTotal = subtotal + shippingFee;

  const isDigitalPayment =
    paymentMethod === 'InstaPay' || paymentMethod === 'Digital Wallet';
  const isCodWithDeposit =
    paymentMethod === 'Cash on Delivery' &&
    SITE_CONFIG.payment.codDepositRequired;

  const triggerValidationError = (message, field) => {
    setCheckoutError(message);
    setErrorField(field);
    setErrorPulseKey((prev) => prev + 1);
    requestAnimationFrame(() => {
      if (checkoutScrollRef.current) {
        checkoutScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (checkoutErrorRef.current) {
        checkoutErrorRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }
    });
  };

  const handleCopyNumber = async () => {
    const ok = await copyTextSafe(SITE_CONFIG.payment.transferNumber);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCheckoutError('');
    setErrorField(null);

    if (!fullName.trim()) {
      triggerValidationError('Please enter your full name.', 'fullName');
      return;
    }
    if (!isValidEgyptianMobile(mobile)) {
      triggerValidationError(
        'Please enter a valid 11-digit Egyptian mobile number (e.g., 0109 700 9037).',
        'mobile'
      );
      return;
    }
    if (address.trim().length < 8) {
      triggerValidationError(
        'Please enter your full street address, building, and apartment.',
        'address'
      );
      return;
    }

    setIsSubmitting(true);

    const payload = {
      orderId: generateOrderId(),
      timestamp: new Date().toISOString(),
      customer: {
        fullName: fullName.trim(),
        mobile: normalizeArabicDigits(mobile.trim()),
        governorateId: selectedGov.id,
        governorateLabel: selectedGov.label,
        address: address.trim(),
        deliveryNotes: deliveryNotes.trim(),
        paymentMethod,
      },
      items: cartItems,
      giftNote,
      subtotal,
      shippingFee,
      grandTotal,
      freeGiftWrapUnlocked,
      codDepositApplied:
        paymentMethod === 'Cash on Delivery' &&
        SITE_CONFIG.payment.codDepositRequired,
    };

    if (SITE_CONFIG.webhookUrl.trim().length > 0) {
      try {
        await fetch(SITE_CONFIG.webhookUrl.trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      } catch {
        // Never block checkout if webhook fails
      }
    }

    setIsSubmitting(false);
    setWhatsappClicked(false);
    setCompletedOrder(payload);
    if (checkoutScrollRef.current) {
      checkoutScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDone = () => {
    onOrderCompleteCleanup();
    onClose();
  };

  const receiptIsDigital =
    completedOrder &&
    (completedOrder.customer.paymentMethod === 'InstaPay' ||
      completedOrder.customer.paymentMethod === 'Digital Wallet');

  const receiptIsCodDeposit =
    completedOrder &&
    completedOrder.customer.paymentMethod === 'Cash on Delivery' &&
    completedOrder.codDepositApplied;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={completedOrder ? undefined : onClose}
      className="anim-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 p-0 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={checkoutScrollRef}
        onClick={(e) => e.stopPropagation()}
        className="anim-modal-in relative max-h-[100svh] w-full max-w-4xl overflow-y-auto border border-[#DDD4C7] bg-[#F7F4EF] sm:max-h-[92vh]"
      >
        {/* Hide close button once order is submitted */}
        {!completedOrder && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className={`absolute top-3.5 right-3.5 z-20 flex h-11 w-11 items-center justify-center border border-[#DDD4C7] bg-[#F7F4EF] text-[#1C1917] hover:border-[#1C1917] sm:top-4 sm:right-4 ${PRESS_CLS}`}
          >
            <X strokeWidth={1.25} className="h-4 w-4" />
          </button>
        )}

        {completedOrder ? (
          /* ---------------- LOCKED ORDER RECEIPT ---------------- */
          <div className="anim-fade-soft p-5 sm:p-10">
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#9A7B4F] text-[#9A7B4F]">
                {whatsappClicked ? (
                  <Check strokeWidth={1.5} className="h-5 w-5" />
                ) : (
                  <MessageCircle strokeWidth={1.4} className="h-5 w-5" />
                )}
              </div>

              <p className="mt-3.5 text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                {whatsappClicked ? '✦ WHATSAPP OPENED ✓' : '✦ LAST STEP'}
              </p>

              <h2 className="font-editorial mt-1.5 text-3xl font-light text-[#1C1917] sm:text-4xl">
                Thank you, {completedOrder.customer.fullName.split(' ')[0]}.
              </h2>

              <p className="mt-1.5 text-xs text-[#6B6259]">
                Order Reference:{' '}
                <span className="font-medium text-[#1C1917]">
                  {completedOrder.orderId}
                </span>
              </p>

              {/* Simple 2-Step Instructions */}
              <div className="mt-5 border border-[#9A7B4F] bg-[#EDE7DD]/65 px-4 py-3.5 text-left text-xs leading-relaxed text-[#1C1917]">
                {receiptIsDigital ? (
                  <>
                    <p>
                      <strong className="font-medium">1.</strong> Tap{' '}
                      <strong className="font-medium">Send on WhatsApp</strong>{' '}
                      and send your order.
                    </p>
                    <p className="mt-1.5">
                      <strong className="font-medium">2.</strong> Send the{' '}
                      <strong className="font-medium">screenshot</strong> in the
                      same chat to confirm.
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#DDD4C7] pt-2.5">
                      <span className="text-[11px] tabular-nums text-[#6B6259]">
                        {completedOrder.customer.paymentMethod}:{' '}
                        <strong className="font-medium text-[#1C1917]">
                          {SITE_CONFIG.payment.transferDisplay}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyNumber}
                        className={`inline-flex h-8 items-center gap-1 rounded-[2px] border px-2.5 text-[10px] uppercase tracking-[0.14em] ${PRESS_CLS} ${
                          copied
                            ? 'border-[#9A7B4F] bg-[#9A7B4F] text-[#F7F4EF]'
                            : 'border-[#1C1917] bg-[#F7F4EF] text-[#1C1917]'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check strokeWidth={1.5} className="h-3 w-3" />
                            <span>Copied ✓</span>
                          </>
                        ) : (
                          <>
                            <Copy strokeWidth={1.3} className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </>
                ) : receiptIsCodDeposit ? (
                  <>
                    <p>
                      <strong className="font-medium">1.</strong> Tap{' '}
                      <strong className="font-medium">Send on WhatsApp</strong>{' '}
                      and send your order.
                    </p>
                    <p className="mt-1.5">
                      <strong className="font-medium">2.</strong> Send the{' '}
                      <strong className="font-medium tabular-nums">
                        {formatCurrency(completedOrder.shippingFee)}
                      </strong>{' '}
                      shipping screenshot in the same chat to confirm.
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#DDD4C7] pt-2.5">
                      <span className="text-[11px] tabular-nums text-[#6B6259]">
                        InstaPay / Wallet:{' '}
                        <strong className="font-medium text-[#1C1917]">
                          {SITE_CONFIG.payment.transferDisplay}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyNumber}
                        className={`inline-flex h-8 items-center gap-1 rounded-[2px] border px-2.5 text-[10px] uppercase tracking-[0.14em] ${PRESS_CLS} ${
                          copied
                            ? 'border-[#9A7B4F] bg-[#9A7B4F] text-[#F7F4EF]'
                            : 'border-[#1C1917] bg-[#F7F4EF] text-[#1C1917]'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check strokeWidth={1.5} className="h-3 w-3" />
                            <span>Copied ✓</span>
                          </>
                        ) : (
                          <>
                            <Copy strokeWidth={1.3} className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </>
                ) : (
                  <p>
                    Tap{' '}
                    <strong className="font-medium">Send on WhatsApp</strong>{' '}
                    and send your order to confirm delivery.
                  </p>
                )}
              </div>

              <a
                href={buildOrderWhatsAppUrl(completedOrder)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setWhatsappClicked(true)}
                className={`sheen-btn mt-5 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[2px] border border-[#1C1917] bg-[#1C1917] px-6 text-[11px] uppercase tracking-[0.2em] text-[#F7F4EF] hover:border-[#9A7B4F] hover:bg-[#9A7B4F] ${PRESS_CLS}`}
              >
                <MessageCircle strokeWidth={1.4} className="h-4 w-4" />
                <span>
                  {whatsappClicked
                    ? 'Open WhatsApp Again'
                    : 'Send on WhatsApp'}
                </span>
              </a>

              {whatsappClicked && (
                <div className="anim-fade-soft mt-4 space-y-3">
                  <p className="text-[11px] text-[#9A7B4F]">
                    WhatsApp opened ✓ — once you send the message, we’ll reply
                    shortly to confirm your delivery.
                  </p>
                  <button
                    type="button"
                    onClick={handleDone}
                    className={`inline-flex h-11 w-full items-center justify-center rounded-[2px] border border-[#DDD4C7] bg-transparent px-6 text-[11px] uppercase tracking-[0.2em] text-[#1C1917] hover:border-[#1C1917] ${PRESS_CLS}`}
                  >
                    Done — Back to Store
                  </button>
                </div>
              )}
            </div>

            {/* Itemized Receipt Breakdown */}
            <div className="mx-auto mt-7 max-w-xl border border-[#DDD4C7] bg-[#EDE7DD]/45 p-4 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#DDD4C7] pb-3 text-[10px] uppercase tracking-[0.18em] text-[#6B6259]">
                <span>Order Summary</span>
                <span>{completedOrder.orderId}</span>
              </div>

              <div className="divide-y divide-[#DDD4C7]/70 py-1.5">
                {completedOrder.items.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex items-start justify-between gap-4 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-medium text-[#1C1917]">
                        {item.quantity} × {item.name}
                      </p>
                      {item.selectedVariant && (
                        <p className="text-[11px] text-[#6B6259]">
                          {item.selectedVariant.label}
                        </p>
                      )}
                      {item.selectedDesign && (
                        <p className="text-[11px] text-[#6B6259]">
                          Design: {item.selectedDesign}
                        </p>
                      )}
                      {item.selectedWaxColor && (
                        <p className="text-[11px] text-[#6B6259]">
                          Wax Color: {item.selectedWaxColor.name}
                        </p>
                      )}
                      {item.customNote && (
                        <p className="text-[11px] italic text-[#6B6259]">
                          &ldquo;{item.customNote}&rdquo;
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 tabular-nums text-[#1C1917]">
                      {formatCurrency(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-[#DDD4C7] pt-3 text-xs">
                <div className="flex justify-between text-[#6B6259]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">
                    {formatCurrency(completedOrder.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#6B6259]">
                  <span>
                    Shipping ({completedOrder.customer.governorateLabel})
                  </span>
                  <span className="tabular-nums">
                    {formatCurrency(completedOrder.shippingFee)}
                  </span>
                </div>
                {completedOrder.freeGiftWrapUnlocked && (
                  <div className="flex justify-between text-[#9A7B4F]">
                    <span>Gift Wrap</span>
                    <span>Free</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#DDD4C7] pt-2.5 text-sm font-medium text-[#1C1917]">
                  <span>Total</span>
                  <span className="tabular-nums">
                    {formatCurrency(completedOrder.grandTotal)}
                  </span>
                </div>

                {receiptIsCodDeposit && (
                  <div className="space-y-1.5 border-t border-[#DDD4C7]/70 pt-2.5 text-[11px]">
                    <div className="flex justify-between text-[#9A7B4F]">
                      <span>Shipping Deposit (Now)</span>
                      <span className="font-medium tabular-nums">
                        {formatCurrency(completedOrder.shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#1C1917]">
                      <span>Remaining on Delivery</span>
                      <span className="font-medium tabular-nums">
                        {formatCurrency(completedOrder.subtotal)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-[#DDD4C7] pt-3 text-[11px] leading-relaxed text-[#6B6259]">
                <p>
                  <strong className="font-medium text-[#1C1917]">
                    Delivery:
                  </strong>{' '}
                  {completedOrder.customer.address},{' '}
                  {completedOrder.customer.governorateLabel} (
                  {completedOrder.customer.mobile})
                </p>
                <p className="mt-1">
                  <strong className="font-medium text-[#1C1917]">
                    Payment:
                  </strong>{' '}
                  {completedOrder.customer.paymentMethod}
                </p>
                {completedOrder.giftNote?.trim() && (
                  <p className="mt-1 italic">
                    Gift Card: &ldquo;{completedOrder.giftNote.trim()}&rdquo;
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* ---------------- CHECKOUT FORM ---------------- */
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-5 sm:p-8 lg:col-span-7"
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                ✦ CHECKOUT
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-light text-[#1C1917]">
                Delivery Details
              </h2>

              {checkoutError && (
                <div
                  key={errorPulseKey}
                  ref={checkoutErrorRef}
                  role="alert"
                  className="anim-fade-soft mt-4 border border-[#8B2626]/40 bg-[#8B2626]/5 px-4 py-3 text-xs text-[#8B2626]"
                >
                  {checkoutError}
                </div>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errorField === 'fullName') setErrorField(null);
                    }}
                    placeholder="Nour El-Din Mansour"
                    className={`h-11 w-full rounded-[2px] border px-3.5 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs ${
                      errorField === 'fullName'
                        ? 'border-[#8B2626] bg-[#8B2626]/[0.03]'
                        : 'border-[#DDD4C7] bg-transparent'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="checkout-mobile"
                      className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="checkout-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value);
                        if (errorField === 'mobile') setErrorField(null);
                      }}
                      placeholder="0109 700 9037"
                      className={`h-11 w-full rounded-[2px] border px-3.5 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs ${
                        errorField === 'mobile'
                          ? 'border-[#8B2626] bg-[#8B2626]/[0.03]'
                          : 'border-[#DDD4C7] bg-transparent'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-gov"
                      className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                    >
                      Governorate *
                    </label>
                    <select
                      id="checkout-gov"
                      value={governorateId}
                      onChange={(e) => setGovernorateId(e.target.value)}
                      className="h-11 w-full rounded-[2px] border border-[#DDD4C7] bg-[#F7F4EF] px-3 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs"
                    >
                      {SITE_CONFIG.shipping.governorates.map((gov) => (
                        <option key={gov.id} value={gov.id}>
                          {gov.label} — {formatCurrency(gov.fee)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                  >
                    Street Address, Building & Apartment *
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errorField === 'address') setErrorField(null);
                    }}
                    placeholder="e.g. 14 Hassan Sabry St, Zamalek, Bldg 4, Apt 12"
                    className={`w-full rounded-[2px] border p-3 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs ${
                      errorField === 'address'
                        ? 'border-[#8B2626] bg-[#8B2626]/[0.03]'
                        : 'border-[#DDD4C7] bg-transparent'
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                  >
                    Delivery Notes (Optional)
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="Preferred delivery time or building instructions"
                    className="h-11 w-full rounded-[2px] border border-[#DDD4C7] bg-transparent px-3.5 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs"
                  />
                </div>

                {/* 3 Payment Methods */}
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-[#6B6259]">
                    Payment Method
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {['Cash on Delivery', 'InstaPay', 'Digital Wallet'].map(
                      (method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => {
                            setPaymentMethod(method);
                            setCheckoutError('');
                          }}
                          className={`min-h-[44px] rounded-[2px] border px-3 py-2 text-center text-xs ${PRESS_CLS} ${
                            paymentMethod === method
                              ? 'border-[#1C1917] bg-[#1C1917] text-[#F7F4EF]'
                              : 'border-[#DDD4C7] text-[#1C1917] hover:border-[#9A7B4F]'
                          }`}
                        >
                          {method}
                        </button>
                      )
                    )}
                  </div>

                  {/* InstaPay / Digital Wallet Transfer Box */}
                  {isDigitalPayment && (
                    <div className="anim-fade-soft mt-3 space-y-2.5 border border-[#DDD4C7] bg-[#EDE7DD]/70 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B6259]">
                            Send {formatCurrency(grandTotal)} to {paymentMethod}
                          </p>
                          <p className="mt-0.5 text-sm font-medium tabular-nums text-[#1C1917]">
                            {SITE_CONFIG.payment.transferDisplay}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyNumber}
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] ${PRESS_CLS} ${
                            copied
                              ? 'anim-bronze-pulse border-[#9A7B4F] bg-[#9A7B4F] text-[#F7F4EF]'
                              : 'border-[#1C1917] bg-[#F7F4EF] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F7F4EF]'
                          }`}
                        >
                          {copied ? (
                            <>
                              <Check strokeWidth={1.5} className="h-3.5 w-3.5" />
                              <span>Copied ✓</span>
                            </>
                          ) : (
                            <>
                              <Copy strokeWidth={1.3} className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="border-t border-[#DDD4C7] pt-2.5 text-[11px] leading-relaxed text-[#6B6259]">
                        Transfer now, then send the{' '}
                        <strong className="font-medium text-[#1C1917]">
                          screenshot
                        </strong>{' '}
                        on WhatsApp.
                      </p>
                    </div>
                  )}

                  {/* Cash on Delivery Shipping Deposit Box */}
                  {isCodWithDeposit && (
                    <div className="anim-fade-soft mt-3 space-y-3 border border-[#DDD4C7] bg-[#EDE7DD]/70 p-4">
                      <div className="grid grid-cols-2 gap-3 border-b border-[#DDD4C7] pb-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A7B4F]">
                            Pay now (Shipping Deposit)
                          </p>
                          <p className="mt-1 text-sm font-medium tabular-nums text-[#1C1917]">
                            {formatCurrency(shippingFee)}
                          </p>
                        </div>
                        <div className="border-l border-[#DDD4C7] pl-3">
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B6259]">
                            Pay on Delivery
                          </p>
                          <p className="mt-1 text-sm font-medium tabular-nums text-[#1C1917]">
                            {formatCurrency(subtotal)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B6259]">
                            InstaPay / Digital Wallet
                          </p>
                          <p className="mt-0.5 text-sm font-medium tabular-nums text-[#1C1917]">
                            {SITE_CONFIG.payment.transferDisplay}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyNumber}
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] ${PRESS_CLS} ${
                            copied
                              ? 'anim-bronze-pulse border-[#9A7B4F] bg-[#9A7B4F] text-[#F7F4EF]'
                              : 'border-[#1C1917] bg-[#F7F4EF] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F7F4EF]'
                          }`}
                        >
                          {copied ? (
                            <>
                              <Check strokeWidth={1.5} className="h-3.5 w-3.5" />
                              <span>Copied ✓</span>
                            </>
                          ) : (
                            <>
                              <Copy strokeWidth={1.3} className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="border-t border-[#DDD4C7] pt-2.5 text-[11px] leading-relaxed text-[#6B6259]">
                        Send shipping fee now via InstaPay or Digital Wallet,
                        then send the{' '}
                        <strong className="font-medium text-[#1C1917]">
                          screenshot
                        </strong>{' '}
                        on WhatsApp.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || cartItems.length === 0}
                className={`sheen-btn mt-6 flex h-12 w-full items-center justify-center rounded-[2px] border border-[#1C1917] bg-[#1C1917] text-[11px] uppercase tracking-[0.2em] text-[#F7F4EF] hover:border-[#9A7B4F] hover:bg-[#9A7B4F] disabled:opacity-50 ${PRESS_CLS}`}
              >
                {isSubmitting
                  ? 'Preparing Order...'
                  : `Place Order — ${formatCurrency(grandTotal)}`}
              </button>
            </form>

            {/* Right Column: Order Summary */}
            <div className="border-t border-[#DDD4C7] bg-[#EDE7DD]/60 p-5 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B6259]">
                Order Summary
              </p>

              <div className="mt-4 max-h-60 space-y-3 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex items-start justify-between gap-3 border-b border-[#DDD4C7] pb-3 text-xs"
                  >
                    <div>
                      <p className="font-medium text-[#1C1917]">
                        {item.quantity} × {item.name}
                      </p>
                      {(item.selectedVariant ||
                        item.selectedDesign ||
                        item.selectedWaxColor) && (
                        <p className="mt-0.5 text-[11px] text-[#6B6259]">
                          {[
                            item.selectedVariant?.label,
                            item.selectedDesign,
                            item.selectedWaxColor?.name,
                          ]
                            .filter(Boolean)
                            .join(' • ')}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 tabular-nums text-[#1C1917]">
                      {formatCurrency(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {giftNote.trim() && (
                <div className="mt-4 border-b border-[#DDD4C7] pb-3 text-[11px] text-[#6B6259]">
                  <span className="uppercase tracking-[0.14em] text-[#1C1917]">
                    Gift Card:
                  </span>{' '}
                  &ldquo;{giftNote.trim()}&rdquo;
                </div>
              )}

              <div className="mt-5 space-y-2.5 text-xs">
                <div className="flex justify-between text-[#6B6259]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#6B6259]">
                  <span>Shipping ({selectedGov.label})</span>
                  <span className="tabular-nums">
                    {formatCurrency(shippingFee)}
                  </span>
                </div>
                {freeGiftWrapUnlocked && (
                  <div className="flex justify-between text-[#9A7B4F]">
                    <span>Free Gift Wrap</span>
                    <span>Included</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#DDD4C7] pt-3 text-sm font-medium text-[#1C1917]">
                  <span>Grand Total</span>
                  <span className="tabular-nums">
                    {formatCurrency(grandTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Custom Event Order Modal (Checkout-Style Receipt Flow — No Blocked window.open)
 */
function EventInquiryModal({ onClose }) {
  const eventScrollRef = useRef(null);
  const eventErrorRef = useRef(null);

  const [name, setName] = useState('');
  const [eventType, setEventType] = useState(
    BESPOKE_EVENTS_CONTENT.eventTypes[0]
  );
  const [quantity, setQuantity] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [themeNotes, setThemeNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [errorField, setErrorField] = useState(null);
  const [errorPulseKey, setErrorPulseKey] = useState(0);
  const [submittedEvent, setSubmittedEvent] = useState(null);
  const [whatsappClicked, setWhatsappClicked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setErrorField(null);

    if (!name.trim()) {
      setFormError('Please enter your name.');
      setErrorField('eventName');
      setErrorPulseKey((prev) => prev + 1);
      requestAnimationFrame(() => {
        if (eventScrollRef.current) {
          eventScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (eventErrorRef.current) {
          eventErrorRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        }
      });
      return;
    }

    setSubmittedEvent({
      requestId: generateOrderId(),
      name: name.trim(),
      eventType,
      quantity: quantity.trim(),
      eventDate,
      themeNotes: themeNotes.trim(),
    });
    setWhatsappClicked(false);
    if (eventScrollRef.current) {
      eventScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Custom Event Order"
      onClick={submittedEvent ? undefined : onClose}
      className="anim-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/60 p-3 backdrop-blur-sm sm:p-4"
    >
      <div
        ref={eventScrollRef}
        onClick={(e) => e.stopPropagation()}
        className={`anim-modal-in relative max-h-[94svh] w-full overflow-y-auto border border-[#DDD4C7] bg-[#F7F4EF] ${
          submittedEvent
            ? 'max-w-2xl'
            : 'grid max-w-3xl grid-cols-1 md:grid-cols-12 md:overflow-hidden'
        }`}
      >
        {!submittedEvent && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className={`absolute top-3.5 right-3.5 z-10 flex h-11 w-11 items-center justify-center border border-[#DDD4C7] bg-[#F7F4EF] text-[#1C1917] hover:border-[#1C1917] ${PRESS_CLS}`}
          >
            <X strokeWidth={1.25} className="h-4 w-4" />
          </button>
        )}

        {submittedEvent ? (
          <div className="anim-fade-soft p-5 sm:p-10">
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#9A7B4F] text-[#9A7B4F]">
                {whatsappClicked ? (
                  <Check strokeWidth={1.5} className="h-5 w-5" />
                ) : (
                  <MessageCircle strokeWidth={1.4} className="h-5 w-5" />
                )}
              </div>

              <p className="mt-3.5 text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                {whatsappClicked ? '✦ WHATSAPP OPENED ✓' : '✦ LAST STEP'}
              </p>

              <h2 className="font-editorial mt-1.5 text-3xl font-light text-[#1C1917] sm:text-4xl">
                Thank you, {submittedEvent.name.split(' ')[0]}.
              </h2>

              <p className="mt-1.5 text-xs text-[#6B6259]">
                Request Reference:{' '}
                <span className="font-medium text-[#1C1917]">
                  {submittedEvent.requestId}
                </span>
              </p>

              <div className="mt-5 border border-[#9A7B4F] bg-[#EDE7DD]/65 px-4 py-3.5 text-left text-xs leading-relaxed text-[#1C1917]">
                <p>
                  Tap{' '}
                  <strong className="font-medium">Send on WhatsApp</strong>{' '}
                  below and send your event details so we can reply with options
                  and pricing.
                </p>
              </div>

              <a
                href={buildEventInquiryWhatsAppUrl(submittedEvent)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setWhatsappClicked(true)}
                className={`sheen-btn mt-5 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[2px] border border-[#1C1917] bg-[#1C1917] px-6 text-[11px] uppercase tracking-[0.2em] text-[#F7F4EF] hover:border-[#9A7B4F] hover:bg-[#9A7B4F] ${PRESS_CLS}`}
              >
                <MessageCircle strokeWidth={1.4} className="h-4 w-4" />
                <span>
                  {whatsappClicked
                    ? 'Open WhatsApp Again'
                    : 'Send on WhatsApp'}
                </span>
              </a>

              {whatsappClicked && (
                <div className="anim-fade-soft mt-4 space-y-3">
                  <p className="text-[11px] text-[#9A7B4F]">
                    WhatsApp opened ✓ — once you send the message, we’ll reply
                    shortly to discuss your custom order.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className={`inline-flex h-11 w-full items-center justify-center rounded-[2px] border border-[#DDD4C7] bg-transparent px-6 text-[11px] uppercase tracking-[0.2em] text-[#1C1917] hover:border-[#1C1917] ${PRESS_CLS}`}
                  >
                    Done — Back to Store
                  </button>
                </div>
              )}
            </div>

            <div className="mx-auto mt-7 max-w-xl border border-[#DDD4C7] bg-[#EDE7DD]/45 p-4 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#DDD4C7] pb-3 text-[10px] uppercase tracking-[0.18em] text-[#6B6259]">
                <span>Event Request Summary</span>
                <span>{submittedEvent.requestId}</span>
              </div>

              <div className="mt-3 space-y-2 text-xs text-[#6B6259]">
                <div className="flex justify-between gap-4">
                  <span>Name</span>
                  <span className="text-right font-medium text-[#1C1917]">
                    {submittedEvent.name}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Event Type</span>
                  <span className="text-right font-medium text-[#1C1917]">
                    {submittedEvent.eventType}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>How Many Pieces</span>
                  <span className="text-right font-medium text-[#1C1917]">
                    {submittedEvent.quantity || 'To be discussed'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Event Date</span>
                  <span className="text-right font-medium text-[#1C1917]">
                    {submittedEvent.eventDate || 'Flexible'}
                  </span>
                </div>
                {submittedEvent.themeNotes && (
                  <div className="border-t border-[#DDD4C7]/70 pt-2.5 text-[11px] leading-relaxed">
                    <span className="uppercase tracking-[0.14em] text-[#1C1917]">
                      Colors & Notes:
                    </span>{' '}
                    <span className="italic">
                      &ldquo;{submittedEvent.themeNotes}&rdquo;
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="hidden bg-[#EDE7DD] md:col-span-5 md:block">
              <img
                src={MEDIA.bespokeEventsImage}
                onError={handleImgError}
                alt="STILL custom event candle favors"
                className="h-full w-full object-cover"
              />
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-5 sm:p-8 md:col-span-7"
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                ✦ CUSTOM ORDERS
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-light text-[#1C1917]">
                Custom Event Order
              </h2>
              <p className="mt-2 text-xs font-light leading-relaxed text-[#6B6259]">
                Tell us about your event and send your details directly on
                WhatsApp for custom scents, shapes, and ribbon colors.
              </p>

              {formError && (
                <div
                  key={errorPulseKey}
                  ref={eventErrorRef}
                  role="alert"
                  className="anim-fade-soft mt-4 border border-[#8B2626]/40 bg-[#8B2626]/5 px-4 py-3 text-xs text-[#8B2626]"
                >
                  {formError}
                </div>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="event-name"
                    className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="event-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorField === 'eventName') setErrorField(null);
                    }}
                    placeholder="Salma Karim"
                    className={`h-11 w-full rounded-[2px] border px-3.5 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs ${
                      errorField === 'eventName'
                        ? 'border-[#8B2626] bg-[#8B2626]/[0.03]'
                        : 'border-[#DDD4C7] bg-transparent'
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-type"
                    className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                  >
                    Event Type
                  </label>
                  <select
                    id="event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="h-11 w-full rounded-[2px] border border-[#DDD4C7] bg-[#F7F4EF] px-3 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs"
                  >
                    {BESPOKE_EVENTS_CONTENT.eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="event-qty"
                      className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                    >
                      How Many Pieces?
                    </label>
                    <input
                      id="event-qty"
                      type="text"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="e.g. 36 pieces"
                      className="h-11 w-full rounded-[2px] border border-[#DDD4C7] bg-transparent px-3 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="event-date"
                      className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                    >
                      Event Date
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="h-11 w-full rounded-[2px] border border-[#DDD4C7] bg-transparent px-3 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="event-notes"
                    className="mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6259]"
                  >
                    Colors & Notes
                  </label>
                  <textarea
                    id="event-notes"
                    rows={3}
                    value={themeNotes}
                    onChange={(e) => setThemeNotes(e.target.value)}
                    placeholder="e.g. Safari Giraffe & Lion mini candles with warm vanilla scent and ivory ribbons"
                    className="w-full rounded-[2px] border border-[#DDD4C7] bg-transparent p-3 text-base text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none sm:text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`sheen-btn mt-6 flex h-12 w-full items-center justify-center rounded-[2px] border border-[#1C1917] bg-[#1C1917] text-[11px] uppercase tracking-[0.2em] text-[#F7F4EF] hover:border-[#9A7B4F] hover:bg-[#9A7B4F] ${PRESS_CLS}`}
              >
                Continue to WhatsApp ✦
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 6. MAIN APPLICATION
// ============================================================================
export default function App() {
  // Inject Google Fonts & Quiet Luxury CSS into document.head cleanly
  useEffect(() => {
    ensureStillHeadAssets();
  }, []);

  // Silky Editorial Entrance Veil (0.75s on initial load)
  const [veilStage, setVeilStage] = useState('enter');
  useEffect(() => {
    const t1 = setTimeout(() => setVeilStage('exit'), 520);
    const t2 = setTimeout(() => setVeilStage('gone'), 1120);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Scroll Progress + Subtle Hero Parallax
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroParallaxY, setHeroParallaxY] = useState(0);

  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const y = window.scrollY || 0;
        setScrolled(y > 24);
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
        setHeroParallaxY(Math.min(48, y * 0.14));
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Persistent Cart State
  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed.items) ? parsed.items : [];
    } catch {
      return [];
    }
  });

  const [giftNote, setGiftNote] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return '';
      const parsed = JSON.parse(raw);
      return typeof parsed.giftNote === 'string' ? parsed.giftNote : '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items: cartItems, giftNote })
      );
    } catch {
      // Ignore storage errors in restricted webviews
    }
  }, [cartItems, giftNote]);

  // Overlay & Modal States
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isEventInquiryOpen, setIsEventInquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addedPrompt, setAddedPrompt] = useState(null);

  // Micro-interaction Feedback
  const [cartPulsing, setCartPulsing] = useState(false);
  const [quickAddedId, setQuickAddedId] = useState(null);

  // Catalog Filters & Search
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeMood, setActiveMood] = useState('All Moods');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  // Scent Quiz State
  const [quizStepIndex, setQuizStepIndex] = useState(0);
  const [quizDirection, setQuizDirection] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Body scroll lock
  const anyOverlayOpen = Boolean(
    isMobileMenuOpen ||
      isSearchOpen ||
      selectedProduct ||
      addedPrompt ||
      isCartOpen ||
      isCheckoutOpen ||
      isEventInquiryOpen
  );
  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyOverlayOpen]);

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 80);
    } else {
      setSearchQuery('');
    }
  }, [isSearchOpen]);

  // Cart Calculations
  const subtotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );
  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );
  const freeGiftWrapThreshold = SITE_CONFIG.shipping.freeGiftWrapThreshold;
  const remainingForFreeGiftWrap = Math.max(
    0,
    freeGiftWrapThreshold - subtotal
  );
  const freeGiftWrapProgress = Math.min(
    100,
    (subtotal / freeGiftWrapThreshold) * 100
  );
  const freeGiftWrapUnlocked = subtotal >= freeGiftWrapThreshold;

  const triggerCartPulse = () => {
    setCartPulsing(false);
    requestAnimationFrame(() => {
      setCartPulsing(true);
      setTimeout(() => setCartPulsing(false), 580);
    });
  };

  const addItemToCart = (product, options = {}) => {
    if (!product.inStock) return null;
    const qty = Math.max(1, options.quantity ?? 1);
    const variant =
      options.variant ??
      (product.variants && product.variants.length > 0
        ? product.variants[0]
        : undefined);
    const unitPrice = variant ? variant.price : product.price;
    const cartItemId = `${product.id}__${variant?.id ?? 'default'}__${
      options.design ?? 'none'
    }__${options.waxColor?.name ?? 'none'}__${(options.customNote ?? '')
      .trim()
      .toLowerCase()}`;

    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartItemId === cartItemId);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === cartItemId ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0] ?? '',
          unitPrice,
          quantity: qty,
          selectedVariant: variant,
          selectedDesign: options.design,
          selectedWaxColor: options.waxColor,
          customNote: options.customNote?.trim() || undefined,
        },
      ];
    });

    triggerCartPulse();
    return {
      name: product.name,
      image: product.images[0] ?? '',
      quantity: qty,
      unitPrice,
    };
  };

  const handleAddWithPrompt = (product, options = {}) => {
    const added = addItemToCart(product, options);
    if (!added) return;
    setSelectedProduct(null);
    setAddedPrompt(added);
  };

  const handleBuyNow = (product, options = {}) => {
    const added = addItemToCart(product, options);
    if (!added) return;
    setSelectedProduct(null);
    setAddedPrompt(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.cartItemId === cartItemId ? { ...i, quantity: newQty } : i
      )
    );
  };

  const removeItem = (cartItemId) => {
    setCartItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  };

  // Filtered Catalog & Search Results
  const visibleCatalog = useMemo(
    () => PRODUCTS.filter((p) => p.isVisible),
    []
  );

  const filteredProducts = useMemo(() => {
    return visibleCatalog.filter((product) => {
      const categoryMatch =
        activeCategory === 'All' || product.category === activeCategory;
      const moodMatch =
        activeMood === 'All Moods' || product.mood === activeMood;
      return categoryMatch && moodMatch;
    });
  }, [visibleCatalog, activeCategory, activeMood]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return visibleCatalog.slice(0, 4);
    return visibleCatalog.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortNotes.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.mood.toLowerCase().includes(q) ||
        p.scentPyramid.top.toLowerCase().includes(q) ||
        p.scentPyramid.heart.toLowerCase().includes(q) ||
        p.scentPyramid.base.toLowerCase().includes(q)
    );
  }, [searchQuery, visibleCatalog]);

  // Scent Quiz Recommendation
  const quizRecommendation = getQuizRecommendation(quizAnswers);
  const recommendedProduct =
    PRODUCTS.find(
      (p) => p.id === quizRecommendation.productId && p.isVisible && p.inStock
    ) ??
    PRODUCTS.find((p) => p.isVisible && p.inStock) ??
    PRODUCTS[0];
  const quizProgressPct = quizCompleted
    ? 100
    : Math.round(((quizStepIndex + 1) / QUIZ_STEPS.length) * 100);

  return (
    <div className="still-root relative min-h-screen overflow-x-hidden bg-[#F7F4EF] text-[#1C1917] antialiased selection:bg-[#9A7B4F]/20 selection:text-[#1C1917]">
      {/* 0.75s EDITORIAL ENTRANCE VEIL */}
      {veilStage !== 'gone' && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#F7F4EF] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            veilStage === 'exit'
              ? 'pointer-events-none opacity-0'
              : 'opacity-100'
          }`}
        >
          <span className="font-editorial text-4xl font-light tracking-[0.28em] text-[#1C1917] sm:text-5xl">
            {SITE_CONFIG.brandName}
          </span>
          <div className="anim-veil-line mt-3 h-[1px] w-28 bg-[#9A7B4F]" />
          <span className="mt-2.5 text-[9px] uppercase tracking-[0.32em] text-[#6B6259]">
            {SITE_CONFIG.tagline}
          </span>
        </div>
      )}

      {/* Subtle Fixed SVG Paper/Stone Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.025]"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="still-paper-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#still-paper-grain)" />
        </svg>
      </div>

      {/* 1. ANNOUNCEMENT BAR */}
      {SITE_CONFIG.announcementBar.enabled && (
        <div className="flex min-h-[28px] w-full items-center justify-center bg-[#1C1917] px-3 py-1 text-center text-[#F7F4EF]">
          <p className="text-[9px] font-normal uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.2em]">
            {SITE_CONFIG.announcementBar.text}
          </p>
        </div>
      )}

      {/* 2. EDITORIAL STICKY HEADER + 2PX BRONZE SCROLL PROGRESS */}
      <header
        className={`sticky top-0 z-30 w-full transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#DDD4C7] bg-[#F7F4EF]/90 backdrop-blur-md'
            : 'border-b border-[#DDD4C7]/70 bg-[#F7F4EF]/95'
        }`}
      >
        <div className="mx-auto grid h-14 max-w-[1440px] grid-cols-3 items-center px-4 md:h-20 md:px-10">
          {/* Left: Hamburger (Mobile) / Nav Links (Desktop) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              className={`-ml-2 flex h-11 w-11 items-center justify-center text-[#1C1917] hover:text-[#9A7B4F] lg:hidden ${PRESS_CLS}`}
            >
              <Menu strokeWidth={1.25} className="h-5 w-5" />
            </button>

            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-6 lg:flex xl:gap-7"
            >
              {[
                { label: 'Shop', href: '#collections' },
                { label: 'Scent Quiz', href: '#scent-finder' },
                { label: 'Candle Care', href: '#the-ritual' },
                { label: 'Events', href: '#bespoke-events' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[11px] font-normal uppercase tracking-[0.18em] text-[#1C1917] transition-colors duration-300 hover:text-[#9A7B4F]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center: Wordmark */}
          <div className="flex justify-center">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`}
              className="group flex flex-col items-center text-center"
            >
              <span className="font-editorial text-[22px] font-normal leading-none tracking-[0.18em] text-[#1C1917] sm:text-[32px] sm:tracking-[0.22em]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="mt-0.5 whitespace-nowrap text-[7px] font-normal uppercase tracking-[0.22em] text-[#6B6259] transition-colors group-hover:text-[#9A7B4F] sm:mt-1 sm:text-[9px] sm:tracking-[0.28em]">
                • {SITE_CONFIG.tagline} •
              </span>
            </a>
          </div>

          {/* Right: Search & CART */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-6">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search candles"
              className={`flex h-11 items-center gap-1.5 text-[10px] font-normal uppercase tracking-[0.16em] text-[#1C1917] hover:text-[#9A7B4F] sm:text-[11px] sm:tracking-[0.18em] ${PRESS_CLS}`}
            >
              <Search strokeWidth={1.25} className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <span
              aria-hidden="true"
              className="hidden h-1 w-1 rounded-full bg-[#9A7B4F]/60 sm:inline-block"
            />

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open cart with ${itemCount} items`}
              className={`flex h-11 shrink-0 items-center whitespace-nowrap text-[10px] font-normal uppercase tracking-[0.16em] text-[#1C1917] hover:text-[#9A7B4F] sm:text-[11px] sm:tracking-[0.18em] ${PRESS_CLS} ${
                cartPulsing ? 'anim-cart-pulse' : ''
              }`}
            >
              <span className="tabular-nums">CART ({itemCount})</span>
            </button>
          </div>
        </div>

        {/* 2px Burnished Bronze Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-transparent"
        >
          <div
            className="h-full origin-left bg-[#9A7B4F] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      <main id="top">
        {/* 3. HERO BANNER WITH PARALLAX & CANDLELIGHT AURA */}
        <section className="relative w-full border-b border-[#DDD4C7] bg-[#EDE7DD]">
          <div className="relative mx-auto h-[260px] w-full max-w-[1440px] overflow-hidden sm:h-[340px] lg:h-[420px]">
            <div
              className="h-[115%] w-full will-change-transform"
              style={{ transform: `translateY(${heroParallaxY}px)` }}
            >
              <img
                src={MEDIA.heroImage}
                onError={handleImgError}
                alt="STILL handmade 100% natural soy wax candle"
                className="anim-hero-settle h-full w-full object-cover object-center"
              />
            </div>

            <div
              aria-hidden="true"
              className="anim-aura-breathe pointer-events-none absolute -top-12 -right-12 h-72 w-72 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(216,167,98,0.55) 0%, rgba(154,123,79,0.18) 45%, transparent 72%)',
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1C1917]/30 to-transparent"
            />

            <div className="anim-caption-in absolute bottom-3 left-3 border border-[#DDD4C7]/80 bg-[#F7F4EF]/90 px-3 py-1.5 backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-4 sm:py-2">
              <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.16em] text-[#1C1917] sm:text-[10px] sm:tracking-[0.18em]">
                <span className="anim-star-breathe text-[#9A7B4F]">✦</span>
                <span>{SITE_CONFIG.hero.imageCaption}</span>
              </p>
            </div>
          </div>
        </section>

        {/* 4. SHOP CANDLES CATALOG */}
        <section
          id="collections"
          className="w-full bg-[#F7F4EF] pt-6 pb-10 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24"
        >
          <div className="mx-auto max-w-[1440px] px-4 md:px-10">
            <div className="text-center">
              <MaskedTitle>
                <h2 className="font-editorial text-3xl font-light tracking-[-0.01em] text-[#1C1917] sm:text-5xl">
                  Shop Candles
                </h2>
              </MaskedTitle>
              <Reveal delay={90} y={10}>
                <p className="mx-auto mt-1.5 max-w-md text-xs font-light tracking-[0.03em] text-[#6B6259]">
                  Handmade soy candles for every mood and space.
                </p>
              </Reveal>
            </div>

            {/* Category Tabs */}
            <div className="mt-5 sm:mt-8">
              <div
                role="tablist"
                aria-label="Filter by collection category"
                className="no-scrollbar flex flex-nowrap items-center justify-start gap-6 overflow-x-auto pb-3 sm:justify-center sm:gap-10"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`relative shrink-0 whitespace-nowrap pb-1 text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] ${PRESS_CLS} ${
                        isActive
                          ? 'text-[#1C1917]'
                          : 'text-[#6B6259] hover:text-[#1C1917]'
                      }`}
                    >
                      {category}
                      <span
                        className={`absolute right-0 -bottom-[12px] left-0 h-[1.5px] bg-[#9A7B4F] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'scale-x-100 opacity-100'
                            : 'scale-x-0 opacity-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <DrawingHairline delay={80} />
            </div>

            {/* Mood Chips */}
            <div className="no-scrollbar mt-4 flex flex-nowrap items-center justify-start gap-2 overflow-x-auto pb-1 sm:mt-5 sm:flex-wrap sm:justify-center sm:gap-2.5">
              {SCENT_MOODS.map((mood) => {
                const isActive = activeMood === mood;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setActiveMood(mood)}
                    className={`shrink-0 whitespace-nowrap rounded-[2px] border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] sm:px-3.5 sm:tracking-[0.16em] ${PRESS_CLS} ${
                      isActive
                        ? 'border-[#1C1917] bg-[#1C1917] text-[#F7F4EF]'
                        : 'border-[#DDD4C7] bg-transparent text-[#6B6259] hover:border-[#9A7B4F] hover:text-[#1C1917]'
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div
                key={`empty-${activeCategory}-${activeMood}`}
                className="anim-fade-soft mt-10 border border-[#DDD4C7] bg-[#EDE7DD]/50 px-6 py-12 text-center"
              >
                <p className="font-editorial text-2xl font-light text-[#1C1917]">
                  No candles match these filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setActiveMood('All Moods');
                  }}
                  className={`mt-4 border-b border-[#1C1917] pb-0.5 text-[11px] uppercase tracking-[0.2em] text-[#1C1917] hover:text-[#9A7B4F] ${PRESS_CLS}`}
                >
                  Show All Candles
                </button>
              </div>
            ) : (
              <div
                key={`grid-${activeCategory}-${activeMood}`}
                className="anim-fade-soft mt-7 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:mt-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14"
              >
                {filteredProducts.map((product, idx) => {
                  const hasCustomizationOrVariants = Boolean(
                    (product.variants && product.variants.length > 0) ||
                      product.customOptions ||
                      product.requiresCustomNote
                  );
                  const isAdded = quickAddedId === product.id;

                  return (
                    <Reveal
                      key={product.id}
                      delay={Math.min(idx * 60, 240)}
                      y={24}
                    >
                      <article
                        onClick={() => setSelectedProduct(product)}
                        className="group cursor-pointer"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#DDD4C7] bg-[#EDE7DD]">
                          <img
                            src={product.images[0] || MEDIA.fallbackImage}
                            onError={handleImgError}
                            alt={product.name}
                            loading="lazy"
                            className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] ${
                              !product.inStock
                                ? 'opacity-75 grayscale-[25%]'
                                : ''
                            }`}
                          />

                          {product.images[1] && (
                            <img
                              src={product.images[1]}
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.style.display = 'none';
                              }}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                            />
                          )}

                          {(!product.inStock || product.badge) && (
                            <span
                              className={`absolute top-2 left-2 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.14em] backdrop-blur-sm sm:top-3.5 sm:left-3.5 sm:px-2.5 sm:py-1 sm:text-[9px] sm:tracking-[0.18em] ${
                                !product.inStock
                                  ? 'bg-[#8C8277]/90 text-[#F7F4EF]'
                                  : 'border border-[#DDD4C7]/60 bg-[#F7F4EF]/90 text-[#1C1917]'
                              }`}
                            >
                              {!product.inStock ? 'Sold Out' : product.badge}
                            </span>
                          )}

                          <div className="absolute inset-x-2 bottom-2 flex flex-col gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-3 sm:bottom-3 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                            <button
                              type="button"
                              disabled={!product.inStock}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (!product.inStock) return;
                                if (hasCustomizationOrVariants) {
                                  setSelectedProduct(product);
                                  return;
                                }
                                setQuickAddedId(product.id);
                                handleAddWithPrompt(product, { quantity: 1 });
                                setTimeout(() => {
                                  setQuickAddedId((curr) =>
                                    curr === product.id ? null : curr
                                  );
                                }, 1200);
                              }}
                              className={`sheen-btn flex h-8 w-full items-center justify-center rounded-[2px] px-2 text-[9px] uppercase tracking-[0.12em] sm:h-10 sm:text-[10px] sm:tracking-[0.18em] ${PRESS_CLS} ${
                                !product.inStock
                                  ? 'cursor-not-allowed bg-[#8C8277]/90 text-[#F7F4EF]'
                                  : isAdded
                                  ? 'bg-[#9A7B4F] text-[#F7F4EF]'
                                  : 'bg-[#1C1917]/95 text-[#F7F4EF] hover:bg-[#9A7B4F]'
                              }`}
                            >
                              {!product.inStock ? (
                                'Out of Stock'
                              ) : isAdded ? (
                                'Added ✓'
                              ) : hasCustomizationOrVariants ? (
                                <>
                                  <span className="sm:hidden">Options</span>
                                  <span className="hidden sm:inline">
                                    Select Options —{' '}
                                    {formatCurrency(product.price)}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span className="sm:hidden">Add</span>
                                  <span className="hidden sm:inline">
                                    Add to Cart —{' '}
                                    {formatCurrency(product.price)}
                                  </span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="mt-2.5 sm:mt-4">
                          <p className="text-[9px] uppercase tracking-[0.14em] text-[#6B6259] sm:text-[10px] sm:tracking-[0.18em]">
                            {product.category}
                          </p>
                          <h3 className="font-editorial mt-0.5 text-[16px] font-normal leading-tight text-[#1C1917] transition-colors duration-300 group-hover:text-[#9A7B4F] sm:mt-1 sm:text-[22px] sm:leading-snug">
                            {product.name}
                          </h3>
                          <p className="mt-1 truncate text-[11px] font-light text-[#6B6259] sm:text-xs">
                            {product.shortNotes}
                          </p>
                          <div className="mt-1.5 flex items-center gap-2 text-[11px] tabular-nums sm:mt-2 sm:gap-2.5 sm:text-xs">
                            <span className="font-medium text-[#1C1917]">
                              {formatCurrency(product.price)}
                            </span>
                            {product.compareAtPrice &&
                              product.compareAtPrice > product.price && (
                                <span className="text-[#8C8277] line-through">
                                  {formatCurrency(product.compareAtPrice)}
                                </span>
                              )}
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 5. 3-STEP SCENT QUIZ */}
        <section
          id="scent-finder"
          className="relative w-full border-t border-b border-[#DDD4C7] bg-[#EDE7DD] py-10 sm:py-16 lg:py-24"
        >
          <div className="absolute top-0 right-0 left-0 h-[2px] bg-[#DDD4C7]/60">
            <div
              className="h-full bg-[#9A7B4F] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${quizProgressPct}%` }}
            />
          </div>

          <div className="mx-auto max-w-5xl px-4 md:px-10">
            <div className="text-center">
              <Reveal y={10}>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                  ✦ SCENT QUIZ
                </p>
              </Reveal>
              <MaskedTitle delay={60}>
                <h2 className="font-editorial mt-1.5 text-3xl font-light text-[#1C1917] sm:text-5xl">
                  Not Sure Which Scent?
                </h2>
              </MaskedTitle>
            </div>

            {!quizCompleted ? (
              <div
                key={`quiz-step-${quizStepIndex}`}
                className={`${
                  quizDirection >= 0 ? 'anim-slide-right' : 'anim-slide-left'
                } mt-6 sm:mt-8`}
              >
                <div className="flex flex-col items-center text-center">
                  <p className="text-xs text-[#6B6259] sm:text-sm">
                    {QUIZ_STEPS[quizStepIndex].question}
                  </p>
                  <span className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                    0{quizStepIndex + 1} / 0{QUIZ_STEPS.length}
                  </span>
                </div>

                <div
                  className={`mt-6 grid gap-3 sm:mt-8 sm:gap-4 ${
                    QUIZ_STEPS[quizStepIndex].options.length === 4
                      ? 'grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-1 sm:grid-cols-3'
                  }`}
                >
                  {QUIZ_STEPS[quizStepIndex].options.map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          const updated = {
                            ...quizAnswers,
                            [QUIZ_STEPS[quizStepIndex].id]: option.id,
                          };
                          setQuizAnswers(updated);
                          setQuizDirection(1);
                          if (quizStepIndex < QUIZ_STEPS.length - 1) {
                            setQuizStepIndex((prev) => prev + 1);
                          } else {
                            setQuizCompleted(true);
                          }
                        }}
                        className={`group flex min-h-[52px] items-center justify-center gap-2.5 rounded-[2px] border border-[#DDD4C7] bg-[#F7F4EF]/85 px-4 py-3 text-xs tracking-[0.03em] text-[#1C1917] hover:-translate-y-0.5 hover:border-[#1C1917] hover:bg-[#F7F4EF] sm:min-h-[60px] sm:gap-3 sm:px-5 ${PRESS_CLS}`}
                      >
                        <Icon
                          strokeWidth={1.25}
                          className="h-4 w-4 text-[#9A7B4F] transition-transform duration-300 group-hover:scale-110"
                        />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>

                {quizStepIndex > 0 && (
                  <div className="mt-5 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setQuizDirection(-1);
                        setQuizStepIndex((prev) => prev - 1);
                      }}
                      className={`min-h-[44px] text-[10px] uppercase tracking-[0.2em] text-[#6B6259] underline-offset-4 hover:text-[#1C1917] hover:underline ${PRESS_CLS}`}
                    >
                      ← Back
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div
                key="quiz-result"
                className="anim-modal-in mx-auto mt-7 max-w-3xl border border-[#DDD4C7] bg-[#F7F4EF] p-5 sm:mt-10 sm:p-8"
              >
                <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 sm:gap-7">
                  <div className="aspect-[4/5] max-h-[260px] overflow-hidden bg-[#EDE7DD] sm:col-span-5 sm:max-h-none">
                    <img
                      src={recommendedProduct.images[0] || MEDIA.fallbackImage}
                      onError={handleImgError}
                      alt={recommendedProduct.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="sm:col-span-7">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                      ✦ YOUR BEST MATCH
                    </p>
                    <h3 className="font-editorial mt-1.5 text-2xl font-light text-[#1C1917] sm:text-3xl">
                      {recommendedProduct.name}
                    </h3>
                    <p className="mt-1 text-xs tabular-nums text-[#1C1917]">
                      {formatCurrency(recommendedProduct.price)} •{' '}
                      <span className="text-[#6B6259]">
                        {recommendedProduct.burnTime}
                      </span>
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#6B6259]">
                      {quizRecommendation.reason}
                    </p>
                    <p className="mt-3 border-t border-[#DDD4C7] pt-3 text-[11px] text-[#1C1917]">
                      Notes: {recommendedProduct.shortNotes}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          handleAddWithPrompt(recommendedProduct, {
                            quantity: 1,
                            design:
                              recommendedProduct.customOptions?.designs[0],
                            waxColor:
                              recommendedProduct.customOptions?.waxColors[0],
                          })
                        }
                        className={`sheen-btn min-h-[44px] rounded-[2px] border border-[#1C1917] bg-[#1C1917] px-6 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#F7F4EF] hover:bg-transparent hover:text-[#1C1917] ${PRESS_CLS}`}
                      >
                        Add to Cart
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedProduct(recommendedProduct)}
                        className={`min-h-[44px] rounded-[2px] border border-[#DDD4C7] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#1C1917] hover:border-[#1C1917] ${PRESS_CLS}`}
                      >
                        View Details
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizDirection(-1);
                        setQuizStepIndex(0);
                        setQuizCompleted(false);
                      }}
                      className={`mt-4 inline-flex min-h-[36px] items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#6B6259] hover:text-[#1C1917] ${PRESS_CLS}`}
                    >
                      <RotateCcw strokeWidth={1.25} className="h-3 w-3" />
                      <span>Try Again</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 6. CANDLE CARE SECTION */}
        <section
          id="the-ritual"
          className="w-full border-b border-[#DDD4C7] bg-[#F7F4EF] py-10 sm:py-16 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 md:px-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal y={10}>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                    {RITUAL_CONTENT.eyebrow}
                  </p>
                </Reveal>
                <MaskedTitle delay={60}>
                  <h2 className="font-editorial mt-2.5 text-3xl font-light leading-[1.12] text-[#1C1917] sm:mt-3 sm:text-5xl">
                    {RITUAL_CONTENT.heading}
                  </h2>
                </MaskedTitle>
                <Reveal delay={130} y={12}>
                  <div className="mt-4 space-y-3 text-xs font-light leading-[1.7] text-[#6B6259] sm:text-sm">
                    {RITUAL_CONTENT.body.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CandleCareDiagram />

              <div className="mt-6 divide-y divide-[#DDD4C7] border border-[#DDD4C7] bg-[#EDE7DD]/35 px-5 sm:mt-8 sm:px-7">
                {RITUAL_CONTENT.steps.map((step, idx) => (
                  <Reveal key={step.number} delay={idx * 90} y={14}>
                    <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-3 sm:py-5">
                      <span className="font-editorial text-xl font-light text-[#9A7B4F] sm:col-span-2 sm:text-2xl">
                        {step.number}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="font-editorial text-xl font-normal text-[#1C1917] sm:text-2xl">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs font-light leading-relaxed text-[#6B6259] sm:text-[13px]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. EVENTS & CUSTOM GIFTS BAND */}
        <section
          id="bespoke-events"
          className="relative w-full overflow-hidden bg-[#1C1917] px-4 py-12 text-center text-[#F7F4EF] sm:py-16 md:px-10 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="anim-aura-breathe pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(154,123,79,0.28) 0%, transparent 70%)',
            }}
          />

          <div className="relative mx-auto max-w-2xl">
            <Reveal y={10}>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                {BESPOKE_EVENTS_CONTENT.eyebrow}
              </p>
            </Reveal>
            <MaskedTitle delay={60}>
              <h2 className="font-editorial mt-2 text-3xl font-light text-[#F7F4EF] sm:mt-3 sm:text-5xl">
                {BESPOKE_EVENTS_CONTENT.heading}
              </h2>
            </MaskedTitle>
            <Reveal delay={120} y={12}>
              <p className="mx-auto mt-3 max-w-lg text-xs font-light leading-relaxed text-[#DDD4C7]/80 sm:mt-4 sm:text-sm">
                {BESPOKE_EVENTS_CONTENT.description}
              </p>
              <div className="mt-6 sm:mt-8">
                <button
                  type="button"
                  onClick={() => setIsEventInquiryOpen(true)}
                  className={`sheen-btn inline-flex h-12 items-center justify-center rounded-[2px] border border-[#9A7B4F] bg-transparent px-7 text-[11px] font-normal uppercase tracking-[0.18em] text-[#F7F4EF] hover:bg-[#9A7B4F] hover:text-[#1C1917] sm:px-8 sm:tracking-[0.2em] ${PRESS_CLS}`}
                >
                  {BESPOKE_EVENTS_CONTENT.ctaLabel}
                </button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 8. COMPACT EDITORIAL FOOTER (BRAND BIO + CONTACT ONLY) */}
      <footer className="relative overflow-hidden border-t border-[#DDD4C7]/20 bg-[#1C1917] text-[#F7F4EF]">
        <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-8 md:px-10 md:pt-12 md:pb-10">
          <div className="grid grid-cols-1 gap-6 border-b border-[#F7F4EF]/15 pb-6 md:grid-cols-2 md:gap-10 md:pb-8">
            <div>
              <p className="font-editorial text-2xl font-normal tracking-[0.22em] text-[#F7F4EF]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.2em] text-[#DDD4C7]/75">
                {SITE_CONFIG.tagline}
              </p>
              <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#DDD4C7]/70">
                100% natural soy wax candles, handmade in small batches in{' '}
                {SITE_CONFIG.contact.location}.
              </p>
            </div>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9A7B4F]">
                Contact
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs text-[#DDD4C7]/85">
                <li>
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#F7F4EF]"
                  >
                    Instagram ({SITE_CONFIG.contact.instagramHandle})
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#F7F4EF]"
                  >
                    WhatsApp ({SITE_CONFIG.contact.displayPhone})
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-2 text-[11px] text-[#DDD4C7]/60 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} —{' '}
              {SITE_CONFIG.tagline}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span>{SITE_CONFIG.contact.location}</span>
              <span>•</span>
              <span>{SITE_CONFIG.contact.instagramHandle}</span>
              <span>•</span>
              <span>{SITE_CONFIG.contact.displayPhone}</span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="font-editorial pointer-events-none mt-5 select-none text-center text-[15vw] font-light leading-[0.82] tracking-[0.22em] text-[#F7F4EF]/[0.03] sm:text-[110px]"
          >
            {SITE_CONFIG.brandName}
          </div>
        </div>
      </footer>

      {/* ==================== OVERLAYS, DRAWERS & MODALS ==================== */}

      {/* MOBILE NAVIGATION MENU */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="anim-search-in fixed inset-0 z-50 flex flex-col justify-between bg-[#F7F4EF] px-5 py-5"
        >
          <div className="flex items-center justify-between border-b border-[#DDD4C7] pb-4">
            <div className="flex flex-col">
              <span className="font-editorial text-2xl tracking-[0.2em] text-[#1C1917]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="text-[9px] uppercase tracking-[0.26em] text-[#6B6259]">
                {SITE_CONFIG.tagline}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
              className={`flex h-11 w-11 items-center justify-center border border-[#DDD4C7] text-[#1C1917] ${PRESS_CLS}`}
            >
              <X strokeWidth={1.25} className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-6 py-6">
            {[
              { label: 'Shop All Candles', href: '#collections' },
              { label: 'Scent Quiz', href: '#scent-finder' },
              { label: 'Candle Care', href: '#the-ritual' },
              { label: 'Events & Custom Gifts', href: '#bespoke-events' },
            ].map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-editorial flex min-h-[44px] items-baseline gap-4 text-3xl font-light text-[#1C1917] transition-colors hover:italic hover:text-[#9A7B4F]"
              >
                <span className="font-sans text-[10px] tracking-[0.2em] text-[#9A7B4F]">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#DDD4C7] pt-4 text-xs text-[#6B6259]">
            <p className="uppercase tracking-[0.18em] text-[#1C1917]">
              {SITE_CONFIG.contact.location}
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span>{SITE_CONFIG.contact.instagramHandle}</span>
              <span>{SITE_CONFIG.contact.displayPhone}</span>
            </div>
          </div>
        </div>
      )}

      {/* SEARCH OVERLAY */}
      {isSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Candles"
          onClick={() => setIsSearchOpen(false)}
          className="anim-backdrop-in fixed inset-0 z-50 bg-[#1C1917]/40 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="anim-search-in w-full border-b border-[#DDD4C7] bg-[#F7F4EF] px-4 py-6 sm:px-8 md:px-12 md:py-8"
          >
            <div className="mx-auto max-w-5xl">
              <div className="flex items-center gap-3 border-b border-[#1C1917]/30 pb-2.5">
                <Search
                  strokeWidth={1.25}
                  className="h-5 w-5 shrink-0 text-[#6B6259]"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by scent or note (e.g. Lavender, Oud, Vanilla)..."
                  className="font-editorial w-full bg-transparent text-base text-[#1C1917] placeholder:text-[#6B6259]/70 focus:outline-none sm:text-2xl"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className={`flex h-11 w-11 items-center justify-center text-[#6B6259] hover:text-[#1C1917] ${PRESS_CLS}`}
                >
                  <X strokeWidth={1.25} className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5">
                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#6B6259]">
                  {searchQuery.trim()
                    ? `Matching Candles (${searchResults.length})`
                    : 'Popular Candles'}
                </p>

                {searchResults.length === 0 ? (
                  <p className="font-editorial py-6 text-lg italic text-[#6B6259]">
                    No candles found for &ldquo;{searchQuery}&rdquo;. Try
                    &ldquo;Lavender&rdquo;, &ldquo;Strawberry&rdquo;, or
                    &ldquo;Oud&rdquo;.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
                    {searchResults.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          setSelectedProduct(product);
                          setIsSearchOpen(false);
                        }}
                        className={`group flex items-center gap-3.5 border border-[#DDD4C7] bg-[#EDE7DD]/40 p-2.5 text-left hover:border-[#9A7B4F] sm:flex-col sm:items-start sm:p-3 ${PRESS_CLS}`}
                      >
                        <div className="aspect-[4/5] w-14 shrink-0 overflow-hidden bg-[#EDE7DD] sm:w-full">
                          <img
                            src={product.images[0] || MEDIA.fallbackImage}
                            onError={handleImgError}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B6259]">
                            {product.category}
                          </p>
                          <p className="font-editorial mt-0.5 truncate text-lg text-[#1C1917]">
                            {product.name}
                          </p>
                          <p className="mt-1 text-xs tabular-nums text-[#1C1917]">
                            {formatCurrency(product.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddWithPrompt}
          onBuyNow={handleBuyNow}
        />
      )}

      {/* CENTER-SCREEN ADDED-TO-CART MODAL */}
      {addedPrompt && (
        <AddedToCartModal
          prompt={addedPrompt}
          freeGiftWrapUnlocked={freeGiftWrapUnlocked}
          remainingForFreeGiftWrap={remainingForFreeGiftWrap}
          freeGiftWrapProgress={freeGiftWrapProgress}
          onKeepShopping={() => setAddedPrompt(null)}
          onGoToCart={() => {
            setAddedPrompt(null);
            setIsCartOpen(true);
          }}
        />
      )}

      {/* SLIDE-OVER CART DRAWER */}
      {isCartOpen && (
        <CartDrawer
          items={cartItems}
          itemCount={itemCount}
          subtotal={subtotal}
          giftNote={giftNote}
          setGiftNote={setGiftNote}
          freeGiftWrapUnlocked={freeGiftWrapUnlocked}
          remainingForFreeGiftWrap={remainingForFreeGiftWrap}
          freeGiftWrapProgress={freeGiftWrapProgress}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
          onClose={() => setIsCartOpen(false)}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
      )}

      {/* CHECKOUT & WHATSAPP RECEIPT MODAL */}
      {isCheckoutOpen && (
        <CheckoutModal
          cartItems={cartItems}
          subtotal={subtotal}
          giftNote={giftNote}
          freeGiftWrapUnlocked={freeGiftWrapUnlocked}
          onClose={() => setIsCheckoutOpen(false)}
          onOrderCompleteCleanup={() => {
            setCartItems([]);
            setGiftNote('');
          }}
        />
      )}

      {/* CUSTOM EVENT INQUIRY MODAL */}
      {isEventInquiryOpen && (
        <EventInquiryModal onClose={() => setIsEventInquiryOpen(false)} />
      )}

      {/* VERCEL WEB ANALYTICS */}
      <Analytics />
    </div>
  );
}
