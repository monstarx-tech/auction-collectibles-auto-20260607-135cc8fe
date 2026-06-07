import React from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { ShieldAlert, Award, Star, CheckSquare } from 'lucide-react';

export default function ExpertPanelAndLogos() {
  const title = siteContent.trustAndExpertise?.title ?? "Curated by Specialists";
  const experts = siteContent.trustAndExpertise?.experts ?? [];
  const slogan = siteContent.trustAndExpertise?.partnerLogoSlogan ?? "In Alignment with Leading Standards";
  const partners = siteContent.trustAndExpertise?.partners ?? [];

  return (
    <section id="experts" className="relative bg-[#07090D] border-t border-[#1B2833] py-16 md:py-24">
      
      {/* Background radial soft light gradient */}
      <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#16212F] rounded-full filter blur-3xl opacity-15 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Subsection Title */}
        <div className="max-w-3xl mb-16 text-center mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4A24F] font-mono mb-2">Institutional Authenticity</p>
          <h2 className="text-3xl md:text-5xl font-light text-[#F5F3EE] font-display">
            {title}
          </h2>
          <div className="w-12 h-[1px] bg-[#D4A24F] mx-auto mt-4"></div>
        </div>

        {/* Specialists Panel: 3 Columns of Expert Bios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {experts.map((expert, idx) => (
            <div 
              key={idx} 
              className="bg-[#0C111A] border border-[#1B2833] p-6 md:p-8 rounded-sm text-center space-y-6 hover:border-[#D4A24F]/35 transition-all group"
            >
              {/* Circular portrait frames with subtle gold outer ring */}
              <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border border-[#D4A24F]/40 p-0.5 group-hover:border-[#D4A24F] transition-colors">
                <img 
                  src={expert.image} 
                  alt={expert.name} 
                  className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500" 
                />
              </div>

              {/* Bio & Credentials metadata */}
              <div className="space-y-2">
                <p className="text-[10px] font-mono tracking-widest text-[#D4A24F] uppercase">
                  {expert.role}
                </p>
                <h3 className="font-display text-xl text-[#F5F3EE] font-medium leading-tight">
                  {expert.name}
                </h3>
                
                {/* Vintage stamp graphic emblem */}
                <span className="inline-block px-2.5 py-0.5 text-[9px] font-mono uppercase bg-[#1B2833] text-[#F5F3EE]/60 border border-[#D4A24F]/10 rounded">
                  ★ Certified Evaluator
                </span>
              </div>

              <p className="text-sm text-[#F5F3EE]/70 font-body leading-relaxed">
                {expert.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Partners grayscale strip of top luxury grading agencies */}
        <div className="border-t border-[#1B2833] pt-12 text-center space-y-6">
          <p className="text-xs font-mono uppercase tracking-widest text-[#F5F3EE]/50 max-w-xl mx-auto">
            {slogan}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 opacity-85">
            {partners.map((partner, idx) => (
              <div 
                key={idx} 
                className="bg-[#1C2631]/40 border border-[#D4A24F]/10 px-6 py-3 rounded-md text-center transform hover:scale-[1.02] transition-transform"
                title={`${partner.label} Authorized Standard`}
              >
                <p className="text-lg font-display text-[#F5F3EE] tracking-widest font-black uppercase">
                  {partner.name}
                </p>
                <p className="text-[9px] font-mono text-[#D4A24F] uppercase tracking-wider">
                  {partner.label}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-[#F5F3EE]/35 font-body">
            All registered trademark marks (PSA, SGC, Beckett BGS) are owned solely by respective third-party authentication organizations.
          </p>
        </div>

      </div>
    </section>
  );
}
