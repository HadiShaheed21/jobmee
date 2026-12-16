"use client";

import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/lib/siteConfig";

export default function RegisterPage() {
  const { lang } = useLanguage();
  const ml = lang === "ml";
  const steps = ml
    ? ["നിങ്ങളുടെ വിവരങ്ങൾ നൽകൂ.", "ഞങ്ങളുടെ ടീം നിങ്ങളുടെ പ്രൊഫൈൽ പരിശോധിക്കും.", "അനുയോജ്യമായ അവസരങ്ങളെക്കുറിച്ചും തുടർന്നുള്ള നടപടികളെക്കുറിച്ചും ഞങ്ങൾ ബന്ധപ്പെടും."]
    : ["Submit your details.", "Our team reviews your profile.", "We contact you about suitable opportunities and next steps."];
  return <div className={ml ? "malayalam" : ""}>
    <section className="bg-[#F8F6F0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 py-12 md:py-20 grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-end">
        <div className="reveal"><span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-[#8A6B18]"><MapPin size={15}/> {ml ? "കേരളത്തിൽ നിങ്ങളുടെ അടുത്ത ചുവട്" : "YOUR NEXT STEP IN KERALA"}</span><h1 className="mt-6 text-[clamp(2.6rem,5.5vw,5.5rem)] leading-[1.08] tracking-[-.05em] font-extrabold text-brand-navy">{ml ? "നിങ്ങളുടെ പുതിയ തുടക്കം ഇവിടെ." : "Your Next Opportunity Starts Here."}</h1><p className="mt-5 text-lg leading-8 max-w-xl">{ml ? "നിങ്ങളുടെ വിവരങ്ങൾ നൽകൂ. അനുയോജ്യമായ ജോലി അവസരങ്ങൾ കണ്ടെത്താൻ ഞങ്ങൾ സഹായിക്കാം." : "Tell us a little about yourself. We’ll help you explore suitable job opportunities."}</p><a href="#registration-form" className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand-yellow px-6 py-4 text-sm font-extrabold text-brand-navy hover:-translate-y-0.5 transition">{ml ? "രജിസ്റ്റർ ചെയ്യാം" : "Start registration"}<ArrowRight size={17}/></a></div>
        <div className="border-t-2 border-brand-navy pt-6 lg:ml-10"><p className="text-xs font-extrabold tracking-[.16em] text-[#8A6B18]">{ml ? "എങ്ങനെ പ്രവർത്തിക്കുന്നു" : "HOW IT WORKS"}</p><ol className="mt-4">{steps.map((step, index) => <li key={step} className="flex gap-5 border-b border-brand-navy/15 py-5"><span className="text-sm font-bold text-[#A17B15]">0{index + 1}</span><span className="text-brand-navy font-bold leading-7">{step}</span></li>)}</ol></div>
      </div>
    </section>
    <section id="registration-form" className="max-w-7xl mx-auto px-5 py-14 md:py-20 scroll-mt-24"><div className="grid lg:grid-cols-[.65fr_1.35fr] gap-8 lg:gap-16"><div><p className="text-xs font-extrabold tracking-[.16em] text-[#8A6B18]">{ml ? "നമുക്ക് തുടങ്ങാം" : "LET’S GET STARTED"}</p><h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight text-brand-navy">{ml ? "നിങ്ങളെക്കുറിച്ച് പറയൂ." : "Tell us about you."}</h2><p className="mt-4 leading-7">{ml ? "താഴെയുള്ള സുരക്ഷിത ഫോമിൽ നിങ്ങളുടെ വിവരങ്ങൾ നൽകൂ. ഫോം തുറക്കുന്നില്ലെങ്കിൽ പുതിയ ടാബിൽ തുറക്കാം." : "Complete the existing registration form below. If it doesn’t load, open it in a new tab."}</p><a href={siteConfig.jobSeekerExternalFormUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline underline-offset-4">{ml ? "പുതിയ ടാബിൽ ഫോം തുറക്കൂ" : "Open form in a new tab"}<ExternalLink size={15}/></a></div><div className="min-w-0 rounded-[1.75rem] bg-[#F8F6F0] p-3 sm:p-6"><iframe title={ml ? "ജോലി അന്വേഷക രജിസ്ട്രേഷൻ ഫോം" : "Job seeker registration form"} src={siteConfig.jobSeekerExternalFormUrl} className="block w-full min-h-[1050px] rounded-xl bg-white border-0" loading="lazy"/><p className="px-2 pt-4 text-sm leading-6 text-brand-body">{ml ? "നിങ്ങളുടെ വിവരങ്ങൾ പരിശോധിച്ച ശേഷം തുടർന്നുള്ള നടപടികൾക്കായി ഞങ്ങളുടെ ടീം ബന്ധപ്പെടും." : "Our team will review your details and contact you regarding the next steps."}</p></div></div></section>
  </div>;
}
