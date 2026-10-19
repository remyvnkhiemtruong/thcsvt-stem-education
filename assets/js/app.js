/**
 * VVK STEM PORTAL - Core Application Engine
 * Trường THPT Võ Văn Kiệt • Clean, Pure Offline Educational Platform
 */

(function () {
  'use strict';

  // --- Core Utility Icons ---
  const CORE_ICONS = {
    star: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    starOutline: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    play: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    projector: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 7l14 0"/><path d="M18 18h.01"/><path d="M12 18h.01"/><path d="M6 18h.01"/><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/></svg>`
  };

  // --- Rich STEM Experiment SVG Icons (Offline Vector Illustrations) ---
  const STEM_ICONS = {
    "atom": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(90 12 12)"/></svg>`,
    "circuit": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="3"/><line x1="10" y1="10" x2="14" y2="14"/><line x1="14" y1="10" x2="10" y2="14"/><line x1="3" y1="9" x2="7" y2="9"/><line x1="5" y1="7" x2="5" y2="11"/></svg>`,
    "flask": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v4.5L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 6.5V2h-4z"/><line x1="8.5" y1="2" x2="15.5" y2="2"/><path d="M7 15h10"/><circle cx="10" cy="18" r="0.5" fill="currentColor"/><circle cx="14" cy="17" r="0.5" fill="currentColor"/></svg>`,
    "dna": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3c4 3 6 7 6 9s-2 6-6 9"/><path d="M20 3c-4 3-6 7-6 9s2 6 6 9"/><line x1="6.5" y1="5.5" x2="17.5" y2="5.5"/><line x1="4.5" y1="10" x2="19.5" y2="10"/><line x1="4.5" y1="14" x2="19.5" y2="14"/><line x1="6.5" y1="18.5" x2="17.5" y2="18.5"/></svg>`,
    "calculator": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><circle cx="8" cy="11" r="1" fill="currentColor"/><circle cx="12" cy="11" r="1" fill="currentColor"/><circle cx="16" cy="11" r="1" fill="currentColor"/><circle cx="8" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="15" r="1" fill="currentColor"/><circle cx="16" cy="15" r="1" fill="currentColor"/><circle cx="8" cy="19" r="1" fill="currentColor"/><circle cx="12" cy="19" r="1" fill="currentColor"/><circle cx="16" cy="19" r="1" fill="currentColor"/></svg>`,
    "earth": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M11.5 3a13 13 0 0 0 0 18"/><path d="M12.5 3a13 13 0 0 1 0 18"/></svg>`,
    "wave": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-3"/><line x1="2" y1="19" x2="22" y2="19" stroke-dasharray="2 2"/></svg>`,
    "lens": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C8 6 8 18 12 22c4-4 4-16 0-20z"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="11" y2="9"/><line x1="13" y1="9" x2="22" y2="15"/></svg>`,
    "prism": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 2 21 22 21 12 3"/><line x1="2" y1="14" x2="8" y2="12"/><line x1="15" y1="13" x2="22" y2="10"/><line x1="16" y1="15" x2="22" y2="13"/><line x1="17" y1="17" x2="22" y2="16"/></svg>`,
    "magnet": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v7a8 8 0 0 0 16 0V4"/><line x1="4" y1="9" x2="8" y2="9"/><line x1="16" y1="9" x2="20" y2="9"/><rect x="4" y="4" width="4" height="5"/><rect x="16" y="4" width="4" height="5"/></svg>`,
    "scale": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><polyline points="4 8 12 6 20 8"/><path d="M2 13l2-5 2 5a2 2 0 0 1-4 0z"/><path d="M18 13l2-5 2 5a2 2 0 0 1-4 0z"/><path d="M8 21h8"/></svg>`,
    "balance": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 15 9 20 15 20 12 15"/><line x1="4" y1="13" x2="20" y2="13"/><line x1="4" y1="13" x2="2" y2="18"/><line x1="20" y1="13" x2="22" y2="18"/><path d="M2 18h4"/><path d="M18 18h4"/><circle cx="12" cy="7" r="3"/></svg>`,
    "pendulum": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="18" y2="3"/><line x1="12" y1="3" x2="16" y2="16"/><circle cx="17" cy="18" r="3"/><path d="M7 18a10 10 0 0 0 10 0" stroke-dasharray="2 2"/></svg>`,
    "spring": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="5"/><path d="M12 5l4 2-8 3 8 3-8 3 8 3-4 2"/><line x1="12" y1="21" x2="12" y2="23"/><rect x="8" y="19" width="8" height="4" rx="1"/></svg>`,
    "cannon": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19l4-8 10 5-4 8z"/><circle cx="7" cy="17" r="4"/><path d="M15 11l6-4"/><path d="M14 6c3-3 6-1 7 1" stroke-dasharray="2 2"/></svg>`,
    "skater": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8c2 9 8 13 18 13"/><circle cx="14" cy="6" r="2"/><line x1="14" y1="8" x2="11" y2="14"/><line x1="11" y1="14" x2="7" y2="15"/><line x1="11" y1="14" x2="15" y2="18"/></svg>`,
    "gauge": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-4"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M6.5 17.5a7 7 0 1 1 11 0"/></svg>`,
    "fraction": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/><path d="M12 12L5.6 18.4"/></svg>`,
    "parabola": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="18" x2="21" y2="18"/><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 6c3 10 5 10 7 10s4 0 7-10"/></svg>`,
    "flame": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A4 4 0 1 0 15 11c0-4-3-6.5-3-6.5S9 8 9 12c-2 0-3 1-3 2.5a3.5 3.5 0 0 0 2.5 3.5z"/></svg>`,
    "molecule": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><line x1="9.5" y1="11.5" x2="7.5" y2="14.5"/><line x1="14.5" y1="11.5" x2="16.5" y2="14.5"/></svg>`,
    "zap": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    "droplet": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/><line x1="5" y1="16" x2="19" y2="16" stroke-dasharray="2 2"/></svg>`,
    "vector": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="21" x2="18" y2="6"/><polyline points="10 6 18 6 18 14"/><line x1="3" y1="21" x2="12" y2="21"/><polyline points="8 17 12 21 8 25"/></svg>`,
    "grid": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`,
    "ruler": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="22" y2="12"/><line x1="4" y1="8" x2="4" y2="16"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="16" y1="10" x2="16" y2="14"/><line x1="20" y1="8" x2="20" y2="16"/></svg>`,
    "cell": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="7" cy="9" r="1" fill="currentColor"/><circle cx="16" cy="15" r="1" fill="currentColor"/></svg>`,
    "neuron": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="12" r="3"/><line x1="10" y1="12" x2="18" y2="12"/><line x1="4" y1="12" x2="1" y2="10"/><line x1="5" y1="9" x2="3" y2="6"/><line x1="5" y1="15" x2="3" y2="18"/><circle cx="18" cy="12" r="1.5"/><line x1="18" y1="12" x2="22" y2="9"/><line x1="18" y1="12" x2="22" y2="15"/></svg>`,
    "ph-meter": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="3"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="14" x2="17" y2="14"/><circle cx="12" cy="5" r="1" fill="currentColor"/><path d="M10 17h4"/></svg>`,
    "solar-system": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><circle cx="20" cy="10" r="1.5" fill="currentColor"/><ellipse cx="12" cy="12" rx="7" ry="2.5" transform="rotate(45 12 12)"/><circle cx="6" cy="9" r="1" fill="currentColor"/></svg>`,
    "states": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="8" cy="16" r="1.5" fill="currentColor"/><circle cx="12" cy="16" r="1.5" fill="currentColor"/><circle cx="16" cy="16" r="1.5" fill="currentColor"/><circle cx="10" cy="13" r="1.5" fill="currentColor"/><circle cx="14" cy="13" r="1.5" fill="currentColor"/><circle cx="12" cy="8" r="1.5" fill="currentColor"/></svg>`,
    "orbit": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="9" ry="5" transform="rotate(-25 12 12)"/><circle cx="19" cy="8" r="1.5" fill="currentColor"/></svg>`,
    "gravity": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="4"/><circle cx="18" cy="12" r="2.5"/><line x1="10" y1="12" x2="14" y2="12"/><polyline points="12 10 14 12 12 14"/><polyline points="12 10 10 12 12 14"/></svg>`,
    "push": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="9" width="10" height="10" rx="1"/><path d="M3 14h6"/><polyline points="6 11 9 14 6 17"/><circle cx="6" cy="6" r="2"/></svg>`,
    "equal": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/></svg>`,
    "algebra": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l6 12"/><path d="M10 6l-6 12"/><path d="M15 15l4-8"/><path d="M15 7l2 4 2-4"/></svg>`,
    "symbols": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="8" x2="11" y2="8"/><line x1="8" y1="5" x2="8" y2="11"/><line x1="13" y1="8" x2="19" y2="8"/><line x1="13" y1="15" x2="19" y2="15"/><line x1="13" y1="18" x2="19" y2="18"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="9" y1="14" x2="5" y2="18"/></svg>`,
    "gas": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="15" rx="2"/><path d="M9 6V3h6v3"/><circle cx="8" cy="11" r="1" fill="currentColor"/><circle cx="16" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="14" r="1" fill="currentColor"/><circle cx="8" cy="17" r="1" fill="currentColor"/><circle cx="15" cy="17" r="1" fill="currentColor"/></svg>`,
    "beaker": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V4z"/><line x1="3" y1="4" x2="21" y2="4"/><line x1="5" y1="12" x2="19" y2="12"/><line x1="8" y1="8" x2="11" y2="8"/><line x1="8" y1="16" x2="11" y2="16"/></svg>`,
    "bell-curve": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="20" x2="21" y2="20"/><path d="M3 19c4 0 5-1 7-7 1-3 1-7 2-7s1 4 2 7c2 6 3 7 7 7"/><line x1="12" y1="5" x2="12" y2="20" stroke-dasharray="2 2"/></svg>`,
    "bunny": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 13c-2 0-4 1.5-4 4 0 3 3 4 7 4s7-1 7-4c0-2.5-2-4-4-4"/><circle cx="9" cy="9" r="3"/><circle cx="15" cy="9" r="3"/><path d="M9 6C9 3 11 1 12 1s3 2 3 5"/><path d="M15 6c0-3 2-5 3-5s3 2 3 5"/><circle cx="10" cy="9" r="0.5" fill="currentColor"/><circle cx="14" cy="9" r="0.5" fill="currentColor"/></svg>`,
    "calculus": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4c-2 0-3 1-3 3v10c0 2-1 3-3 3"/><line x1="10" y1="10" x2="16" y2="10"/><path d="M17 18l3-6"/><path d="M20 18l-3-6"/></svg>`,
    "capacitor": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="9" y2="12"/><line x1="9" y1="5" x2="9" y2="19"/><line x1="15" y1="5" x2="15" y2="19"/><line x1="15" y1="12" x2="22" y2="12"/><line x1="6" y1="8" x2="8" y2="8"/><line x1="7" y1="7" x2="7" y2="9"/><line x1="16" y1="8" x2="18" y2="8"/></svg>`,
    "chart-bar": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    "circle-trig": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="12" y1="12" x2="18.5" y2="5.5"/><line x1="18.5" y1="12" x2="18.5" y2="5.5" stroke-dasharray="2 2"/></svg>`,
    "collision": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="4"/><circle cx="18" cy="12" r="4"/><line x1="10" y1="12" x2="14" y2="12"/><line x1="12" y1="9" x2="12" y2="15"/></svg>`,
    "compare": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 6 9 12 15 18"/><line x1="18" y1="6" x2="18" y2="18"/></svg>`,
    "compass": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="12 6 15 12 12 18 9 12 12 6"/></svg>`,
    "cube": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.5l-9 5.25-9-5.25V7.5l9-5.25 9 5.25v9z"/><path d="M3.3 7.5L12 12.5l8.7-5"/><line x1="12" y1="21.75" x2="12" y2="12.5"/></svg>`,
    "curve": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="21" x2="21" y2="21"/><line x1="3" y1="3" x2="3" y2="21"/><path d="M4 17c4-1 6-7 10-9s5 1 7-4"/><circle cx="7" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="10" r="1" fill="currentColor"/><circle cx="17" cy="7" r="1" fill="currentColor"/></svg>`,
    "decimals": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="6" height="6"/><rect x="14" y="5" width="6" height="6"/><circle cx="12" cy="17" r="2" fill="currentColor"/></svg>`,
    "dice": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="16" cy="16" r="1.5" fill="currentColor"/><circle cx="16" cy="8" r="1.5" fill="currentColor"/><circle cx="8" cy="16" r="1.5" fill="currentColor"/></svg>`,
    "dipole": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="4"/><circle cx="18" cy="12" r="4"/><line x1="4" y1="12" x2="8" y2="12"/><line x1="6" y1="10" x2="6" y2="14"/><line x1="16" y1="12" x2="20" y2="12"/></svg>`,
    "electric-field": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="12" r="3"/><circle cx="17" cy="12" r="3"/><path d="M7 6c3 2 7 2 10 0"/><path d="M7 18c3-2 7-2 10 0"/><line x1="10" y1="12" x2="14" y2="12"/><line x1="6" y1="12" x2="8" y2="12"/><line x1="7" y1="11" x2="7" y2="13"/><line x1="16" y1="12" x2="18" y2="12"/></svg>`,
    "eye": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    "function": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="5" width="10" height="14" rx="2"/><path d="M11 9c-1 0-2 .5-2 1.5v3c0 1 .5 1.5 2 1.5"/><line x1="8" y1="12" x2="13" y2="12"/><line x1="2" y1="12" x2="7" y2="12"/><line x1="17" y1="12" x2="22" y2="12"/><polyline points="19 9 22 12 19 15"/></svg>`,
    "generator": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M9 12c1.5-3 4.5-3 6 0s4.5 3 6 0"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/></svg>`,
    "geometry-3d": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2"/><circle cx="4" cy="18" r="2"/><circle cx="20" cy="18" r="2"/><circle cx="12" cy="13" r="2"/><line x1="12" y1="6" x2="12" y2="11"/><line x1="10.5" y1="14" x2="5.5" y2="17"/><line x1="13.5" y1="14" x2="18.5" y2="17"/><line x1="6" y1="18" x2="18" y2="18"/></svg>`,
    "light-beam": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 8 7 8 13 4 13 20 7 16 3 16 3 8"/><line x1="17" y1="8" x2="22" y2="6"/><line x1="17" y1="12" x2="22" y2="12"/><line x1="17" y1="16" x2="22" y2="18"/></svg>`,
    "line-chart": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="20" x2="21" y2="20"/><line x1="3" y1="4" x2="3" y2="20"/><polyline points="4 16 10 10 15 13 21 5"/></svg>`,
    "multiply": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="8" y1="8" x2="16" y2="16"/><line x1="16" y1="8" x2="8" y2="16"/></svg>`,
    "ohm": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4c1-3 1-5 1-7a3 3 0 0 1 6 0c0 2 0 4 1 7h4"/></svg>`,
    "particles": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2" fill="currentColor"/><circle cx="18" cy="8" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><circle cx="6" cy="18" r="1.5" fill="currentColor"/><circle cx="18" cy="17" r="2" fill="currentColor"/></svg>`,
    "planet": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="3.5" transform="rotate(-20 12 12)"/></svg>`,
    "play": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 18 12 6 20 6 4" fill="currentColor"/></svg>`,
    "price-tag": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`,
    "probability": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><circle cx="12" cy="7" r="1" fill="currentColor"/><circle cx="8" cy="11" r="1" fill="currentColor"/><circle cx="16" cy="11" r="1" fill="currentColor"/><circle cx="5" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="15" r="1" fill="currentColor"/><circle cx="19" cy="15" r="1" fill="currentColor"/><line x1="2" y1="21" x2="22" y2="21"/><path d="M4 21v-3h3v3h3v-3h4v3h3v-3h3v3"/></svg>`,
    "quantum": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M8 9c0 2 2 4 4 4s4-2 4-4"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
    "ratio": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="8" cy="7" r="2" fill="currentColor"/><circle cx="16" cy="7" r="2" fill="currentColor"/><circle cx="12" cy="17" r="2" fill="currentColor"/></svg>`,
    "resistor": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="6" y2="12"/><polyline points="6 12 8 8 11 16 14 8 16 16 18 12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>`,
    "sandwich": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="4" rx="2"/><rect x="3" y="15" width="18" height="4" rx="2"/><line x1="3" y1="11" x2="21" y2="11"/><circle cx="7" cy="13" r="1" fill="currentColor"/><circle cx="12" cy="13" r="1" fill="currentColor"/><circle cx="17" cy="13" r="1" fill="currentColor"/></svg>`,
    "scatter-plot": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="21" x2="21" y2="21"/><line x1="3" y1="3" x2="3" y2="21"/><line x1="5" y1="18" x2="19" y2="6" stroke-dasharray="2 2"/><circle cx="7" cy="15" r="1.5" fill="currentColor"/><circle cx="10" cy="13" r="1.5" fill="currentColor"/><circle cx="13" cy="10" r="1.5" fill="currentColor"/><circle cx="15" cy="11" r="1.5" fill="currentColor"/><circle cx="18" cy="7" r="1.5" fill="currentColor"/></svg>`,
    "slope": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="21" x2="21" y2="21"/><line x1="3" y1="3" x2="3" y2="21"/><line x1="4" y1="18" x2="19" y2="6"/><polyline points="10 13 16 13 16 8"/></svg>`,
    "spark": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></svg>`,
    "spectrometer": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="4" width="8" height="16" rx="1"/><line x1="2" y1="12" x2="8" y2="12"/><line x1="16" y1="12" x2="22" y2="12"/><polyline points="19 9 22 12 19 15"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>`,
    "spectrum": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="19" x2="21" y2="19"/><path d="M3 18c3-1 4-13 7-13 3 0 5 10 11 13"/><line x1="10" y1="5" x2="10" y2="19" stroke-dasharray="2 2"/></svg>`,
    "square": `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="1"/><line x1="4" y1="4" x2="20" y2="20" stroke-dasharray="2 2"/></svg>`
  };

  // Helper to fetch SVG icon by simulation object
  function getSimSvg(sim) {
    if (sim.icon && STEM_ICONS[sim.icon]) return STEM_ICONS[sim.icon];
    if (sim.subject && STEM_ICONS[sim.subject]) return STEM_ICONS[sim.subject];
    return STEM_ICONS["atom"];
  }

  // --- Subject Metadata ---
  const SUBJECTS = [
    { id: 'all', vi: 'Tất cả môn học', en: 'All Subjects' },
    { id: 'physics', vi: 'Vật lý', en: 'Physics' },
    { id: 'chemistry', vi: 'Hóa học', en: 'Chemistry' },
    { id: 'biology', vi: 'Sinh học', en: 'Biology' },
    { id: 'math', vi: 'Toán học', en: 'Mathematics' },
    { id: 'earth-space', vi: 'Khoa học Trái đất', en: 'Earth & Space' }
  ];

  // --- Clean Quick Topics (No Emojis) ---
  const QUICK_TOPICS = {
    vi: [
      { keyword: 'mach dien', label: 'Mạch điện' },
      { keyword: 'quang hoc', label: 'Quang học' },
      { keyword: 'luc', label: 'Lực & Chuyển động' },
      { keyword: 'axit', label: 'Axit & Bazơ' },
      { keyword: 'nguyen tu', label: 'Cấu tạo Nguyên tử' },
      { keyword: 'do thi', label: 'Đồ thị & Hàm số' },
      { keyword: 'phan so', label: 'Phân số' },
      { keyword: 'gene', label: 'Di truyền & Gene' },
      { keyword: 'trai dat', label: 'Khoa học Trái đất' },
      { keyword: 'song', label: 'Sóng & Âm thanh' }
    ],
    en: [
      { keyword: 'circuit', label: 'Circuits' },
      { keyword: 'optics', label: 'Optics & Light' },
      { keyword: 'force', label: 'Forces & Motion' },
      { keyword: 'acid', label: 'Acids & Bases' },
      { keyword: 'atom', label: 'Atomic Structure' },
      { keyword: 'graph', label: 'Graphing & Functions' },
      { keyword: 'fraction', label: 'Fractions' },
      { keyword: 'gene', label: 'Genetics & DNA' },
      { keyword: 'earth', label: 'Earth & Space' },
      { keyword: 'wave', label: 'Waves & Sound' }
    ]
  };

  // --- Clean Localization Strings ---
  const I18N = {
    vi: {
      siteTitle: 'VVK STEM | Trường THPT Võ Văn Kiệt',
      fullscreen: 'Toàn màn hình',
      themeLight: 'Sáng',
      themeDark: 'Tối',
      themeProjector: 'Máy chiếu',
      searchPlaceholder: 'Tìm kiếm bài học theo tên, khái niệm, từ khóa...',
      quickTopicsLabel: 'Từ khóa phổ biến:',
      gradeAll: 'Tất cả cấp',
      gradeElementary: 'Tiểu học',
      gradeMiddle: 'THCS',
      gradeHigh: 'THPT',
      gradeUniversity: 'Đại học',
      sortLabel: 'Sắp xếp:',
      sortNameAsc: 'Tên (A → Z)',
      sortNameDesc: 'Tên (Z → A)',
      sortSubject: 'Theo môn học',
      sortFeatured: 'Ưu tiên nổi bật',
      sortRecent: 'Mới mở gần đây',
      sortFavorites: 'Đã lưu yêu thích',
      showingResults: 'Hiển thị',
      simulationsCount: 'bài học mô phỏng',
      emptyTitle: 'Không tìm thấy bài học phù hợp',
      emptyDesc: 'Hãy thử tìm kiếm với từ khóa khác hoặc đặt lại bộ lọc.',
      resetBtn: 'Đặt lại bộ lọc',
      modalReload: 'Tải lại',
      modalFullscreen: 'Toàn màn hình',
      modalNewTab: 'Tab mới',
      modalClose: 'Đóng',
      modalLoading: 'Đang nạp mô phỏng bài học...',
      launchBtn: 'Mở mô phỏng',
      footerTagline: 'Trường THPT Võ Văn Kiệt • Cổng tra cứu và khởi chạy mô phỏng STEM ngoại tuyến',
      footerCredit: 'Các mô phỏng tương tác bản quyền thuộc về PhET Interactive Simulations, University of Colorado Boulder (phet.colorado.edu), phát hành theo giấy phép Creative Commons Attribution 4.0 (CC BY 4.0).'
    },
    en: {
      siteTitle: 'VVK STEM | Vo Van Kiet High School',
      fullscreen: 'Fullscreen',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeProjector: 'Projector',
      searchPlaceholder: 'Search simulations by title, topic, keyword...',
      quickTopicsLabel: 'Popular topics:',
      gradeAll: 'All Grades',
      gradeElementary: 'Elementary',
      gradeMiddle: 'Middle School',
      gradeHigh: 'High School',
      gradeUniversity: 'University',
      sortLabel: 'Sort by:',
      sortNameAsc: 'Name (A → Z)',
      sortNameDesc: 'Name (Z → A)',
      sortSubject: 'By Subject',
      sortFeatured: 'Most Popular',
      sortRecent: 'Recently Played',
      sortFavorites: 'Bookmarks',
      showingResults: 'Showing',
      simulationsCount: 'simulations',
      emptyTitle: 'No simulations found',
      emptyDesc: 'Try searching for another topic or reset the filters.',
      resetBtn: 'Reset filters',
      modalReload: 'Reload',
      modalFullscreen: 'Fullscreen',
      modalNewTab: 'New Tab',
      modalClose: 'Close',
      modalLoading: 'Loading simulation...',
      launchBtn: 'Launch Simulation',
      footerTagline: 'Vo Van Kiet High School • Offline STEM & Math Interactive Simulations Portal',
      footerCredit: 'Interactive simulations copyright by PhET Interactive Simulations, University of Colorado Boulder (phet.colorado.edu), released under Creative Commons Attribution 4.0 (CC BY 4.0).'
    }
  };

  // --- Safe LocalStorage Utilities ---
  function safeStorageGet(key, defaultVal) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : defaultVal;
    } catch (e) {
      console.warn(`[VVK Portal] safeStorageGet('${key}') fallback:`, e);
      return defaultVal;
    }
  }

  function safeStorageGetJson(key, defaultVal) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : defaultVal;
    } catch (e) {
      console.warn(`[VVK Portal] safeStorageGetJson('${key}') fallback:`, e);
      return defaultVal;
    }
  }

  function safeStorageSet(key, val) {
    try {
      localStorage.setItem(key, typeof val === 'string' ? val : JSON.stringify(val));
    } catch (e) {
      console.warn(`[VVK Portal] safeStorageSet('${key}') failed:`, e);
    }
  }

  // --- Diacritic Removal Helper ---
  function removeDiacritics(str) {
    if (!str) return '';
    return str.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().trim();
  }

  // --- State Store ---
  const state = {
    lang: safeStorageGet('vvk_portal_lang', 'vi'),
    theme: safeStorageGet('vvk_portal_theme', 'light'),
    subject: 'all',
    grade: 'all',
    searchQuery: '',
    sortBy: 'name-asc',
    viewMode: safeStorageGet('vvk_portal_view', 'grid'),
    favorites: safeStorageGetJson('vvk_portal_favorites', []),
    recent: safeStorageGetJson('vvk_portal_recent', []),
    currentSimInModal: null,
    currentSimModalLang: 'vi',
    previousActiveElement: null
  };

  function getSimDatabase() {
    if (typeof VVK_SIMULATIONS !== 'undefined') return VVK_SIMULATIONS;
    return [];
  }

  // --- Cached Elements ---
  const elements = {
    html: document.documentElement,
    btnFullscreen: document.getElementById('btn-fullscreen'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    langViBtn: document.getElementById('lang-vi-btn'),
    langEnBtn: document.getElementById('lang-en-btn'),
    btnBrandHome: document.getElementById('btn-brand-home'),
    subjectNavBar: document.getElementById('subject-nav-bar'),
    searchBar: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear-btn'),
    quickTopicsList: document.getElementById('quick-topics-list'),
    simGrid: document.getElementById('sim-grid'),
    resultsCount: document.getElementById('results-count'),
    sortSelect: document.getElementById('sort-select'),
    viewToggleGrid: document.getElementById('view-grid-btn'),
    viewToggleList: document.getElementById('view-list-btn'),
    gradePills: document.getElementById('grade-pills'),
    backToTopBtn: document.getElementById('btn-back-to-top'),
    // Modal
    modalOverlay: document.getElementById('modal-overlay'),
    modalIframe: document.getElementById('modal-iframe'),
    modalTitle: document.getElementById('modal-sim-title'),
    modalBadge: document.getElementById('modal-subject-badge'),
    modalIcon: document.getElementById('modal-sim-icon'),
    modalLoader: document.getElementById('modal-loader'),
    modalLangVi: document.getElementById('modal-lang-vi'),
    modalLangEn: document.getElementById('modal-lang-en'),
    modalFullscreen: document.getElementById('modal-btn-fullscreen'),
    modalReload: document.getElementById('modal-btn-reload'),
    modalClose: document.getElementById('modal-btn-close')
  };

  // --- Fullscreen Controller ---
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
      else if (document.documentElement.webkitRequestFullscreen) document.documentElement.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  }

  function handleFullscreenChange() {
    if (elements.btnFullscreen) {
      elements.btnFullscreen.classList.toggle('active', !!document.fullscreenElement);
    }
  }

  // --- Theme Controller ---
  function applyTheme(theme) {
    state.theme = theme;
    safeStorageSet('vvk_portal_theme', theme);
    elements.html.setAttribute('data-theme', theme);
    const t = I18N[state.lang] || I18N.vi;

    if (elements.themeToggleBtn) {
      if (theme === 'light') {
        elements.themeToggleBtn.innerHTML = `${CORE_ICONS.moon} <span>${t.themeDark}</span>`;
      } else if (theme === 'dark') {
        elements.themeToggleBtn.innerHTML = `${CORE_ICONS.projector} <span>${t.themeProjector}</span>`;
      } else {
        elements.themeToggleBtn.innerHTML = `${CORE_ICONS.sun} <span>${t.themeLight}</span>`;
      }
    }
  }

  function cycleTheme() {
    if (state.theme === 'light') applyTheme('dark');
    else if (state.theme === 'dark') applyTheme('projector');
    else applyTheme('light');
  }

  // --- Render Subject Horizontal Tabs ---
  function renderSubjectNav() {
    if (!elements.subjectNavBar) return;
    const sims = getSimDatabase();
    const isVi = state.lang === 'vi';

    elements.subjectNavBar.innerHTML = SUBJECTS.map(s => {
      const count = s.id === 'all' ? sims.length : sims.filter(item => item.subject === s.id).length;
      const title = isVi ? s.vi : s.en;
      const isActive = state.subject === s.id;

      return `
        <button class="subject-tab-btn ${isActive ? 'active' : ''}" data-subject="${s.id}" aria-label="${title} (${count} bài học)">
          <span>${title}</span>
          <span class="subject-tab-badge">${count}</span>
        </button>
      `;
    }).join('');

    elements.subjectNavBar.querySelectorAll('.subject-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.subject = btn.getAttribute('data-subject');
        renderSubjectNav();
        renderSimulations();
      });
    });
  }

  // --- Render Clean Quick Topic Pills ---
  function renderQuickTopics() {
    if (!elements.quickTopicsList) return;
    const topics = QUICK_TOPICS[state.lang] || QUICK_TOPICS.vi;

    elements.quickTopicsList.innerHTML = topics.map(t => `
      <button class="topic-pill" data-keyword="${t.keyword}">${t.label}</button>
    `).join('');

    elements.quickTopicsList.querySelectorAll('.topic-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const kw = btn.getAttribute('data-keyword');
        if (elements.searchBar) elements.searchBar.value = btn.textContent;
        state.searchQuery = kw;
        if (elements.searchClear) elements.searchClear.style.display = 'block';
        renderSimulations();
      });
    });
  }

  // --- Localization Engine ---
  function applyLanguage(lang) {
    state.lang = lang;
    safeStorageSet('vvk_portal_lang', lang);
    const t = I18N[lang] || I18N.vi;

    if (elements.langViBtn && elements.langEnBtn) {
      elements.langViBtn.classList.toggle('active', lang === 'vi');
      elements.langEnBtn.classList.toggle('active', lang === 'en');
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    if (elements.searchBar) {
      elements.searchBar.placeholder = t.searchPlaceholder;
    }

    renderQuickTopics();
    renderSubjectNav();
    renderSimulations();
  }

  // --- Simulation Filter & Scoring Engine ---
  function getFilteredSimulations() {
    const simList = getSimDatabase();
    let list = [...simList];
    const isVi = state.lang === 'vi';

    // 1. Subject filter
    if (state.subject !== 'all') {
      list = list.filter(s => s.subject === state.subject);
    }

    // 2. Grade filter
    if (state.grade !== 'all') {
      list = list.filter(s => s.grades && s.grades.includes(state.grade));
    }

    // 3. Search query tokenization & relevance scoring
    const rawQ = state.searchQuery.trim();
    const normQ = removeDiacritics(rawQ);

    if (normQ) {
      const tokens = normQ.split(/\s+/).filter(t => t.length > 0);
      const scored = [];

      for (const sim of list) {
        let score = 0;
        const viTitle = removeDiacritics(sim.viTitle || '');
        const enTitle = removeDiacritics(sim.enTitle || '');
        const id = removeDiacritics(sim.id || '');
        const viTopic = removeDiacritics(sim.subtopicVi || '');
        const enTopic = removeDiacritics(sim.subtopicEn || '');
        const viKws = (sim.keywords && sim.keywords.vi ? sim.keywords.vi : []).map(removeDiacritics);
        const enKws = (sim.keywords && sim.keywords.en ? sim.keywords.en : []).map(removeDiacritics);

        // Exact title match
        if (viTitle === normQ || enTitle === normQ) {
          score += 150;
        } else if (viTitle.startsWith(normQ) || enTitle.startsWith(normQ)) {
          score += 80;
        } else if (viTitle.includes(normQ) || enTitle.includes(normQ)) {
          score += 50;
        }

        // Exact ID match
        if (id === normQ) {
          score += 100;
        } else if (id.includes(normQ)) {
          score += 40;
        }

        // Exact keyword phrase match
        if (viKws.includes(normQ) || enKws.includes(normQ)) {
          score += 70;
        }

        // Token matches
        let matchedTokens = 0;
        for (const tok of tokens) {
          let matched = false;
          if (viTitle.includes(tok) || enTitle.includes(tok)) {
            score += 25;
            matched = true;
          }
          if (viKws.some(k => k.includes(tok)) || enKws.some(k => k.includes(tok))) {
            score += 20;
            matched = true;
          }
          if (viTopic.includes(tok) || enTopic.includes(tok)) {
            score += 10;
            matched = true;
          }
          if (id.includes(tok)) {
            score += 10;
            matched = true;
          }
          if (matched) matchedTokens++;
        }

        if (tokens.length > 1 && matchedTokens === tokens.length) {
          score += 30; // bonus for all tokens matching
        }

        // Noise elimination for short 1-2 char queries (e.g. "ph")
        if (normQ.length <= 2) {
          try {
            const wb = new RegExp(`\\b${normQ}\\b`, 'i');
            const hasExactWord = wb.test(viTitle) || wb.test(enTitle) ||
                                 viKws.some(k => wb.test(k)) || enKws.some(k => wb.test(k)) ||
                                 id.startsWith(normQ);
            if (!hasExactWord) score = 0;
          } catch (e) {
            // ignore regex error
          }
        }

        if (score > 0) {
          scored.push({ sim, score });
        }
      }

      scored.sort((a, b) => b.score - a.score);
      list = scored.map(item => item.sim);
    } else {
      // Sorting when no search query
      if (state.sortBy === 'name-asc') {
        list.sort((a, b) => (isVi ? a.viTitle.localeCompare(b.viTitle, 'vi') : a.enTitle.localeCompare(b.enTitle, 'en')));
      } else if (state.sortBy === 'name-desc') {
        list.sort((a, b) => (isVi ? b.viTitle.localeCompare(a.viTitle, 'vi') : b.enTitle.localeCompare(a.enTitle, 'en')));
      } else if (state.sortBy === 'subject') {
        list.sort((a, b) => a.subject.localeCompare(b.subject));
      } else if (state.sortBy === 'featured') {
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      } else if (state.sortBy === 'recent') {
        list.sort((a, b) => {
          const idxA = state.recent.indexOf(a.id);
          const idxB = state.recent.indexOf(b.id);
          if (idxA === -1 && idxB === -1) return 0;
          if (idxA === -1) return 1;
          if (idxB === -1) return -1;
          return idxA - idxB;
        });
      } else if (state.sortBy === 'favorites') {
        list.sort((a, b) => {
          const isFavA = state.favorites.includes(a.id) ? 1 : 0;
          const isFavB = state.favorites.includes(b.id) ? 1 : 0;
          return isFavB - isFavA;
        });
      }
    }

    return list;
  }

  function getGradeLabels(grades) {
    const isVi = state.lang === 'vi';
    const gradeMap = {
      elementary: isVi ? 'Tiểu học' : 'Elementary',
      middle: isVi ? 'THCS' : 'Middle School',
      high: isVi ? 'THPT' : 'High School',
      university: isVi ? 'Đại học' : 'University'
    };
    return grades.map(g => `<span class="grade-tag">${gradeMap[g] || g}</span>`).join('');
  }

  // --- Render Clean Simulation Cards with Rich STEM Icons ---
  function renderSimulations() {
    const totalSims = getSimDatabase().length;
    const list = getFilteredSimulations();
    const t = I18N[state.lang] || I18N.vi;
    const isVi = state.lang === 'vi';

    if (elements.resultsCount) {
      elements.resultsCount.innerHTML = `${t.showingResults} <strong>${list.length}</strong> / <strong>${totalSims}</strong> ${t.simulationsCount}`;
    }

    if (list.length === 0) {
      elements.simGrid.innerHTML = `
        <div class="empty-box" style="grid-column: 1 / -1;">
          <h3 class="empty-title">${t.emptyTitle}</h3>
          <p class="empty-desc">${t.emptyDesc}</p>
          <button class="action-btn" onclick="window.vvkResetFilters()" style="margin-top:0.5rem;">
            ${t.resetBtn}
          </button>
        </div>
      `;
      return;
    }

    elements.simGrid.className = `sim-cards-grid ${state.viewMode === 'list' ? 'list-view' : ''}`;

    elements.simGrid.innerHTML = list.map(sim => {
      const isFav = state.favorites.includes(sim.id);
      const subjectName = isVi ? sim.subjectVi : sim.subjectEn;
      const primaryTitle = isVi ? sim.viTitle : sim.enTitle;
      const secondaryTitle = isVi ? '' : sim.viTitle;
      const topic = isVi ? (sim.subtopicVi || '') : (sim.subtopicEn || '');
      const btnText = t.launchBtn;
      const simSvg = getSimSvg(sim);

      return `
        <article class="sim-card subject-${sim.subject}" data-id="${sim.id}" tabindex="0" role="article" aria-label="${primaryTitle}">
          <div class="sim-card-top">
            <span class="subject-badge">${subjectName}</span>
            <button class="star-bookmark-btn ${isFav ? 'active' : ''}" data-fav-id="${sim.id}" aria-label="${isFav ? (isVi ? 'Bỏ lưu yêu thích: ' + primaryTitle : 'Remove bookmark: ' + primaryTitle) : (isVi ? 'Lưu yêu thích: ' + primaryTitle : 'Bookmark: ' + primaryTitle)}" aria-pressed="${isFav}">
              ${isFav ? CORE_ICONS.star : CORE_ICONS.starOutline}
            </button>
          </div>

          <div class="sim-card-body" data-open-sim="${sim.id}">
            <div class="sim-icon-box" title="${primaryTitle}" aria-hidden="true">
              ${simSvg}
            </div>
            <div class="sim-card-text">
              <h3 class="sim-heading">${primaryTitle}</h3>
              ${secondaryTitle ? `<div class="sim-en-sub">${secondaryTitle}</div>` : ''}
              ${topic ? `<p class="sim-topic-desc">${topic}</p>` : ''}
            </div>
          </div>

          <div class="sim-card-footer">
            <div class="sim-grade-tags" aria-label="Cấp học phù hợp">
              ${getGradeLabels(sim.grades || [])}
            </div>
            <button class="btn-open-sim" data-open-sim="${sim.id}" aria-label="${btnText}: ${primaryTitle}">
              ${CORE_ICONS.play} <span>${btnText}</span>
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  // --- Favorite & History Management ---
  function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx === -1) state.favorites.push(id);
    else state.favorites.splice(idx, 1);
    safeStorageSet('vvk_portal_favorites', state.favorites);
    renderSimulations();
  }

  function recordRecentSim(id) {
    if (!id) return;
    state.recent = [id, ...state.recent.filter(item => item !== id)].slice(0, 24);
    safeStorageSet('vvk_portal_recent', state.recent);
  }

  // --- Modal Player ---
  function openModal(id, lang) {
    const sim = getSimDatabase().find(s => s.id === id);
    if (!sim) return;

    recordRecentSim(id);
    state.previousActiveElement = document.activeElement;
    state.currentSimInModal = sim;
    state.currentSimModalLang = lang;

    const isVi = lang === 'vi';
    const filePath = isVi ? sim.viPath : sim.enPath;

    elements.modalTitle.textContent = isVi ? sim.viTitle : sim.enTitle;
    elements.modalBadge.textContent = isVi ? sim.subjectVi : sim.subjectEn;

    if (elements.modalIcon) {
      elements.modalIcon.className = `modal-icon-badge subject-${sim.subject}`;
      elements.modalIcon.innerHTML = getSimSvg(sim);
    }

    if (elements.modalLangVi) elements.modalLangVi.classList.toggle('active', isVi);
    if (elements.modalLangEn) elements.modalLangEn.classList.toggle('active', !isVi);

    elements.modalLoader.style.display = 'flex';
    // Append ?yotta=false to guarantee 100% pure offline runtime without pinging analytics
    const separator = filePath.includes('?') ? '&' : '?';
    elements.modalIframe.src = `${filePath}${separator}yotta=false`;
    elements.modalIframe.onload = () => {
      elements.modalLoader.style.display = 'none';
    };

    elements.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Set initial focus to close button for a11y
    if (elements.modalClose) {
      elements.modalClose.focus();
    }
  }

  function closeModal() {
    elements.modalOverlay.classList.remove('active');
    elements.modalIframe.src = 'about:blank';
    state.currentSimInModal = null;
    document.body.style.overflow = '';

    // Restore focus back to the triggering element
    if (state.previousActiveElement && typeof state.previousActiveElement.focus === 'function') {
      state.previousActiveElement.focus();
    }
  }

  function switchModalLanguage(newLang) {
    if (!state.currentSimInModal) return;
    state.currentSimModalLang = newLang;
    openModal(state.currentSimInModal.id, newLang);
  }

  function reloadModal() {
    if (elements.modalIframe && elements.modalIframe.src) {
      elements.modalLoader.style.display = 'flex';
      elements.modalIframe.src = elements.modalIframe.src;
    }
  }

  function toggleModalFullscreen() {
    const w = document.querySelector('.modal-window');
    if (!document.fullscreenElement) {
      if (w && w.requestFullscreen) w.requestFullscreen();
      else if (document.documentElement.webkitRequestFullscreen) document.documentElement.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  }

  // Focus trap inside modal
  function handleModalTrap(e) {
    if (!elements.modalOverlay.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = elements.modalOverlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      const focusableArr = Array.from(focusable);
      if (focusableArr.length === 0) return;

      const firstEl = focusableArr[0];
      const lastEl = focusableArr[focusableArr.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstEl) {
          lastEl.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastEl) {
          firstEl.focus();
          e.preventDefault();
        }
      }
    }
  }

  // --- Reset All Filters ---
  function resetAllFilters() {
    state.subject = 'all';
    state.grade = 'all';
    state.searchQuery = '';
    if (elements.searchBar) elements.searchBar.value = '';
    if (elements.searchClear) elements.searchClear.style.display = 'none';

    updateGradeChips();
    renderSubjectNav();
    renderSimulations();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateGradeChips() {
    if (!elements.gradePills) return;
    elements.gradePills.querySelectorAll('.grade-chip').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-grade') === state.grade);
    });
  }

  // --- Event Setup ---
  function initEvents() {
    // Search
    if (elements.searchBar) {
      elements.searchBar.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (elements.searchClear) {
          elements.searchClear.style.display = state.searchQuery ? 'block' : 'none';
        }
        renderSimulations();
      });
    }

    if (elements.searchClear) {
      elements.searchClear.addEventListener('click', () => {
        elements.searchBar.value = '';
        state.searchQuery = '';
        elements.searchClear.style.display = 'none';
        elements.searchBar.focus();
        renderSimulations();
      });
    }

    // Grade pills
    if (elements.gradePills) {
      elements.gradePills.querySelectorAll('.grade-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          state.grade = btn.getAttribute('data-grade');
          updateGradeChips();
          renderSimulations();
        });
      });
    }

    // Sort selector
    if (elements.sortSelect) {
      elements.sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderSimulations();
      });
    }

    // View toggle
    if (elements.viewToggleGrid && elements.viewToggleList) {
      elements.viewToggleGrid.addEventListener('click', () => {
        state.viewMode = 'grid';
        safeStorageSet('vvk_portal_view', 'grid');
        elements.viewToggleGrid.classList.add('active');
        elements.viewToggleList.classList.remove('active');
        renderSimulations();
      });

      elements.viewToggleList.addEventListener('click', () => {
        state.viewMode = 'list';
        safeStorageSet('vvk_portal_view', 'list');
        elements.viewToggleList.classList.add('active');
        elements.viewToggleGrid.classList.remove('active');
        renderSimulations();
      });
    }

    // Home / Brand Reset
    if (elements.btnBrandHome) {
      elements.btnBrandHome.addEventListener('click', (e) => {
        e.preventDefault();
        resetAllFilters();
      });
    }

    // Theme & Fullscreen
    if (elements.themeToggleBtn) elements.themeToggleBtn.addEventListener('click', cycleTheme);
    if (elements.btnFullscreen) elements.btnFullscreen.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    // Language
    if (elements.langViBtn) elements.langViBtn.addEventListener('click', () => applyLanguage('vi'));
    if (elements.langEnBtn) elements.langEnBtn.addEventListener('click', () => applyLanguage('en'));

    // Modal controls
    if (elements.modalClose) elements.modalClose.addEventListener('click', closeModal);
    if (elements.modalOverlay) {
      elements.modalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.modalOverlay) closeModal();
      });
    }
    if (elements.modalLangVi) elements.modalLangVi.addEventListener('click', () => switchModalLanguage('vi'));
    if (elements.modalLangEn) elements.modalLangEn.addEventListener('click', () => switchModalLanguage('en'));
    if (elements.modalReload) elements.modalReload.addEventListener('click', reloadModal);
    if (elements.modalFullscreen) elements.modalFullscreen.addEventListener('click', toggleModalFullscreen);

    // Modal trap & keyboard
    window.addEventListener('keydown', handleModalTrap);

    // Grid Event Delegation for accessible clicks and keyboard actions
    if (elements.simGrid) {
      elements.simGrid.addEventListener('click', (e) => {
        // Star bookmark button
        const favBtn = e.target.closest('.star-bookmark-btn');
        if (favBtn) {
          e.stopPropagation();
          const id = favBtn.getAttribute('data-fav-id');
          if (id) toggleFavorite(id);
          return;
        }

        // Open sim button or card body
        const openTrigger = e.target.closest('[data-open-sim]');
        if (openTrigger) {
          const simId = openTrigger.getAttribute('data-open-sim');
          if (simId) openModal(simId, state.lang);
          return;
        }

        // Fallback: click anywhere on card
        const card = e.target.closest('.sim-card');
        if (card) {
          const simId = card.getAttribute('data-id');
          if (simId) openModal(simId, state.lang);
        }
      });

      // Keyboard accessible card (Enter or Space)
      elements.simGrid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const card = e.target.closest('.sim-card');
          if (card && e.target === card) {
            e.preventDefault();
            const simId = card.getAttribute('data-id');
            if (simId) openModal(simId, state.lang);
          }
        }
      });
    }

    // Back to top
    window.addEventListener('scroll', () => {
      if (elements.backToTopBtn) {
        elements.backToTopBtn.classList.toggle('visible', window.scrollY > 400);
      }
    });

    if (elements.backToTopBtn) {
      elements.backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Global window functions
  window.vvkOpenModal = openModal;
  window.vvkResetFilters = resetAllFilters;

  // Initialize
  function init() {
    applyTheme(state.theme);
    initEvents();
    applyLanguage(state.lang);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
