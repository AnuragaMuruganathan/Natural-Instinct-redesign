"use client";

import { useState } from "react";
import Photo from "@/components/ui/Photo";
import { IconPlay } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

/** Poster + click-to-play embed (no third-party iframe until the visitor asks for it). */
export default function VideoBlock({
  title,
  text,
  poster,
  youtube,
  vimeo,
  tone = "earth",
}: {
  title: string;
  text?: string;
  poster: string;
  youtube?: string;
  vimeo?: string;
  tone?: "earth" | "paper" | "mist";
}) {
  const [play, setPlay] = useState(false);
  const src = youtube
    ? `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`
    : `https://player.vimeo.com/video/${vimeo}?autoplay=1&dnt=1`;
  const dark = tone === "earth";
  const bg = dark ? "bg-earth text-white" : tone === "mist" ? "bg-mist" : "bg-paper";
  return (
    <section className={`${bg} section`}>
      <div className="container-x grid items-center gap-8 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-4">
          <h2 className="h-xl uppercase">{title}</h2>
          {text && <p className={`lede mt-5 ${dark ? "text-white/75" : "text-earth/75"}`}>{text}</p>}
        </Reveal>
        <div className="relative aspect-video overflow-hidden rounded-sm bg-black md:col-span-8">
          {play ? (
            <iframe
              src={src}
              title={title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0" aria-label={`Play video: ${title}`}>
              <Photo src={poster} alt="" sizes="(min-width:768px) 66vw, 100vw" className="transition-transform duration-[1400ms] group-hover:scale-105" />
              <span className="absolute inset-0 bg-earth/35 transition-colors group-hover:bg-earth/20" />
              <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-earth transition-transform duration-500 group-hover:scale-110 md:h-24 md:w-24">
                <IconPlay className="translate-x-0.5" />
                <span className="absolute inset-0 animate-ping rounded-full border border-white/60 [animation-duration:2.4s]" />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
