import { CalendarClock, Clock, Play, Radio, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { LiveSession } from "@/types/domain";
import { formatDateTime } from "@/utils/format";

export function StreamCard({
  stream,
  priority = false
}: {
  stream: LiveSession;
  priority?: boolean;
}) {
  const label =
    stream.status === "live"
      ? "Em direto"
      : stream.status === "scheduled"
        ? "Agendado"
        : "Gravação";
  return (
    <article className="group relative overflow-hidden border-y bg-card sm:rounded-lg sm:border sm:shadow-soft">
      <div className="relative aspect-video overflow-hidden bg-black">
        <Image
          src={stream.coverUrl}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-12 place-items-center rounded-full bg-white/90 text-primary shadow-lift">
            <Play className="ml-0.5 size-5 fill-current" />
          </span>
        </span>
        <Badge
          variant={stream.status === "live" ? "danger" : "outline"}
          className="absolute left-3 top-3 border-white/50 bg-black/50 text-white"
        >
          {stream.status === "live" ? <Radio className="size-3.5" /> : null}
          {label}
        </Badge>
      </div>
      <div className="p-5">
        <h2 className="text-lg font-semibold leading-snug">
          <Link
            className="before:absolute before:inset-0"
            href={`/streaming/${stream.id}`}
          >
            {stream.title}
          </Link>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {stream.speaker} · {stream.organization}
        </p>
        <div className="relative mt-4 flex items-center gap-4 border-t pt-4 text-xs text-muted-foreground">
          {stream.status === "scheduled" ? (
            <span className="flex items-center gap-1.5">
              <CalendarClock className="size-3.5" />
              {formatDateTime(stream.startsAt)}
            </span>
          ) : stream.durationMinutes ? (
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {stream.durationMinutes} min
            </span>
          ) : null}
          <span className="flex items-center gap-1.5">
            <Users className="size-3.5" />
            {stream.viewersCount}
          </span>
        </div>
      </div>
    </article>
  );
}
