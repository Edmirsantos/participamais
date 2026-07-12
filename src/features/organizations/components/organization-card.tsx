import { ArrowUpRight, BadgeCheck, MapPin } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Organization } from "@/types/domain";

export function OrganizationCard({ organization }: { organization: Organization }) {
  return (
    <Card className="group relative p-5 transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lift">
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-md bg-secondary font-display text-sm font-bold text-primary">{organization.acronym.slice(0, 5)}</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold leading-snug"><Link className="before:absolute before:inset-0" href={`/organizacoes/${organization.id}`}>{organization.name}</Link></h3>
            <ArrowUpRight className="size-4 shrink-0 text-primary" />
          </div>
          {organization.verified ? <p className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"><BadgeCheck className="size-3.5" />Perfil verificado</p> : null}
        </div>
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">{organization.description}</p>
      <div className="relative mt-4 flex flex-wrap gap-2">{organization.areas.slice(0, 3).map((area) => <Badge key={area} variant="neutral">{area}</Badge>)}</div>
      <p className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><MapPin className="size-3.5 text-primary" />{organization.district}</p>
    </Card>
  );
}
