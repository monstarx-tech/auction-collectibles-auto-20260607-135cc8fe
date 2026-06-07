import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { HelpCircle, ChevronDown, Check, ArrowDownCircle, ExternalLink } from 'lucide-react';

export default function BiddingMechanicsSteps() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const title = siteContent.mechanics?.title ?? "How the Auction Works";
  const subtitle = siteContent.mechanics?.subtitle ?? "";
  const steps = siteContent.mechanics?.steps ?? [];
  const faqs = siteContent.mechanics?.faqs ?? [];
  const termsText = siteContent.mechanics?.termsLinkText ?? "Download Auction Terms";

  return (
    <section id="mechanics" className="relative bg-[#07090D] border-t border-[#1B2833] py-16 md:py-24">
      
      {/* Decorative vertical line reference to consistent visual hook */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#D4A24F]/10 via-[#D4A24F]/5 to-transparent pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4A24F] font-mono mb-2">
            Compliance & Mechanism
          </p>
          <h2 className="text-3xl md:text-5xl font-light text-[#F5F3EE] font-display">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[#F5F3EE]/60 font-body text-sm md:text-base mt-2">
              {subtitle}
            </p>
          )}
        </div>

        {/* Steps Horizontal Row Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="relative bg-[#0C111A] border border-[#1B2833] hover:border-[#D4A24F]/20 p-6 rounded-sm transition-colors group"
            >
              {/* Stepper Index badge */}
              <div className="absolute top-4 right-4 text-3xl font-display font-light text-[#D4A24F]/20 group-hover:text-[#D4A24F]/40 transition-colors">
                {step.number}
              </div>

              <div className="space-y-4">
                <span className="inline-block bg-[#1B2833] text-[#D4A24F] rounded-full p-2 border border-[#D4A24F]/20">
                  <Check size={14} />
                </span>

                <div className="space-y-1">
                  <h3 className="font-display text-lg text-[#F5F3EE] font-medium tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#F5F3EE]/40 font-mono">
                    Step {idx + 1} of 4
                  </p>
                </div>

                <p className="text-xs md:text-sm text-[#F5F3EE]/70 font-body leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Area: FAQ accordions + legal document download links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-8 border-t border-[#1B2833]">
          
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-2xl text-[#F5F3EE] font-light">
              Compliance <br />& Regulatory Policies
            </h3>
            
            <p className="text-sm text-[#F5F3EE]/60 font-body leading-relaxed">
              We operate strictly within international guidelines governing sports memorabilia valuation, alternative asset brokerage, and high-value wire processing.
            </p>

            <div className="pt-2">
              <a 
                href={`mailto:${siteContent.contactEmail}?subject=Request%20Auction%20Terms%20PDF`}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase text-[#D4A24F] hover:text-[#F5F3EE] transition-colors"
              >
                <ArrowDownCircle size={14} />
                <span>{termsText}</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </div>

          {/* Accordion List */}
          <div className="lg:col-span-8 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-[#0C111A] border border-[#1B2833] rounded-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between font-display text-base md:text-lg text-[#F5F3EE] hover:text-[#D4A24F] transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle size={15} className="text-[#D4A24F]/75" />
                      {faq.question}
                    </span>
                    <ChevronDown 
                      size={16} 
                      className={`text-[#D4A24F]/60 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                    />
                  </button>

                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-52 border-t border-white/5' : 'max-h-0'
                    }`}
                  >
                    <div className="p-5 text-sm text-[#F5F3EE]/70 font-body leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
