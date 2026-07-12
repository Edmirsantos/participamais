"use client";

import { useEffect, useRef } from "react";
import videojs from "video.js";

export function VideoPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<ReturnType<typeof videojs> | null>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    const player = videojs(videoRef.current, {
      controls: true,
      responsive: true,
      fluid: true,
      preload: "metadata",
      poster,
      sources: [{ src, type: src.includes(".m3u8") ? "application/x-mpegURL" : "video/mp4" }]
    });
    playerRef.current = player;
    return () => { if (!player.isDisposed()) player.dispose(); playerRef.current = null; };
  }, [poster, src]);

  return <div data-vjs-player className="overflow-hidden bg-black"><video ref={videoRef} className="video-js vjs-big-play-centered" aria-label={title} /></div>;
}
