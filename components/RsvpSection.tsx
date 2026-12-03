"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { VenueCornerFlourish } from "./botanical/BotanicalAssets";

type AttendingOption = "Yes, joyfully accepting" | "Regretfully declining";

export function RsvpSection() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<AttendingOption>(
    "Yes, joyfully accepting"
  );
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    attending: AttendingOption;
    guests: number;
  } | null>(null);

  const isDeclining = attending === "Regretfully declining";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg("Please enter your name to RSVP.");
      return;
    }

    setIsSubmitting(true);
    try {
      const numericGuests = isDeclining ? 0 : Math.max(1, Number(guests) || 1);
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          attending,
          guests: numericGuests,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to submit RSVP. Please try again.");
        return;
      }

      setSubmittedRecord({
        name: trimmedName,
        attending,
        guests: numericGuests,
      });
    } catch {
      setErrorMsg("Network error while submitting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName("");
    setAttending("Yes, joyfully accepting");
    setGuests("1");
    setMessage("");
    setErrorMsg(null);
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP"
      className="relative w-full overflow-hidden bg-[#2F4538] text-[#FAF7F2]"
    >
      {/* Top Botanical Garland Transition (#FAF7F2 -> #2F4538) */}
      <div className="relative aspect-video w-full transform-gpu overflow-hidden bg-[#FAF7F2]">
        <Image
          src="/images/rsvp-floral-garland.jpg"
          alt="White magnolia and eucalyptus floral garland"
          fill
          loading="eager"
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#FAF7F2] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#2F4538] to-transparent"
        />
      </div>

      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(197, 160, 89, 0.12) 0%, transparent 60%)",
        }}
      />

      <div className="relative px-4 pt-4 pb-8">
        {/* Double Hairline Champagne-Gold Border Card */}
        <div className="relative mx-auto rounded-2xl border border-[#C5A059]/65 px-5 py-9">
        <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#C5A059]/30" />

        <VenueCornerFlourish className="absolute top-1 left-1" />
        <VenueCornerFlourish className="absolute top-1 right-1" flipX />
        <VenueCornerFlourish className="absolute bottom-1 left-1" flipY />
        <VenueCornerFlourish className="absolute right-1 bottom-1" flipX flipY />

        <div className="relative z-10">
          {/* Calligraphy Header matching friend's RSVP card */}
          <h2 className="font-script text-[54px] leading-none font-normal text-[#FAF7F2]">
            Join Us
          </h2>
          <div className="mt-3 mb-7 h-[2px] w-11 bg-[#C5A059]" />

          {submittedRecord ? (
            <div className="rounded-xl border border-[#DFC388]/45 bg-[#24382C]/80 px-5 py-8 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#DFC388]" />
              <h3 className="mt-3 font-serif text-[26px] font-medium text-[#FAF7F2]">
                Thank You, {submittedRecord.name}
              </h3>
              <p className="mt-2 font-serif text-[18px] leading-relaxed italic text-[#DFC388]">
                {submittedRecord.attending === "Yes, joyfully accepting" ? (
                  <>
                    We look forward to celebrating with you
                    <br />
                    <span>
                      ({submittedRecord.guests}{" "}
                      {submittedRecord.guests === 1 ? "guest" : "guests"}{" "}
                      confirmed)
                    </span>
                  </>
                ) : (
                  "Thank you for letting us know—you will be warmly missed."
                )}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center justify-center rounded-full border border-[#DFC388]/60 px-5 py-2 font-sans text-[11px] font-semibold tracking-[0.18em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#FAF7F2]/10"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-left" noValidate>
              {/* YOUR NAME */}
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="mb-2 block font-sans text-[11px] font-semibold tracking-[0.18em] text-[#DFC388] uppercase"
                >
                  Your Name
                </label>
                <input
                  id="rsvp-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-[#C5A059]/45 bg-[#24382C]/75 px-4 py-3.5 font-serif text-[18px] text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#DFC388] focus:ring-1 focus:ring-[#DFC388] focus:outline-none"
                />
              </div>

              {/* ATTENDING? */}
              <div>
                <label
                  htmlFor="rsvp-attending"
                  className="mb-2 block font-sans text-[11px] font-semibold tracking-[0.18em] text-[#DFC388] uppercase"
                >
                  Attending?
                </label>
                <div className="relative">
                  <select
                    id="rsvp-attending"
                    name="attending"
                    value={attending}
                    onChange={(e) =>
                      setAttending(e.target.value as AttendingOption)
                    }
                    className="w-full appearance-none rounded-lg border border-[#C5A059]/45 bg-[#24382C]/75 py-3.5 pr-10 pl-4 font-serif text-[18px] text-[#FAF7F2] focus:border-[#DFC388] focus:ring-1 focus:ring-[#DFC388] focus:outline-none"
                  >
                    <option
                      value="Yes, joyfully accepting"
                      className="bg-[#24382C] text-[#FAF7F2]"
                    >
                      Yes, joyfully accepting
                    </option>
                    <option
                      value="Regretfully declining"
                      className="bg-[#24382C] text-[#FAF7F2]"
                    >
                      Regretfully declining
                    </option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#DFC388]"
                  />
                </div>
              </div>

              {/* HOW MANY GUESTS? */}
              {!isDeclining && (
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="mb-2 block font-sans text-[11px] font-semibold tracking-[0.18em] text-[#DFC388] uppercase"
                  >
                    How Many Guests?
                  </label>
                  <input
                    id="rsvp-guests"
                    name="guests"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={15}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-lg border border-[#C5A059]/45 bg-[#24382C]/75 px-4 py-3.5 font-serif text-[18px] text-[#FAF7F2] focus:border-[#DFC388] focus:ring-1 focus:ring-[#DFC388] focus:outline-none"
                  />
                </div>
              )}

              {/* MESSAGE TO THE COUPLE (OPTIONAL) */}
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="mb-2 block font-sans text-[11px] font-semibold tracking-[0.18em] text-[#DFC388] uppercase"
                >
                  Message to the Couple (Optional)
                </label>
                <textarea
                  id="rsvp-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your blessings or wishes..."
                  className="w-full resize-none rounded-lg border border-[#C5A059]/45 bg-[#24382C]/75 px-4 py-3 font-serif text-[18px] text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#DFC388] focus:ring-1 focus:ring-[#DFC388] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#DFC388]/40 bg-[#232B25]/50 px-3 py-2 font-sans text-[12px] text-[#FFDF9E]"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#DFC388]/80 bg-[#C5A059] px-6 py-3.5 font-sans text-[13px] font-semibold tracking-[0.14em] text-[#232B25] shadow-md transition-all hover:bg-[#DFC388] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit RSVP"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
      </div>

      {/* Light blend between deep sage RSVP and ivory closing wreath */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-7 w-full"
        style={{
          background:
            "linear-gradient(180deg, #2F4538 0%, rgba(47, 69, 56, 0.35) 55%, #FAF7F2 100%)",
        }}
      />
    </section>
  );
}
