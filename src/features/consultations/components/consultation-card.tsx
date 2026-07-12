import { ArrowRight, CalendarClock, MapPin, Users } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PublicConsultation } from "@/types/domain";
import { formatDate } from "@/utils/format";

export function ConsultationCard({ consultation }: { consultation: PublicConsultation }) {
  const open = consultation.status === "open";
  return (
    <Card className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-3"><Badge variant={open ? "success" : "neutral"}>{open ? "Aberta" : "Encerrada"}</Badge><span className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="size-3.5" />{consultation.district}</span></div>
      <h3 className="mt-4 text-lg font-semibold leading-snug">{consultation.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{consultation.summary}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 border-y py-4 text-xs text-muted-foreground"><span className="flex items-center gap-1.5"><CalendarClock className="size-4 text-primary" />{open ? `Até ${formatDate(consultation.closesAt)}` : `Terminou ${formatDate(consultation.closesAt)}`}</span><span className="flex items-center gap-1.5"><Users className="size-4 text-primary" />{consultation.participantsCount} respostas</span></div>
      <p className="mt-4 text-xs font-medium text-muted-foreground">Por {consultation.organizationName}</p>
      <Button className="mt-5 w-full" variant={open ? "default" : "outline"} asChild><Link href={`/consultas/${consultation.id}`}>{open ? "Participar" : "Ver resultados"}<ArrowRight /></Link></Button>
    </Card>
  );
}
