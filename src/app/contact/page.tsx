"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { Mail, Phone, MapPin, MessageSquare, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    // Client-side demonstration confirmation only (no backend submission, no localstorage persistence of personal data)
    setSubmitted(true);
  };

  const whatsappHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        `Hello HAVEN Curators, I would like to inquire about Sri Lankan villa curation.`
      )}`
    : null;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="border-b border-[#E8DECE] pb-8 space-y-3 max-w-2xl">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium block">
          Concierge & Inquiries
        </span>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-[#252923]">
          Curatorial Dialogue
        </h1>
        <p className="text-sm sm:text-base text-[#252923]/70 font-light leading-relaxed">
          Whether discussing architectural collaborations, custom travel itineraries, or exploring the project repository, we welcome your correspondence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Direct channels (Span 5) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-6">
            <h2 className="font-serif-display text-2xl text-[#252923]">
              Channels
            </h2>

            <div className="space-y-4 text-xs sm:text-sm font-light">
              {/* WhatsApp direct (if configured) */}
              {whatsappHref && (
                <div className="p-4 bg-[#E8DECE]/40 border border-[#E8DECE] flex items-start space-x-3">
                  <MessageSquare className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium text-[#252923] uppercase tracking-wider text-[10px]">
                      Instant WhatsApp Concierge
                    </strong>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-800 hover:text-emerald-950 underline underline-offset-4 mt-1 inline-block"
                    >
                      Open WhatsApp Conversation &rarr;
                    </a>
                  </div>
                </div>
              )}

              {/* Email (if configured) */}
              {siteConfig.email && (
                <div className="p-4 bg-[#F8F5EE] border border-[#E8DECE] flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-[#354237] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium text-[#252923] uppercase tracking-wider text-[10px]">
                      Written Correspondence
                    </strong>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-[#252923] hover:text-[#B9684C] underline underline-offset-4 mt-0.5 inline-block"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              )}

              {/* Phone (if configured) */}
              {siteConfig.phone && (
                <div className="p-4 bg-[#F8F5EE] border border-[#E8DECE] flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-[#354237] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium text-[#252923] uppercase tracking-wider text-[10px]">
                      Telephone
                    </strong>
                    <a
                      href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                      className="text-[#252923] hover:text-[#B9684C] mt-0.5 inline-block"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
              )}

              {/* Office Location */}
              {siteConfig.officeLocation && (
                <div className="p-4 bg-[#F8F5EE] border border-[#E8DECE] flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-[#354237] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium text-[#252923] uppercase tracking-wider text-[10px]">
                      Field Base
                    </strong>
                    <span className="text-[#6B7268] mt-0.5 block">
                      {siteConfig.officeLocation}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Socials & Repository links */}
          <div className="pt-6 border-t border-[#E8DECE] space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] font-sans-clean text-[#6B7268]">
              Open-Source & Project Links
            </h3>
            <div className="space-y-2 text-xs">
              {siteConfig.repositoryUrl && (
                <a
                  href={siteConfig.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center text-[#354237] hover:text-[#B9684C] transition-colors"
                >
                  GitHub Repository <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </a>
              )}
              {siteConfig.socials.instagram && (
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center text-[#354237] hover:text-[#B9684C] transition-colors"
                >
                  Instagram Moodboard <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Contact note form (Span 7) */}
        <div className="lg:col-span-7 bg-[#E8DECE]/30 border border-[#E8DECE] p-6 sm:p-10 space-y-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean block mb-1">
              Direct Note
            </span>
            <h3 className="font-serif-display text-2xl sm:text-3xl text-[#252923]">
              Send a Message
            </h3>
            <p className="text-xs text-[#6B7268] font-light mt-1">
              We respond to inquiries within 24 hours of island time.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. S. Senanayake"
                  className="w-full bg-[#F8F5EE] border border-[#E8DECE] px-3.5 py-2.5 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
                >
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-[#F8F5EE] border border-[#E8DECE] px-3.5 py-2.5 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
                >
                  Message or Inquiries *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your travel vision or feedback on the HAVEN curation..."
                  className="w-full bg-[#F8F5EE] border border-[#E8DECE] p-3 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#354237] hover:bg-[#252923] text-[#F8F5EE] px-8 py-3 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B9684C]"
                >
                  Dispatch Note
                </button>
              </div>

              <p className="text-[11px] text-[#6B7268] italic pt-2">
                *Personal data is neither stored in localStorage nor sent to third-party databases.
              </p>
            </form>
          ) : (
            <div className="bg-[#F8F5EE] p-8 border border-[#E8DECE] space-y-4 text-center">
              <CheckCircle2 className="w-8 h-8 text-[#354237] mx-auto stroke-[1.5]" />
              <h4 className="font-serif-display text-2xl text-[#252923]">
                Message Acknowledged
              </h4>
              <p className="text-xs text-[#6B7268] max-w-sm mx-auto font-light leading-relaxed">
                Thank you, {name}. In this open-source demonstration, messages are not transmitted to a live server. For immediate dialogue, please use the WhatsApp concierge link on the left.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
                className="text-xs uppercase tracking-widest text-[#B9684C] hover:text-[#354237] transition-colors"
              >
                Send another note
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
