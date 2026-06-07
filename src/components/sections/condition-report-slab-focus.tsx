import React from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { ShieldAlert, Award, FileText, CheckCircle } from 'lucide-react';

export default function ConditionReportSlabFocus() {
  const title = siteContent.conditionReport?.title ?? "Condition, Grading & Provenance";
  const subtitle = siteContent.conditionReport?.description ?? "";
  const heroImage = siteContent.conditionReport?.heroImage ?? "";
  const columns = siteContent.conditionReport?.columns ?? [];
  const actionText = siteContent.conditionReport?.sampleReportLinkText ?? "View Sample File";
  const acceptedNote = siteContent.conditionReport?.acceptedGradersNote ?? "";

  return (
    <section id="condition" className="relative bg-[#07090D] border-t border-[#1B2833] py-16 md:py-24 overflow-hidden">
      
      {/* Editorial aesthetic container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Masthead with split text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4A24F] font-mono mb-2">Technical Standards & Rigor</p>
            <h2 className="text-3xl md:text-5xl font-light text-[#F5F3EE] font-display">
              {title}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[#F5F3EE]/70 font-body text-base md:text-lg leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Cinematic crop image - Close-up representation of graded slab */}
        <div className="relative h-[250px] md:h-[400px] rounded-sm overflow-hidden border border-[#D4A24F]/20 mb-12 shadow-2xl">
          {/* Glowing vertical lines intersecting the slab */}
          <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#D4A24F] to-transparent z-20"></div>
          <div className="absolute right-1/3 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#D4A24F] to-transparent z-20"></div>

          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80 z-10"></div>
          <img 
            src={heroImage} 
            alt="Macro photography of standard high grade sports card slab label" 
            className="w-full h-full object-cover grayscale opacity-45 brightness-90 animate-pulseGlow" 
          />
          
          <div className="absolute bottom-6 right-6 z-20 bg-[#07090D]/90 border border-[#D4A24F]/20 p-4 max-w-sm rounded">
            <p className="text-xs font-mono text-[#D4A24F] uppercase tracking-wider mb-1">✓ Verified Inert Slabs</p>
            <p className="text-[11px] font-body text-[#F5F3EE]/65">
              Preserving original paper integrity from atmospheric fluctuation, moisture degradation, and ultraviolet exposure.
            </p>
          </div>
        </div>

        {/* Three Columns explaining the process details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {columns.map((col, idx) => {
            const icons = [
              <Award className="text-[#D4A24F]" size={24} />,
              <ShieldAlert className="text-[#D4A24F]" size={24} />,
              <FileText className="text-[#D4A24F]" size={24} />
            ];

            return (
              <div key={idx} className="bg-[#0C111A] border border-[#1B2833] p-6 rounded-sm space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-[#1B2833]/80 rounded-sm border border-[#D4A24F]/10">
                    {icons[idx] || <CheckCircle className="text-[#D4A24F]" size={24} />}
                  </div>
                  <h3 className="font-display text-lg text-[#F5F3EE] font-medium tracking-wide">
                    {col.title}
                  </h3>
                </div>

                <p className="text-sm text-[#F5F3EE]/70 font-body leading-relaxed">
                  {col.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer info/callout links */}
        <div className="mt-12 pt-8 border-t border-[#1B2833] flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-[#F5F3EE]/50 font-body">
            💡 {acceptedNote}
          </p>

          <a 
            href={`mailto:${siteContent.contactEmail}?subject=Detailed%20Condition%20Report%20Request`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent hover:bg-[#D4A24F] text-[#D4A24F] hover:text-[#07090D] border border-[#D4A24F]/60 rounded-full text-xs uppercase tracking-widest font-mono font-medium transition-all"
          >
            <FileText size={14} />
            <span>{actionText}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
