"use client";

import dynamic from "next/dynamic";

import { Skeleton } from "@/components/ui/skeleton";

const VideoPlayer = dynamic(
  () => import("@/features/streaming/components/video-player").then((module) => module.VideoPlayer),
  {
    ssr: false,
    loading: () => <Skeleton className="aspect-video w-full rounded-none bg-black/80" />
  }
);

export function VideoPlayerShell(props: { src: string; poster: string; title: string }) {
  return <VideoPlayer {...props} />;
}
