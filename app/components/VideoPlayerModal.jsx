"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function getYoutubeVideoId(url) {
    try {
        const parsed = new URL(url);
        if (parsed.hostname.includes("youtu.be")) {
            return parsed.pathname.replace(/^\//, "").split("/")[0] || null;
        }
        if (parsed.hostname.includes("youtube.com")) {
            return parsed.searchParams.get("v");
        }
    } catch {
        return null;
    }
    return null;
}

export function isYoutubeUrl(url) {
    return /youtube\.com|youtu\.be/i.test(url);
}

export function VideoPlayerModal({ open, title, videoHref, onClose }) {
    const videoRef = useRef(null);

    useEffect(() => {
        if (!open) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        function onKeyDown(event) {
            if (event.key === "Escape") onClose();
        }

        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [open, onClose]);

    useEffect(() => {
        if (open || !videoRef.current) return;
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
    }, [open]);

    if (!open || !videoHref) return null;

    const youtubeId = isYoutubeUrl(videoHref) ? getYoutubeVideoId(videoHref) : null;
    const embedSrc = youtubeId
        ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`
        : null;

    return (
        <div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={title ? `Video: ${title}` : "Video player"}
        >
            <button
                type="button"
                className="absolute inset-0 bg-black/80"
                onClick={onClose}
                aria-label="Close video overlay"
            />
            <div className="relative z-10 w-full max-w-[min(100%,56rem)]">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute -top-11 right-0 flex size-10 items-center justify-center text-white transition-opacity hover:opacity-70"
                    aria-label="Close video"
                >
                    <X className="size-9" strokeWidth={1.25} aria-hidden="true" />
                </button>
                <div className="relative aspect-video w-full overflow-hidden bg-black shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
                    {embedSrc ? (
                        <iframe
                            key={embedSrc}
                            src={embedSrc}
                            title={title ?? "YouTube video"}
                            className="absolute inset-0 h-full w-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        />
                    ) : (
                        <video
                            ref={videoRef}
                            key={videoHref}
                            src={videoHref}
                            className="h-full w-full"
                            controls
                            autoPlay
                            playsInline
                        />
                    )}
                </div>
            </div>
        </div>
    );
}