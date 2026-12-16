"use client";
import { siteConfig } from "@/lib/siteConfig";
import { MessageCircle } from "lucide-react";
export default function WhatsAppFloat() {
  if (!siteConfig.whatsappCommunityUrl || siteConfig.whatsappCommunityUrl === "ADD_WHATSAPP_COMMUNITY_URL") return null;
  return (
    <a href={siteConfig.whatsappCommunityUrl} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center gap-2 fixed bottom-5 right-5 bg-[#168346] hover:bg-[#126b39] text-white px-4 py-3 rounded-full shadow-lg z-30 font-bold text-sm transition" aria-label="Join the JobMee WhatsApp community">
      <MessageCircle size={18} aria-hidden="true" /> Join community
    </a>
  );
}
