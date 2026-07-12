import { CalendarDays, Share2, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LiveChat } from "@/features/streaming/components/live-chat";
import { LiveStage } from "@/features/streaming/components/live-stage";
import { VideoPlayerShell } from "@/features/streaming/components/video-player-shell";
import { demoStreams } from "@/lib/demo-data";
import { formatDateTime } from "@/utils/format";

export function generateStaticParams() {
  return demoStreams.map((stream) => ({ id: stream.id }));
}
export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title:
      demoStreams.find((stream) => stream.id === id)?.title ??
      "Transmissão"
  };
}
export default async function StreamDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const stream = demoStreams.find((item) => item.id === id);
  if (!stream) notFound();
  const live = stream.status === "live";
  return (
    <>
      <section className="bg-foreground py-6 text-white">
        <div className="content-grid">
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant={live ? "danger" : "outline"}
              className="border-white/30 text-white"
            >
              {live
                ? "Em direto"
                : stream.status === "recorded"
                  ? "Gravação"
                  : "Agendado"}
            </Badge>
            <span className="flex items-center gap-1.5 text-xs text-white/65">
              <CalendarDays className="size-3.5" />
              {formatDateTime(stream.startsAt)}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-white/65">
              <Users className="size-3.5" />
              {stream.viewersCount} espectadores
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl text-2xl font-bold sm:text-3xl">
            {stream.title}
          </h1>
          <p className="mt-2 text-sm text-white/70">
            {stream.speaker} · {stream.organization}
          </p>
        </div>
      </section>
      <div className="content-grid grid gap-5 py-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        {live ? (
          <LiveStage
            roomName={stream.roomName ?? stream.id}
            title={stream.title}
            coverUrl={stream.coverUrl}
          />
        ) : stream.playbackUrl ? (
          <VideoPlayerShell
            src={stream.playbackUrl}
            poster={stream.coverUrl}
            title={stream.title}
          />
        ) : (
          <div className="grid aspect-video place-items-center bg-black text-white">
            A transmissão começará em breve.
          </div>
        )}
        <LiveChat />
      </div>
      <section className="content-grid pb-12">
        <div className="flex flex-col gap-5 border-y py-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Sobre esta sessão</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              Conversa aberta com perguntas da comunidade, evidência local e
              recursos adicionais publicados após a sessão.
            </p>
          </div>
          <Button variant="outline">
            <Share2 />
            Partilhar
          </Button>
        </div>
      </section>
    </>
  );
}
