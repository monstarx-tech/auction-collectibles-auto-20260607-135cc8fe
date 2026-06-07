import React, { useState, useEffect } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Calendar, ShieldCheck, Trophy, ArrowRight, Clock } from 'lucide-react';

export default function HeroAuctionMarquee() {
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, minutes: 47, seconds: 12 });

  useEffect(() => {
    // Elegant countdown updates, ensuring dynamic real-time action feel
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const heroImage = siteContent.hero?.image ?? "https://images.unsplash.com/photo-1540747737956-37872404797a?auto=format&fit=crop&w=1600&q=85";
  const headline = siteContent.hero?.headline ?? "The Harrington Vault";
  const subheadline = siteContent.hero?.subtitle ?? "A Single-Owner Assemblage";
  const desc = siteContent.hero?.description ?? "";
  const statusBadge = siteContent.hero?.statusBadge ?? "Accepting Bids";
  const highlights = siteContent.hero?.highlightItems ?? [];
  const primaryCta = siteContent.hero?.primaryCtaText ?? "Enter Auction Room";
  const secondaryCta = siteContent.hero?.secondaryCtaText ?? "View Catalog";

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden border-b border-opacity-10 border-[#D4A24F] bg-[#07090D] pt-24 pb-16">
      {/* Visual background elements / Vignette overlay */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none opacity-40 z-0"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Dramatic Photographic Catalog Showcase */}
        <div className="lg:col-span-7 space-y-4 group">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#D4A24F]/30 bg-[#0C111A] shadow-2xl shadow-black/90">
            <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-transparent z-10"></div>
            <img 
              src={heroImage} 
              alt={siteContent.hero?.caption ?? "Marquee Collectible Image"} 
              className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
            />
            
            {/* Visual Hook: Gold glowing vertical line accent representing provenance lineage */}
            <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#D4A24F] to-transparent z-20"></div>
            
            {/* Overlay Micro Tagging */}
            <div className="absolute top-4 left-8 z-20 flex space-x-2">
              <span className="px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase bg-[#1B2833]/90 text-[#D4A24F] border border-[#D4A24F]/20 rounded">
                LOT #104 PROVENANCE
              </span>
              <span className="px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase bg-black/80 text-[#F5F3EE] rounded">
                POPULATION 3 Verified
              </span>
            </div>

            {/* Caption Overlay */}
            <div className="absolute bottom-4 left-8 right-4 z-20">
              <p className="text-xs text-[#F5F3EE]/60 font-body italic leading-snug">
                {siteContent.hero?.caption ?? ""}
              </p>
            </div>
          </div>

          {/* Highlights Mini-Badge List */}
          <div className="pt-2">
            <p className="text-xs font-body uppercase tracking-wider text-[#D4A24F]/85 mb-2 font-semibold">Featured Highlights Offered:</p>
            <div className="flex flex-wrap gap-2">
              {highlights.map((item, idx) => (
                <span key={idx} className="text-xs font-body bg-[#1B2833]/40 border border-[#D4A24F]/10 px-3 py-1 text-[#F5F3EE]/80 rounded-sm">
                  ★ {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Narrative, Bid Status & Live Countdown Clock */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6 lg:pl-4">
          
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#1B2833] to-[#07090D] border-l-2 border-[#D4A24F] px-4 py-2 self-start rounded-r-md">
            <span className="w-2 h-2 rounded-full bg-[#D4A24F] animate-ping"></span>
            <span className="text-xs font-body tracking-wider uppercase text-[#F5F3EE]/95">
              {statusBadge}
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-[#D4A24F] font-body text-sm uppercase tracking-widest tracking-[0.25em]">
              {subheadline}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#F5F3EE] font-display leading-[1.1] tracking-tight">
              {headline}
            </h1>
          </div>

          <p className="text-[#F5F3EE]/70 font-body text-base leading-relaxed">
            {desc}
          </p>

          {/* Dynamic Auction Catalog Countdown Area */}
          <div className="bg-[#1B2833]/30 border border-[#D4A24F]/20 p-5 rounded z-10 relative">
            {/* Delicate timeline dot indicator */}
            <div className="absolute -left-[5px] top-1/2 -translate-y-1/2 w-[9px] h-[9px] rounded-full bg-[#D4A24F] border-2 border-[#07090D]"></div>

            <div className="flex items-center justify-between mb-3 border-b border-[#D4A24F]/10 pb-3">
              <span className="text-xs uppercase tracking-widest font-body text-[#D4A24F] flex items-center gap-1">
                <Clock size={13} className="text-[#D4A24F]" /> Catalog Bidding Closes
              </span>
              <span className="text-[11px] font-mono text-[#F5F3EE]/50">
                15-Min Overtime Rules Active
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <p className="text-2xl md:text-3xl font-display text-[#F5F3EE] tracking-tight">{timeLeft.days}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#F5F3EE]/50 font-body">Days</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-display text-[#F5F3EE] tracking-tight">{String(timeLeft.hours).padStart(2, '0')}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#F5F3EE]/50 font-body">Hours</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-display text-[#F5F3EE] tracking-tight">{String(timeLeft.minutes).padStart(2, '0')}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#F5F3EE]/50 font-body">Mins</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-display text-[#D4A24F] tracking-tight">{String(timeLeft.seconds).padStart(2, '0')}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#D4A24F]/70 font-body">Secs</p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a 
              href="#featured" 
              className="inline-flex items-center justify-center bg-[#D4A24F] hover:bg-transparent text-[#07090D] hover:text-[#D4A24F] border border-[#D4A24F] rounded-full px-6 py-3 font-body font-medium transition-all duration-300 text-sm tracking-wider uppercase group"
            >
              <span>{primaryCta}</span>
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#archive" 
              className="inline-flex items-center justify-center border border-[#F5F3EE]/20 hover:border-[#D4A24F] hover:bg-[#D4A24F]/10 text-[#F5F3EE] rounded-full px-6 py-3 font-body text-sm tracking-wider uppercase transition-all duration-300"
            >
              {secondaryCta}
            </a>
          </div>

          <div className="flex items-center space-x-2 pt-2 text-xs text-[#F5F3EE]/50">
            <ShieldCheck size={14} className="text-[#D4A24F]" />
            <span>Standard Buyer Premium Active • Certified Bank Letters Mandatory</span>
          </div>

        </div>

      </div>
    </section>
  );
}
