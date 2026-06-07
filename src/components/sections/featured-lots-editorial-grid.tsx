import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Flame, ShieldCheck, Heart, Sparkles, Filter } from 'lucide-react';

export default function FeaturedLotsEditorialGrid() {
  const [selectedSport, setSelectedSport] = useState('ALL');
  const [bidStatus, setBidStatus] = useState<Record<string, { count: number, currentBid: number }>>({
    "Lot 101": { count: 14, currentBid: 1850000 },
    "Lot 102": { count: 19, currentBid: 260000 },
    "Lot 103": { count: 8, currentBid: 420000 },
    "Lot 104": { count: 11, currentBid: 130000 },
    "Lot 105": { count: 6, currentBid: 90000 },
    "Lot 106": { count: 15, currentBid: 210000 }
  });

  const [activeModalLot, setActiveModalLot] = useState<any | null>(null);

  const title = siteContent.featuredLots?.title ?? "Signature Lots";
  const subtext = siteContent.featuredLots?.subcopy ?? "";
  const lots = siteContent.featuredLots?.lots ?? [];

  // Filter keys for museum style categorization
  const sportsCategories = ['ALL', 'BASEBALL', 'BASKETBALL', 'HOCKEY'];

  const filteredLots = lots.filter(lot => {
    if (selectedSport === 'ALL') return true;
    if (selectedSport === 'BASEBALL') return lot.set?.toLowerCase().includes('baseball') || lot.title?.toLowerCase().includes('mantle') || lot.title?.toLowerCase().includes('ruth') || lot.title?.toLowerCase().includes('reese');
    if (selectedSport === 'BASKETBALL') return lot.set?.toLowerCase().includes('basketball') || lot.title?.toLowerCase().includes('jordan') || lot.title?.toLowerCase().includes('chamberlain');
    if (selectedSport === 'HOCKEY') return lot.set?.toLowerCase().includes('hockey') || lot.title?.toLowerCase().includes('gretzky');
    return true;
  });

  const handlePlaceMockBid = (lotNumber: string) => {
    setBidStatus(prev => {
      const current = prev[lotNumber];
      if (!current) return prev;
      const numericEstimateStr = lots.find(l => l.lotNumber === lotNumber)?.estimateRange.replace(/[\$,]/g, '').split('–')[1] || "100000";
      const incrementValue = Math.round(Number(numericEstimateStr) * 0.05) || 5000;
      return {
        ...prev,
        [lotNumber]: {
          count: current.count + 1,
          currentBid: current.currentBid + incrementValue
        }
      };
    });
  };

  return (
    <section id="featured" className="relative bg-[#07090D] py-16 md:py-24 border-t border-[#1B2833]">
      
      {/* Decorative vertical timeline accent continuing down */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#D4A24F]/10 via-transparent to-transparent pointer-events-none hidden lg:block"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Block with Metadata Indicators */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4A24F] mb-2 font-mono flex items-center gap-1.5">
              <Sparkles size={12} className="text-[#D4A24F]" /> The Harrington Catalog Index
            </p>
            <h2 className="text-3xl md:text-5xl font-light text-[#F5F3EE] font-display">
              {title}
            </h2>
            <p className="text-[#F5F3EE]/70 font-body text-sm md:text-base mt-2">
              {subtext}
            </p>
          </div>

          {/* Luxury Filtering Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-[#1B2833]/30 border border-[#D4A24F]/15 p-1 rounded-sm">
            {sportsCategories.map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`px-3 py-1 text-xs uppercase tracking-wider font-body rounded-sm transition-all ${
                  selectedSport === sport
                    ? "bg-[#D4A24F] text-[#07090D] font-medium"
                    : "text-[#F5F3EE]/60 hover:text-[#F5F3EE] hover:bg-white/5"
                }`}
              >
                {sport}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLots.map((lot, idx) => {
            const hasLoverBids = (bidStatus[lot.lotNumber]?.count ?? 0) > 10;
            const currentPrice = bidStatus[lot.lotNumber]?.currentBid ?? 100000;
            
            return (
              <div 
                key={lot.lotNumber} 
                className="group bg-[#0C111A] border border-[#1B2833] hover:border-[#D4A24F]/40 hover:shadow-[0_4px_30px_rgba(212,162,79,0.06)] rounded-sm overflow-hidden flex flex-col transition-all duration-300"
              >
                {/* Visual Header of Card: High-contrast object photography */}
                <div className="relative aspect-[4/5] bg-black overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C111A] via-transparent to-transparent z-15"></div>
                  
                  <img 
                    src={lot.image} 
                    alt={lot.title} 
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-transform duration-700 ease-out" 
                  />

                  {/* Lot indicator tags */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className="bg-[#07090D] border border-[#D4A24F]/30 text-[#D4A24F] px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase rounded">
                      {lot.lotNumber}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 z-20">
                    <span className="bg-[#1B2833] text-[#F5F3EE] px-2 py-0.5 text-[10px] font-mono font-medium rounded">
                      {lot.grade}
                    </span>
                  </div>

                  {/* Hot Bid Spark Indicator */}
                  {hasLoverBids && (
                    <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1 bg-[#D4A24F]/95 text-black px-2 py-0.5 text-[10px] font-mono rounded">
                      <Flame size={10} className="fill-current animate-bounce" /> High Competition
                    </div>
                  )}

                  {/* Interactive Quick View Reveal Overlay */}
                  <div className="absolute inset-0 bg-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-30">
                    <div className="space-y-3">
                      <span className="bg-[#D4A24F]/25 text-[#D4A24F] border border-[#D4A24F]/30 px-2 py-0.5 text-[9px] font-mono rounded">
                        TECHNICAL DOSSIER
                      </span>
                      <p className="text-xs text-[#F5F3EE]/85 italic font-body leading-relaxed">
                        {lot.description}
                      </p>
                      <button 
                        onClick={() => setActiveModalLot(lot)}
                        className="w-full text-center bg-transparent hover:bg-[#D4A24F] text-[#D4A24F] hover:text-[#07090D] border border-[#D4A24F] rounded-full py-2 text-xs uppercase tracking-widest font-body font-medium transition-colors"
                      >
                        Inspect Ledger Details
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Contextual Text Metadata Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <p className="text-[10px] font-mono text-[#D4A24F] uppercase tracking-wider">
                        {lot.year} • {lot.set}
                      </p>
                      <p className="text-[10px] font-mono text-[#F5F3EE]/40">
                        Pop Limit: {lot.rarityNote?.split(',')[0] ?? "Scarce"}
                      </p>
                    </div>
                    <h3 className="font-display text-lg text-[#F5F3EE] group-hover:text-[#D4A24F] transition-colors leading-tight font-medium">
                      {lot.title}
                    </h3>
                  </div>

                  {/* Live Financial Matrix panel */}
                  <div className="bg-[#1B2833]/40 border border-[#D4A24F]/10 p-3 rounded-sm space-y-2">
                    <div className="flex justify-between text-[11px] font-mono text-[#F5F3EE]/60">
                      <span>Est: {lot.estimateRange}</span>
                      <span>{bidStatus[lot.lotNumber]?.count ?? 0} Bids Logged</span>
                    </div>

                    <div className="flex justify-between items-baseline pt-1">
                      <span className="text-[10px] uppercase font-body text-[#D4A24F] tracking-widest">
                        Current Hammer:
                      </span>
                      <span className="text-lg font-mono font-bold text-[#F5F3EE]">
                        ${currentPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Dynamic Bidding Trigger Action Button */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button 
                      onClick={() => handlePlaceMockBid(lot.lotNumber)}
                      className="bg-[#1B2833] hover:bg-[#D4A24F] text-[#F5F3EE] hover:text-[#07090D] font-mono text-[11px] uppercase tracking-wider py-2 text-center rounded-sm transition-colors border border-transparent hover:border-[#D4A24F]"
                    >
                      + Place Bid Step
                    </button>
                    <button 
                      onClick={() => setActiveModalLot(lot)}
                      className="bg-transparent hover:bg-white/5 text-[#F5F3EE]/70 hover:text-[#F5F3EE] font-body text-[11px] py-1 border border-white/10 rounded-sm text-center"
                    >
                      Provenance
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editorial Detailed Lot Examination Modal Window */}
      {activeModalLot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="relative max-w-2xl w-full bg-[#0C111A] border-2 border-[#D4A24F]/30 rounded p-6 md:p-8 overflow-y-auto max-h-[90vh]">
            <button 
              onClick={() => setActiveModalLot(null)} 
              className="absolute top-4 right-4 text-2xl font-mono text-[#F5F3EE]/50 hover:text-[#D4A24F]">&times;</button>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5">
                <img src={activeModalLot.image} alt={activeModalLot.title} className="w-full object-cover rounded border border-white/5" />
                <div className="mt-2 text-center">
                  <span className="bg-[#1B2833] px-3 py-1 font-mono text-xs text-[#D4A24F] rounded">
                    {activeModalLot.grade}
                  </span>
                </div>
              </div>
              
              <div className="md:col-span-7 space-y-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#D4A24F] font-mono">{activeModalLot.lotNumber}</span>
                  <h3 className="font-display text-2xl text-[#F5F3EE] font-semibold">{activeModalLot.title}</h3>
                  <p className="text-xs font-mono text-[#F5F3EE]/40 mt-1">{activeModalLot.year} {activeModalLot.set}</p>
                </div>

                <div className="bg-[#1B2833]/30 border border-[#D4A24F]/10 p-3 rounded">
                  <p className="text-[11px] uppercase tracking-wider text-[#D4A24F] font-mono">Cataloger Note:</p>
                  <p className="text-sm font-body text-[#F5F3EE]/80 mt-1 italic">
                    "{activeModalLot.description}"
                  </p>
                </div>

                <div className="text-xs space-y-1.5 font-body text-[#F5F3EE]/70">
                  <p><b className="text-[#D4A24F]">Population Details:</b> {activeModalLot.rarityNote}</p>
                  <p><b className="text-[#D4A24F]">Independent Appraisal Estimate:</b> {activeModalLot.estimateRange}</p>
                  <p><b className="text-[#D4A24F]">Consigned By:</b> Dr. Arthur Harrington estate (Private Collection ID #H-8409)</p>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <p className="text-[10px] text-[#F5F3EE]/40 uppercase font-mono">Guarantees & Compliance:</p>
                  <p className="text-[11px] text-[#F5F3EE]/60 font-body leading-relaxed mt-0.5">
                    This sport asset has been professionally secured in inert atmospheric slabs. Autographs and game-worn details guaranteed authentic by Pinnacle partner networks.
                  </p>
                </div>

                <button 
                  onClick={() => {
                    handlePlaceMockBid(activeModalLot.lotNumber);
                    setActiveModalLot(null);
                  }}
                  className="w-full bg-[#D4A24F] text-[#07090D] py-2 rounded-full font-body font-medium text-xs uppercase tracking-widest hover:bg-[#F5F3EE] transition-colors"
                >
                  Confirm Registration & Submit Bid Step
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
