import React, { useState, useEffect } from 'react';
import { siteContent } from './lib/siteContent';
import { designSystem } from './lib/designSystem';
import { Menu, X, Landmark, Compass, Award, HelpCircle, Phone, ArrowUpRight } from 'lucide-react';

// Sections
import HeroAuctionMarquee from './components/sections/hero-auction-marquee';
import CollectionOriginTimeline from './components/sections/collection-origin-timeline';
import FeaturedLotsEditorialGrid from './components/sections/featured-lots-editorial-grid';
import ConditionReportSlabFocus from './components/sections/condition-report-slab-focus';
import BiddingMechanicsSteps from './components/sections/bidding-mechanics-steps';
import ArchiveGalleryFilmstrip from './components/sections/archive-gallery-filmstrip';
import ExpertPanelAndLogos from './components/sections/expert-panel-and-logos';
import ConsignCalloutPanel from './components/sections/consign-callout-panel';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F5F3EE] selection:bg-[#D4A24F] selection:text-[#07090D] font-body">
      
      {/* Editorial Navigation Header */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#07090D]/90 backdrop-blur-md border-b border-[#D4A24F]/10 py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          <a href="#" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-full bg-[#1B2833] border border-[#D4A24F] flex items-center justify-center">
              <span className="text-[#D4A24F] font-serif font-bold text-sm">P</span>
            </div>
            <div>
              <span className="font-display text-lg md:text-xl font-bold tracking-wider text-[#F5F3EE] group-hover:text-[#D4A24F] transition-colors block">
                {siteContent.brandName}
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#D4A24F] block -mt-1 font-mono">
                {siteContent.location} • Auction Catalog
              </span>
            </div>
          </a>

          {/* Large Screen Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#origin-story" className="text-xs uppercase tracking-widest text-[#F5F3EE]/75 hover:text-[#D4A24F] transition-colors">
              The Vault Story
            </a>
            <a href="#featured" className="text-xs uppercase tracking-widest text-[#F5F3EE]/75 hover:text-[#D4A24F] transition-colors">
              Featured Lots
            </a>
            <a href="#condition" className="text-xs uppercase tracking-widest text-[#F5F3EE]/75 hover:text-[#D4A24F] transition-colors">
              Grading Rigor
            </a>
            <a href="#mechanics" className="text-xs uppercase tracking-widest text-[#F5F3EE]/75 hover:text-[#D4A24F] transition-colors">
              Bidding System
            </a>
            <a href="#archive" className="text-xs uppercase tracking-widest text-[#F5F3EE]/75 hover:text-[#D4A24F] transition-colors">
              Archival Film
            </a>
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Inline dynamic auction closing countdown banner badge */}
            <span className="bg-[#1B2833] text-[10px] font-mono tracking-wider text-[#D4A24F] border border-[#D4A24F]/20 px-3 py-1.5 rounded-full">
              ⚡ LIVE CLOSING SOON
            </span>

            <a 
              href="#consign" 
              className="bg-[#D4A24F] hover:bg-transparent text-[#07090D] hover:text-[#D4A24F] border border-[#D4A24F] px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest transition-colors"
            >
              Consign Asset
            </a>
          </div>

          {/* Mobile responsive toggle button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-[#F5F3EE] p-2 hover:text-[#D4A24F] transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/95 z-40 lg:hidden flex flex-col justify-center px-6 space-y-8">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 text-3xl font-mono text-[#F5F3EE]/80"
          >
            &times;
          </button>
          
          <div className="flex flex-col space-y-6 text-center">
            <a 
              href="#origin-story" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-2xl text-[#F5F3EE] hover:text-[#D4A24F] transition-colors"
            >
              The Vault Story
            </a>
            <a 
              href="#featured" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-2xl text-[#F5F3EE] hover:text-[#D4A24F] transition-colors"
            >
              Featured Lots
            </a>
            <a 
              href="#condition" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-2xl text-[#F5F3EE] hover:text-[#D4A24F] transition-colors"
            >
              Grading Rigor
            </a>
            <a 
              href="#mechanics" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-2xl text-[#F5F3EE] hover:text-[#D4A24F] transition-colors"
            >
              Bidding System
            </a>
            <a 
              href="#archive" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-2xl text-[#F5F3EE] hover:text-[#D4A24F] transition-colors"
            >
              Archival Film
            </a>
          </div>

          <div className="border-t border-[#D4A24F]/10 pt-6 text-center space-y-4">
            <span className="block text-[11px] font-mono tracking-widest text-[#D4A24F]">
              ★ PRE-AUCTION VIEWING IN NEW YORK
            </span>
            <a 
              href="#consign" 
              onClick={() => setMobileMenuOpen(false)}
              className="inline-block bg-[#D4A24F] text-[#07090D] font-mono text-xs px-6 py-2 rounded-full uppercase tracking-wider"
            >
              Request Appraisal Brokerage
            </a>
          </div>
        </div>
      )}

      {/* Main Composition in Exactly the Section Plan order */}
      <main className="pt-6">
        
        {/* SECTION 1: MARQUEE HERO & COUNTDOWN */}
        <HeroAuctionMarquee />

        {/* SECTION 2: STORY & PROVENANCE TIMELINE */}
        <CollectionOriginTimeline />

        {/* SECTION 3: FEATURED LOTS EDITORIAL GRID */}
        <FeaturedLotsEditorialGrid />

        {/* SECTION 4: CONDITION AND SLAB SECURE */}
        <ConditionReportSlabFocus />

        {/* SECTION 5: AUCTION BIDDING MECHANICS */}
        <BiddingMechanicsSteps />

        {/* SECTION 6: FROM THE PRIVATE VAULT ARCHIVE GALLERY */}
        <ArchiveGalleryFilmstrip />

        {/* SECTION 7: TRUST PANEL & GRADING PARTNER LOGOS */}
        <ExpertPanelAndLogos />

        {/* SECTION 8: CONSIGNOR CALLOUT PANEL */}
        <ConsignCalloutPanel />

      </main>

      {/* Editorial Catalog Footer Panel */}
      <footer className="bg-[#07090D] border-t border-[#1B2833] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-[#1B2833] border border-[#D4A24F] flex items-center justify-center">
                <span className="text-[#D4A24F] font-serif text-xs font-bold">P</span>
              </div>
              <span className="font-display text-lg tracking-wider text-[#F5F3EE]">
                {siteContent.brandName}
              </span>
            </div>
            
            <p className="text-xs text-[#F5F3EE]/50 font-body leading-relaxed">
              Serving as custodians of history. Pinnacle Provenance is a private platform specializing in high-grade post-war baseball, basketball, and vintage asset portfolios.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-[#F5F3EE] uppercase tracking-[0.2em] text-xs font-bold">
              Secure Custody Locations
            </h4>
            <p className="text-xs text-[#F5F3EE]/60 font-body leading-relaxed">
              {siteContent.location} Secure Vault B<br />
              Manhattan Depository Branch Complex<br />
              International Client Custodial Liaison
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-[#F5F3EE] uppercase tracking-[0.2em] text-xs font-bold">
              Direct Curator Connection
            </h4>
            <p className="text-xs text-[#F5F3EE]/60 font-body">
              For collection appraisal, private acquisitions, and consignor catalogs:
            </p>
            <div className="pt-1">
              <a 
                href={`mailto:${siteContent.contactEmail}`}
                className="text-xs font-mono text-[#D4A24F] hover:underline block"
              >
                {siteContent.contactEmail}
              </a>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 mt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-mono text-[#F5F3EE]/40">
            © {new Date().getFullYear()} {siteContent.brandName}. All Rights Secured. Prepared by luxury sports catalogers.
          </p>
          <div className="flex space-x-4 text-[10px] font-mono text-[#F5F3EE]/40">
            <a href="#mechanics" className="hover:text-[#D4A24F]">Terms & Premiums</a>
            <span>•</span>
            <a href="#condition" className="hover:text-[#D4A24F]">Privacy Charter</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
