import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Mail, ShieldCheck, CreditCard, ChevronRight, Check } from 'lucide-react';

export default function ConsignCalloutPanel() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const title = siteContent.consignor?.title ?? "Considering Selling?";
  const description = siteContent.consignor?.description ?? "";
  const benefits = siteContent.consignor?.benefits ?? [];
  
  const formHeadline = siteContent.consignor?.formHeadline ?? "Request a Private Review";
  const formSub = siteContent.consignor?.formSubcopy ?? "";
  const selectSuccess = siteContent.consignor?.successMessage ?? "Dispatched safely.";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    
    // Simulate premium visual feedback
    setSubmitted(true);
    setTimeout(() => {
      // Direct redirect mailto backup support
      window.location.href = `mailto:${siteContent.contactEmail}?subject=Consignment%20Inquiry%20from%20${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.notes)}%0A%0APhone:%20${formData.phone}`;
    }, 1500);
  };

  return (
    <section id="consign" className="relative bg-[#0C111A] border-t border-[#1B2833] py-16 md:py-24">
      {/* Decorative vertical line reference to consistent provenance visual hook */}
      <div className="absolute left-1/3 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#D4A24F]/10 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Value Proposition Copy & Benefits list */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D4A24F]">
              Private Treaty & Consignments
            </p>
            <h2 className="text-3xl md:text-5xl font-light text-[#F5F3EE] font-display">
              {title}
            </h2>
            
            <p className="text-base text-[#F5F3EE]/85 font-body leading-relaxed max-w-xl">
              {description}
            </p>

            {/* List of bullet point benefits */}
            <div className="space-y-4 pt-4">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="mt-1 flex-shrink-0 bg-[#1B2833] border border-[#D4A24F]/30 rounded p-1">
                    <Check size={12} className="text-[#D4A24F]" />
                  </div>
                  <p className="text-sm text-[#F5F3EE]/80 font-body">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            {/* Micro assurance note */}
            <div className="pt-4 flex items-center space-x-3 text-xs text-[#F5F3EE]/55">
              <ShieldCheck size={16} className="text-[#D4A24F]" />
              <span>Direct personal attention from our Head of Auctions • Zero hidden appraisal fees</span>
            </div>
          </div>

          {/* Right Column: Intake Teaser/Real Action Form */}
          <div className="lg:col-span-5">
            <div className="bg-[#07090D] border-2 border-[#D4A24F]/20 p-6 md:p-8 rounded-sm shadow-2xl relative">
              
              {/* Corner accent decorations */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#D4A24F]/20"></div>

              <div className="mb-6">
                <h3 className="font-display text-xl text-[#F5F3EE] font-medium tracking-wide">
                  {formHeadline}
                </h3>
                <p className="text-xs text-[#F5F3EE]/50 font-body mt-1">
                  {formSub}
                </p>
              </div>

              {submitted ? (
                <div className="text-center py-8 space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#1B2833] border border-[#D4A24F]/50 flex items-center justify-center">
                    <Check size={24} className="text-[#D4A24F]" />
                  </div>
                  <p className="font-display text-lg text-[#F5F3EE] italic font-medium">
                    {selectSuccess}
                  </p>
                  <p className="text-xs text-[#F5F3EE]/50 font-body">
                    Establishing mail client bridge... Or email us directly at <br />
                    <span className="text-[#D4A24F] font-mono">{siteContent.contactEmail}</span>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#D4A24F] mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder={siteContent.consignor?.placeholderName ?? "Arthur Sterling"}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-[#0C111A] border border-[#1B2833] focus:border-[#D4A24F]/60 rounded px-4 py-2 text-sm text-[#F5F3EE] outline-none transition-all placeholder:text-[#F5F3EE]/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#D4A24F] mb-1">Email</label>
                      <input 
                        type="email" 
                        required
                        placeholder={siteContent.consignor?.placeholderEmail ?? "name@vault.com"}
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-[#0C111A] border border-[#1B2833] focus:border-[#D4A24F]/60 rounded px-4 py-2 text-sm text-[#F5F3EE] outline-none transition-all placeholder:text-[#F5F3EE]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#D4A24F] mb-1">Phone</label>
                      <input 
                        type="text"
                        placeholder={siteContent.consignor?.placeholderPhone ?? "+1 (555) 0122"}
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-[#0C111A] border border-[#1B2833] focus:border-[#D4A24F]/60 rounded px-4 py-2 text-sm text-[#F5F3EE] outline-none transition-all placeholder:text-[#F5F3EE]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#D4A24F] mb-1">Portfolio Summary & Grade Notes</label>
                    <textarea 
                      rows={3}
                      placeholder={siteContent.consignor?.placeholderNotes ?? "Specify cards, grades..."}
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      className="w-full bg-[#0C111A] border border-[#1B2833] focus:border-[#D4A24F]/60 rounded px-4 py-2 text-sm text-[#F5F3EE] outline-none transition-all placeholder:text-[#F5F3EE]/20 resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#D4A24F] hover:bg-[#F5F3EE] text-[#07090D] font-body font-medium uppercase tracking-widest text-xs py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <span>{siteContent.consignor?.submitText ?? "Submit Inquiry"}</span>
                    <ChevronRight size={14} />
                  </button>

                  <p className="text-[10px] text-center text-[#F5F3EE]/40">
                    We strictly sign NDA & privacy charters prior to every remote examination.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
