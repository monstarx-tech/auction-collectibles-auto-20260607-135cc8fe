import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Camera, FolderOpen, ArrowRight, BookOpen } from 'lucide-react';

export default function ArchiveGalleryFilmstrip() {
  const [activeIndex, setActiveIndex] = useState(0);

  const title = siteContent.archive?.title ?? "From the Private Vault";
  const subtitle = siteContent.archive?.subtitle ?? "";
  const description = siteContent.archive?.description ?? "";
  const items = siteContent.archive?.items ?? [];
  const viewAllText = siteContent.archive?.viewAllCta ?? "View All Lots";

  // Safeguard array length
  const activeItem = items[activeIndex] || null;

  return (
    <section id="archive" className="relative bg-[#07090D] border-t border-[#1B2833] py-16 md:py-24">
      {/* Continuing the precise vertical provenance visual hook */}
      <div className="absolute right-[12%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#D4A24F]/10 to-transparent pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Introduction block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4A24F] font-mono mb-2">
              Deep Archival Assets
            </p>
            <h2 className="text-3xl md:text-5xl font-light text-[#F5F3EE] font-display">
              {title}
            </h2>
            <p className="text-sm uppercase tracking-widest text-[#D4A24F]/70 font-mono mt-2">
              {subtitle}
            </p>
          </div>
          
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[#F5F3EE]/75 font-body text-base md:text-lg leading-relaxed">
              {description}
            </p>
            <div className="flex items-center space-x-3">
              <span className="h-[1px] w-12 bg-[#D4A24F]"></span>
              <span className="text-xs font-mono text-[#D4A24F]/85 italic">
                Interactive Preservation Record Viewer
              </span>
            </div>
          </div>
        </div>

        {/* Large Stage Frame for Active Display Piece */}
        {activeItem && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0C111A] border border-[#1B2833] p-4 md:p-8 rounded-sm mb-8 shadow-2xl">
            
            {/* Left Portion of Stage: Large interactive micro-detailed imagery */}
            <div className="lg:col-span-7 relative aspect-[16/10] bg-[#07090D] rounded-sm overflow-hidden border border-white/5">
              
              {/* Vertical line watermark overlay */}
              <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-[#D4A24F]/20"></div>

              <img 
                src={activeItem.url} 
                alt={activeItem.title} 
                className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
              />

              <div className="absolute top-4 left-4">
                <span className="bg-[#07090D]/95 border border-[#D4A24F]/30 text-[#D4A24F] text-[10px] font-mono px-3 py-1 uppercase rounded-sm tracking-widest">
                  {activeItem.category}
                </span>
              </div>

              <div className="absolute bottom-4 right-4 bg-black/80 px-2 py-1 rounded text-[10px] font-mono text-[#F5F3EE]/50">
                Studio Ledger Plate #{activeIndex + 101}
              </div>
            </div>

            {/* Right Portion of Stage: Story narrative details */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-6">
              
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs text-[#D4A24F] font-mono tracking-widest uppercase">
                    Catalog Classification: {activeItem.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display text-[#F5F3EE] font-light italic">
                    {activeItem.title}
                  </h3>
                </div>

                <p className="text-sm md:text-base text-[#F5F3EE]/75 font-body leading-relaxed border-l-2 border-[#D4A24F]/40 pl-4">
                  {activeItem.description}
                </p>

                <div className="bg-[#1B2833]/30 p-4 border border-[#D4A24F]/10 rounded text-xs space-y-1.5 font-mono text-[#F5F3EE]/60">
                  <p>🔍 Forensically cataloged with 400nm ultraviolet spectroscopy.</p>
                  <p>📦 Protected under climate-sensitive static-free shields.</p>
                  <p>🏛 Current Location: Manhattan Secure Depository Vault B.</p>
                </div>
              </div>

              {/* Interaction bidding redirect CTA */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <a 
                  href="#featured" 
                  className="inline-flex items-center gap-2 bg-[#D4A24F] hover:bg-transparent text-[#07090D] hover:text-[#D4A24F] border border-[#D4A24F] px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-widest transition-colors duration-300"
                >
                  <span>Query Lot Status</span>
                  <ArrowRight size={12} />
                </a>

                <a 
                  href="#origin-story" 
                  className="text-xs font-body text-[#F5F3EE]/50 hover:text-white transition-colors"
                >
                  Read Vault Bio
                </a>
              </div>

            </div>

          </div>
        )}

        {/* Filmstrip Thumbnails Row Selector */}
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#D4A24F] font-mono font-medium flex items-center gap-1.5">
            <Camera size={12} /> Select Archivist Plate Film:
          </p>

          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin">
            {items.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex-shrink-0 w-28 md:w-36 text-left space-y-2 focus:outline-none group`}
                >
                  <div className={`aspect-[4/3] rounded-sm overflow-hidden border bg-[#0C111A] transition-all relative ${
                    isActive 
                      ? 'border-[#D4A24F] ring-1 ring-[#D4A24F] scale-[0.98]' 
                      : 'border-[#1B2833] opacity-60 hover:opacity-100'
                  }`}>
                    <img src={item.url} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0" />
                    
                    {/* Tiny micro tag selection indicator */}
                    {isActive && (
                      <div className="absolute inset-0 bg-[#D4A24F]/10 flex items-center justify-center">
                        <span className="bg-black/90 text-[#D4A24F] text-[9px] font-mono px-1 rounded">
                          ACTIVE
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="px-1">
                    <p className="text-[10px] font-mono text-[#D4A24F] uppercase tracking-wide truncate">
                      {item.category}
                    </p>
                    <p className="text-[11px] font-body text-[#F5F3EE]/70 truncate group-hover:text-white transition-colors">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* View All catalog banner */}
        <div className="mt-8 text-center">
          <a 
            href="#featured" 
            className="inline-flex items-center gap-2 border-b border-[#D4A24F]/40 pb-1 text-xs font-mono uppercase tracking-widest text-[#D4A24F] hover:text-[#F5F3EE] hover:border-white transition-all"
          >
            <span>{viewAllText}</span>
            <ArrowRight size={13} />
          </a>
        </div>

      </div>
    </section>
  );
}
