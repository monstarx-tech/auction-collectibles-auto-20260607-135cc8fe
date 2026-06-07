import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Archive, ArrowRight, Layers, FileText } from 'lucide-react';

export default function CollectionOriginTimeline() {
  const [activeImage, setActiveImage] = useState(0);

  const title = siteContent.story?.title ?? "Inside the Harrington Vault";
  const subtitle = siteContent.story?.subtitle ?? "A Lifetime of Disciplined Collecting";
  const paragraphs = siteContent.story?.paragraphs ?? [];
  const milestones = siteContent.story?.timelineMilestones ?? [];
  const miniGallery = siteContent.story?.miniGallery ?? [];

  return (
    <section id="origin-story" className="relative bg-[#07090D] border-t border-[#1B2833] py-16 md:py-24 overflow-hidden">
      
      {/* Background Subtle Elements */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[#16212F] rounded-full filter blur-3xl opacity-20 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <p className="text-xs font-body tracking-[0.25em] uppercase text-[#D4A24F] mb-2">
            Provenance Record
          </p>
          <h2 className="text-3xl md:text-5xl font-light text-[#F5F3EE] font-display">
            {title}
          </h2>
          <div className="w-16 h-[1px] bg-[#D4A24F] mt-4"></div>
        </div>

        {/* Desktop Layout: Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Visual Vertical Timeline (The Crucial Visual Hook) */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display text-2xl text-[#F5F3EE] mb-8 font-light italic">
              {subtitle}
            </h3>

            {/* Vertical timeline line container */}
            <div className="relative pl-8 md:pl-12 border-l border-gradient-y border-[#D4A24F]/25 space-y-8 py-3">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline node dot */}
                  <div className="absolute -left-[37px] md:-left-[53px] top-1.5 w-[11px] h-[11px] rounded-full bg-[#07090D] border-2 border-[#D4A24F] group-hover:bg-[#D4A24F] transition-all duration-300"></div>
                  
                  {/* Subtle date flag */}
                  <div className="inline-block bg-[#1B2833]/75 border border-[#D4A24F]/10 px-2 py-0.5 rounded text-xs font-mono text-[#D4A24F] mb-1">
                    {milestone.year}
                  </div>

                  <h4 className="text-lg font-display text-[#F5F3EE] font-medium tracking-wide">
                    {milestone.title}
                  </h4>
                  
                  <p className="text-sm text-[#F5F3EE]/70 font-body leading-relaxed mt-1 max-w-lg">
                    {milestone.description}
                  </p>
                </div>
              ))}
            </div>
            
            {/* Download Link for Complete Legal Provenance overview */}
            <div className="pt-4">
              <a 
                href="#condition" 
                className="inline-flex items-center text-xs font-body uppercase text-[#D4A24F] tracking-widest hover:text-[#F5F3EE] transition-colors gap-2"
              >
                <FileText size={14} />
                <span>Request Certified Chain of Ownership Log</span>
                <ArrowRight size={12} />
              </a>
            </div>
          </div>

          {/* Right Column: Literary Copy Block & Contextual Carousel */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Paragraph blocks */}
            <div className="space-y-6 text-[#F5F3EE]/80 font-body text-base leading-relaxed md:text-lg">
              {paragraphs.map((p, idx) => (
                <p key={idx} className={idx === 0 ? "first-letter:text-5xl first-letter:float-left first-letter:text-[#D4A24F] first-letter:font-display first-letter:mr-3 first-letter:font-light" : ""}>
                  {p}
                </p>
              ))}
            </div>

            {/* Rotating Mini Gallery of Vintage Artifacts */}
            <div className="border border-[#1B2833] bg-[#0C111A] p-4 rounded-sm">
              <p className="text-xs uppercase tracking-widest text-[#D4A24F]/75 mb-3 font-mono font-medium flex items-center gap-1.5">
                <Archive size={12} /> Archival Proof Highlights
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Main mini-gallery state frame */}
                <div className="md:col-span-8 aspect-[4/3] rounded-sm overflow-hidden bg-[#07090D] border border-white/5 relative">
                  <img 
                    src={miniGallery[activeImage]?.url} 
                    alt={miniGallery[activeImage]?.caption}
                    className="w-full h-full object-cover grayscale brightness-90 animate-fadeIn" 
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/80 px-3 py-1.5 text-[11px] font-body text-[#F5F3EE]/90 border-t border-[#D4A24F]/10">
                    {miniGallery[activeImage]?.caption}
                  </div>
                </div>

                {/* Vertical interactive thumbs control */}
                <div className="md:col-span-4 flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible">
                  {miniGallery.map((imgObj, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`flex-shrink-0 md:flex-shrink w-14 md:w-full aspect-[4/3] relative rounded-sm overflow-hidden border transition-all ${
                        activeImage === idx 
                          ? 'border-[#D4A24F] opacity-100 ring-1 ring-[#D4A24F]/40' 
                          : 'border-[#1B2833] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={imgObj.url} alt="thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Editorial quote */}
            <blockquote className="border-l border-[#D4A24F] pl-4 italic text-sm text-[#F5F3EE]/60 font-body">
              "We preserve the athletic relic not representing mere currency, but as an absolute chronicle of cultural excellence."
              <cite className="block text-[11px] not-italic text-[#D4A24F] uppercase tracking-wider font-mono mt-1">— Dr. Arthur Harrington</cite>
            </blockquote>

          </div>

        </div>

      </div>
    </section>
  );
}
