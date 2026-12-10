"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "../../../components/PageHero";
import { Eyebrow } from "../../../components/Eyebrow";
import mainImage from "../../../../public/video-main-image.webp";

const FEATURED_VIDEO_HREF = "/feature-video.mp4";

function FeaturedVideoMedia() {
    const videoRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    function playVideo() {
        setPlaying(true);
        const video = videoRef.current;
        if (!video) return;
        void video.play();
    }

    function showPoster() {
        setPlaying(false);
    }

    function handleEnded() {
        const video = videoRef.current;
        if (video) {
            video.currentTime = 0;
        }
        setPlaying(false);
    }

    return (
        <div className="relative min-h-[420px] overflow-hidden bg-[#020202] lg:min-h-0 lg:h-full">
            <video
                ref={videoRef}
                className={`absolute inset-0 z-20 h-full w-full bg-black object-contain ${playing ? "" : "pointer-events-none opacity-0"}`}
                src={FEATURED_VIDEO_HREF}
                controls={playing}
                playsInline
                preload="metadata"
                onPause={showPoster}
                onEnded={handleEnded}
            />
            {playing ? null : (
                <>
                    <div className="absolute top-1/2 left-[-8%] h-[88%] w-[90%] -translate-y-1/2 lg:left-[-6%] lg:w-[112%]">
                        <Image
                            src={mainImage}
                            alt="Featured video: purpose-built AI agents for smarter business operations"
                            fill
                            priority
                            className="object-cover object-[78%_center]"
                            sizes="(max-width: 1024px) 100vw, 60vw"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={playVideo}
                        className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center"
                        aria-label="Play featured video"
                    >
                        <span className="flex size-16 items-center justify-center rounded-full bg-[#D9D9D9] lg:size-[72px]">
                            <Image
                                src="/video-play-button-icon.svg"
                                alt=""
                                width={20}
                                height={20}
                                className="size-5"
                            />
                        </span>
                    </button>
                </>
            )}
        </div>
    );
}

export default function SectionOne() {
    return (
        <PageHero
            eyebrow="KAISPE VIDEO LIBRARY"
            whiteTitle="See Enterprise AI "
            greyTitle="in Motion."
            lead={
                <div className="flex flex-col gap-4">
                    <p className="text-[#FFFFFF8C]">
                        Explore in-depth video insights and practical perspectives on AI readiness,
                        agent implementation strategies, Microsoft AI innovations, and responsible
                        AI adoption to help organizations navigate their AI transformation journey
                        with confidence
                    </p>
                </div>
            }
            noImage={true}
            sectionContent={
                <article className="mt-16 lg:mt-24 overflow-hidden rounded-2xl border border-[#FFFFFF1A]">
                    <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] lg:min-h-[600px]">
                        <FeaturedVideoMedia />
                        <div className="flex flex-col justify-center px-8 py-14 lg:px-12 lg:py-20">
                            <Eyebrow
                                titleClassName="text-[#FFFFFF6B]"
                                eyebrowClassName="bg-[#FFFFFF6B]"
                            >
                                FEATURED VIDEO
                            </Eyebrow>
                            <p className="mt-8 font-mono text-xs uppercase tracking-[0.12em] text-[#FFFFFF6B]">
                                AI STRATEGY - 12 MIN
                            </p>
                            <h2 className="mt-6 text-2xl font-display font-semibold leading-[1.15] tracking-tight text-white text-balance lg:text-[3rem] lg:leading-[1.3]">
                            Purpose-Built AI Agents for Smarter Business Operations.
                            </h2>
                            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FFFFFF8C] lg:text-lg">
                            Discover how KAISPE AI agents simplify procurement, accounts payable, delivery operations, and outpatient care through intelligent, function-specific automation.
                            </p>
                            <div className="mt-10">
                                <a
                                    href={FEATURED_VIDEO_HREF}
                                    className="group inline-flex items-center gap-2 text-base text-white transition-colors hover:text-white/80 no-underline hover:no-underline"
                                >
                                    View Featured Video
                                    <ArrowRight
                                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </article>
            }
        />
    );
}