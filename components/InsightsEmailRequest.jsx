"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { EMAIL_API_BASE_URL } from "@/app/config";

const DATA_SOURCE = "KAISPE AI";
const DEFAULT_SUBJECT = "Request Session";
const DEFAULT_MESSAGE = "Want a private session";

function SubmitArrow({ className, disabled }) {
    return (
        <button
            type="submit"
            disabled={disabled}
            className={className}
            aria-label="Submit email"
        >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
    );
}

export default function InsightsEmailRequest({
    subject = DEFAULT_SUBJECT,
    message = DEFAULT_MESSAGE,
    footerNote,
}) {
    const [email, setEmail] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();
        const useremail = email.trim();
        if (!useremail || submitting) return;

        setSubmitting(true);
        setStatus(null);

        try {
            const response = await fetch(`${EMAIL_API_BASE_URL}/email`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: "unknown-user",
                    subject,
                    useremail,
                    phoneNumber: "",
                    message,
                    dataSource: DATA_SOURCE,
                    calculatorDetails: null,
                }),
            });

            if (!response.ok) {
                throw new Error(`Email API responded with ${response.status}`);
            }

            setEmail("");
            setStatus({ type: "success", text: "Request sent. We'll be in touch soon." });
        } catch {
            setStatus({ type: "error", text: "Could not send. Please try again." });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="min-w-0">
            <div className="border-t border-b border-foreground/10 pt-8 pb-6 md:grid md:grid-cols-12 md:gap-8 md:items-center">
                <div className="min-w-0 md:col-span-11">
                    <p className="mt-2 text-sm font-mono uppercase tracking-wide text-[#00000075]">Email</p>
                    <div className="mt-4 flex min-w-0 items-center justify-between gap-4">
                        <label htmlFor="insights-email" className="sr-only">
                            Your email
                        </label>
                        <input
                            id="insights-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="jane.bekham@kaispe.com"
                            disabled={submitting}
                            className="min-w-0 flex-1 border-0 bg-transparent text-xl text-[#1D1D1D] outline-none placeholder:text-[#B5B5B5] disabled:opacity-60"
                        />
                        <SubmitArrow
                            disabled={submitting || !email.trim()}
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white transition-opacity disabled:opacity-40 md:hidden"
                        />
                    </div>
                </div>
                <div className="hidden md:flex md:col-span-1 md:justify-end">
                    <SubmitArrow
                        disabled={submitting || !email.trim()}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1D1D1D] text-white transition-opacity disabled:opacity-40"
                    />
                </div>
            </div>
            {footerNote ? (
                <p className="mt-4 text-sm text-[#616161E5]">{footerNote}</p>
            ) : null}
            {status ? (
                <p className="mt-4 text-sm text-[#616161E5]" role="status" aria-live="polite">
                    {status.text}
                </p>
            ) : null}
        </form>
    );
}