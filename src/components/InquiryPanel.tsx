"use client";

import React, { useState } from "react";
import { Copy, Check, MessageSquare } from "lucide-react";
import { Villa } from "@/types/villa";
import { siteConfig } from "@/config/site";

interface InquiryPanelProps {
  villa: Villa;
}

export function InquiryPanel({ villa }: InquiryPanelProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [name, setName] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  // Validate form inputs
  const validateForm = () => {
    if (!name.trim()) {
      setValidationError("Please enter your name.");
      return false;
    }
    if (!checkIn || !checkOut) {
      setValidationError("Please indicate your preferred check-in and check-out dates.");
      return false;
    }
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      setValidationError("Please enter valid dates.");
      return false;
    }
    if (checkOutDate <= checkInDate) {
      setValidationError("Check-out date must follow your check-in date.");
      return false;
    }
    const parsedGuests = parseInt(guestCount, 10);
    if (isNaN(parsedGuests) || parsedGuests <= 0) {
      setValidationError("Guest count must be at least 1.");
      return false;
    }
    if (parsedGuests > villa.guestCapacity) {
      setValidationError(
        `This sanctuary comfortably accommodates up to ${villa.guestCapacity} guests.`
      );
      return false;
    }

    setValidationError(null);
    return true;
  };

  const generateInquiryText = () => {
    return [
      `HAVEN Villa Inquiry — ${villa.name}`,
      `Sanctuary: ${villa.name} (${villa.locationLabel})`,
      `Guest Name: ${name}`,
      `Party Size: ${guestCount} guests (Capacity: ${villa.guestCapacity})`,
      `Preferred Dates: ${checkIn} to ${checkOut}`,
      specialRequests.trim() ? `Special Notes: ${specialRequests.trim()}` : "",
      "",
      "Note: Dates are inquiry preferences. Availability has not been confirmed.",
      `Source: ${siteConfig.productionSiteUrl || "HAVEN Discovery"}/stays/${villa.slug}/`
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setShowSummary(true);
    }
  };

  const handleCopy = async () => {
    const text = generateInquiryText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
    }
  };

  const getWhatsAppUrl = () => {
    if (!siteConfig.whatsappNumber) return null;
    const text = encodeURIComponent(generateInquiryText());
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
  };

  const whatsappLink = getWhatsAppUrl();

  return (
    <div className="bg-[#F8F5EE] border border-[#E8DECE] p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="border-b border-[#E8DECE] pb-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean block mb-1">
          Inquire Directly
        </span>
        <h3 className="font-serif-display text-2xl text-[#252923]">
          Curate Your Stay
        </h3>
        <p className="text-xs text-[#6B7268] font-light mt-1">
          Plan an unhurried visit to {villa.name}.
        </p>
      </div>

      {/* Pricing guide */}
      <div className="bg-[#E8DECE]/40 p-4 rounded-xs text-xs space-y-1">
        <div className="flex items-baseline justify-between">
          <span className="text-[#6B7268] uppercase tracking-wider text-[10px]">
            Sample rate
          </span>
          {villa.sampleNightlyRate ? (
            <span className="font-serif-display text-lg text-[#252923]">
              ${villa.sampleNightlyRate}
              <span className="text-xs font-sans text-[#6B7268] font-light"> / night</span>
            </span>
          ) : (
            <span className="text-[#B9684C] font-medium">Request custom pricing</span>
          )}
        </div>
        <p className="text-[11px] text-[#6B7268] italic">
          *Illustrative rate for demo planning. Final quotes depend on season and duration.
        </p>
      </div>

      {/* Form or Summary */}
      {!showSummary ? (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {validationError && (
            <div
              role="alert"
              className="p-3 bg-[#B9684C]/10 border border-[#B9684C]/40 text-[#B9684C] text-xs"
            >
              {validationError}
            </div>
          )}

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="inquiry-checkin"
                className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
              >
                Preferred Arrival *
              </label>
              <input
                id="inquiry-checkin"
                type="date"
                required
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-[#F8F5EE] border border-[#E8DECE] px-3 py-2 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
              />
            </div>
            <div>
              <label
                htmlFor="inquiry-checkout"
                className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
              >
                Preferred Departure *
              </label>
              <input
                id="inquiry-checkout"
                type="date"
                required
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-[#F8F5EE] border border-[#E8DECE] px-3 py-2 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
              />
            </div>
          </div>

          {/* Guests and Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="inquiry-guests"
                className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
              >
                Guests (Max {villa.guestCapacity}) *
              </label>
              <input
                id="inquiry-guests"
                type="number"
                min="1"
                max={villa.guestCapacity}
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full bg-[#F8F5EE] border border-[#E8DECE] px-3 py-2 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
              />
            </div>
            <div>
              <label
                htmlFor="inquiry-name"
                className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
              >
                Your Name *
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                placeholder="e.g. S. de Silva"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#F8F5EE] border border-[#E8DECE] px-3 py-2 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden placeholder:text-[#6B7268]/50"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="inquiry-notes"
              className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
            >
              Preferences & Inquiries (Optional)
            </label>
            <textarea
              id="inquiry-notes"
              rows={3}
              placeholder="e.g. Dietary preferences, private transport from Colombo, yoga schedule..."
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              className="w-full bg-[#F8F5EE] border border-[#E8DECE] p-3 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden placeholder:text-[#6B7268]/50"
            />
          </div>

          {/* Explicit disclaimer statement required by instructions */}
          <p className="text-[11px] text-[#6B7268] italic border-t border-[#E8DECE]/60 pt-3">
            “Dates are inquiry preferences. Availability has not been checked.”
          </p>

          <button
            type="submit"
            className="w-full bg-[#354237] hover:bg-[#252923] text-[#F8F5EE] py-3 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B9684C]"
          >
            Review Inquiry Draft
          </button>
        </form>
      ) : (
        <div className="space-y-5 animate-in fade-in duration-300">
          <div className="bg-[#E8DECE]/40 p-4 border border-[#E8DECE] space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-[#6B7268] block">
              Inquiry Draft Summary
            </span>
            <div className="text-xs space-y-1 font-light text-[#252923]">
              <p>
                <strong className="font-medium">Sanctuary:</strong> {villa.name}
              </p>
              <p>
                <strong className="font-medium">Guest:</strong> {name}
              </p>
              <p>
                <strong className="font-medium">Party:</strong> {guestCount} guests
              </p>
              <p>
                <strong className="font-medium">Window:</strong> {checkIn} &rarr; {checkOut}
              </p>
              {specialRequests.trim() && (
                <p>
                  <strong className="font-medium">Notes:</strong> {specialRequests}
                </p>
              )}
            </div>
          </div>

          <p className="text-[11px] text-[#6B7268] italic">
            No payment details are ever requested. Select your preferred channel below:
          </p>

          <div className="space-y-2">
            {whatsappLink ? (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center bg-[#25D366] hover:bg-[#20ba59] text-white py-3 text-xs uppercase tracking-[0.18em] font-sans-clean font-medium transition-colors"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Continue on WhatsApp
              </a>
            ) : null}

            <button
              type="button"
              onClick={handleCopy}
              className="w-full flex items-center justify-center border border-[#354237] text-[#354237] hover:bg-[#354237] hover:text-[#F8F5EE] py-3 text-xs uppercase tracking-[0.18em] font-sans-clean transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-green-700" />
                  Inquiry Copied to Clipboard
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Inquiry Details
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowSummary(false)}
              className="w-full text-center text-xs text-[#6B7268] hover:text-[#252923] py-1 transition-colors"
            >
              Edit parameters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
