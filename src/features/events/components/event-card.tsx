import { ArrowUpRight, CalendarDays, MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { CivicEvent } from "@/types/domain";
import { formatDateTime } from "@/utils/format";

const typeLabels = {
  in_person: "Presencial",
  online: "Online",
  hybrid: "Híbrido"
} as const;

export function EventCard({
  event,
  priority = false
}: {
  event: CivicEvent;
  priority?: boolean;
}) {
  return (
    <Card className="group relative overflow-hidden transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lift">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={event.coverUrl}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-3 top-3 flex justify-between gap-2">
          <StatusBadge status={event.status} />
          <Badge
            variant="outline"
            className="border-white/70 bg-black/45 text-white backdrop-blur"
          >
            {typeLabels[event.type]}
          </Badge>
        </div>
      </div>
      <div className="p-5">
        <p className="flex items-center gap-2 text-xs font-semibold text-primary">
          <CalendarDays className="size-4" />
          <time dateTime={event.startsAt}>
            {formatDateTime(event.startsAt)}
          </time>
        </p>
        <h3 className="mt-3 text-lg font-semibold leading-snug">
          <Link
            href={`/eventos/${event.id}`}
            className="before:absolute before:inset-0"
          >
            {event.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {event.summary}
        </p>
        <div className="relative mt-5 flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" />
              {event.district}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="size-3.5" />
              {event.registrationsCount}/{event.capacity}
            </span>
          </div>
          <ArrowUpRight className="size-4 text-primary" />
        </div>
      </div>
    </Card>
  );
}
