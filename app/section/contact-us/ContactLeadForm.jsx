"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { EMAIL_API_BASE_URL } from "@/app/config";

const DATA_SOURCE = "KAISPE AI";

function buildMessage(interest, goalsText) {
    const interestLine = `I'm interested in: ${interest}`;
    const trimmed = goalsText?.trim();
    return trimmed ? `${interestLine}\n\n${trimmed}` : interestLine;
}

const INTERESTS = ["AI Readiness", "AI Agents", "Copilot", "Something else"];

function Field({ id, label, required, type = "text", placeholder, className }) {
    return (
        <div className={className}>
            <label htmlFor={id} className="font-mono text-xs uppercase tracking-[0.12em] text-[#6B6B6B]">
                {label}
                {required && <span className="text-[#6B6B6B]"> *</span>}
            </label>
            <input
                id={id}
                name={id}
                type={type}
                required={required}
                placeholder={placeholder}
                className="mt-3 w-full border-0 border-b border-[#C8C8C4] bg-transparent py-2.5 text-base text-[#1A1A1A] placeholder:text-[#9A9A96] outline-none focus:border-[#1A1A1A] transition-colors"
            />
        </div>
    );
}

export default function ContactLeadForm() {
    const [interest, setInterest] = useState("AI Readiness");
    const [status, setStatus] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        if (submitting) return;

        const form = e.currentTarget;
        const data = new FormData(form);
        const username = String(data.get("fullName") ?? "").trim();
        const useremail = String(data.get("email") ?? "").trim();
        const subjectRaw = String(data.get("subject") ?? "").trim();
        const subject = subjectRaw || `Contact enquiry — ${interest}`;
        const phoneNumber = String(data.get("phone") ?? "").trim();
        const goalsText = String(data.get("goals") ?? "");
        const message = buildMessage(interest, goalsText);

        setSubmitting(true);
        setStatus(null);

        try {
            const response = await fetch(`${EMAIL_API_BASE_URL}/email`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username,
                    subject,
                    useremail,
                    phoneNumber,
                    message,
                    dataSource: DATA_SOURCE,
                    calculatorDetails: null,
                }),
            });

            if (!response.ok) {
                throw new Error(`Email API responded with ${response.status}`);
            }

            form.reset();
            setInterest("AI Readiness");
            setStatus({ type: "success", text: "Message sent successfully!" });
        } catch {
            setStatus({ type: "error", text: "Error sending message. Please try again." });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="rounded-[2rem] bg-[#F3F3EF] p-8 lg:p-10 text-[#1A1A1A]">
            <div className="flex items-start justify-between gap-6">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6B6B6B]">Start a conversation</p>
                    <h2 className="mt-3 text-3xl lg:text-4xl font-display font-semibold tracking-tight text-[#1A1A1A]">
                        How can we help?
                    </h2>
                </div>
                <button
                    type="button"
                    className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-[#1A1A1A]/25"
                    aria-hidden="true"
                    tabIndex={-1}
                >
                    <span className="size-1.5 rounded-full bg-[#1A1A1A]" />
                </button>
            </div>

            <form className="mt-10 flex flex-col gap-10" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                    <Field id="fullName" label="Full Name" required placeholder="Jane bekham" />
                    <Field id="email" label="Email" type="email" required placeholder="jane.bekham@kaispe.com" />
                    <Field id="phone" label="Phone" type="tel" placeholder="+1 315 22544456" />
                    <Field id="subject" label="Subject" placeholder="AI Agents" />
                </div>

                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6B6B6B]">I&apos;m interested in</p>
                    <div className="mt-4 flex flex-wrap gap-2.5" role="group" aria-label="I'm interested in">
                        {INTERESTS.map((option) => {
                            const selected = interest === option;
                            return (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => setInterest(option)}
                                    className={cn(
                                        "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                                        selected
                                            ? "border-[#1A1A1A] bg-[#1A1A1A] text-white"
                                            : "border-[#C8C8C4] bg-transparent text-[#5C5C5C] hover:border-[#1A1A1A]/40",
                                    )}
                                    aria-pressed={selected}
                                >
                                    {option}
                                </button>
                            );
                        })}
                    </div>
                    <input type="hidden" name="interest" value={interest} />
                </div>

                <div>
                    <label htmlFor="goals" className="font-mono text-xs uppercase tracking-[0.12em] text-[#6B6B6B]">
                        Tell us about your goals
                    </label>
                    <textarea
                        id="goals"
                        name="goals"
                        rows={3}
                        placeholder="What business process or AI opportunity are you exploring..."
                        className="mt-3 w-full resize-none border-0 border-b border-[#C8C8C4] bg-transparent py-2.5 text-base text-[#1A1A1A] placeholder:text-[#9A9A96] outline-none focus:border-[#1A1A1A] transition-colors"
                    />
                </div>

                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-md space-y-3">
                        {status && (
                            <p
                                className="text-sm leading-relaxed text-[#6B6B6B]"
                                role="status"
                                aria-live="polite"
                            >
                                {status.text}
                            </p>
                        )}
                        <p className="text-sm leading-relaxed text-[#6B6B6B]">
                            By submitting this form, you agree that KAISPE may contact you about your enquiry.
                        </p>
                    </div>
                    <button
                        type="submit"
                        className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#1A1A1A] px-6 text-sm font-medium text-white transition-colors hover:bg-[#1A1A1A]/90"
                    >
                        Send Message
                        <ArrowRight
                            className="size-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                        />
                    </button>
                </div>
            </form>
        </div>
    );
}