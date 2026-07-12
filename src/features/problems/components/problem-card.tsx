import { ArrowUpRight, MapPin, MessageCircle, ThumbsUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { CommunityProblem } from "@/types/domain";
import { formatDate, formatNumber } from "@/utils/format";

export function ProblemCard({
  problem,
  priority = false
}: {
  problem: CommunityProblem;
  priority?: boolean;
}) {
  return (
    <Card className="group relative overflow-hidden transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lift">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <Image
          src={problem.imageUrls[0] ?? ""}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <StatusBadge status={problem.status} />
          <Badge
            variant="outline"
            className="border-white/70 bg-black/45 text-white backdrop-blur"
          >
            {problem.category}
          </Badge>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="size-3.5 text-primary" />
          <span>
            {problem.locality}, {problem.district}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={problem.createdAt}>
            {formatDate(problem.createdAt)}
          </time>
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug">
          <Link
            href={`/problemas/${problem.id}`}
            className="rounded-sm before:absolute before:inset-0"
          >
            {problem.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {problem.description}
        </p>
        <div className="relative mt-5 flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <ThumbsUp className="size-4" />
              {formatNumber(problem.supportersCount)}
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="size-4" />
              {problem.commentsCount}
            </span>
          </div>
          <ArrowUpRight
            className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Card>
  );
}
