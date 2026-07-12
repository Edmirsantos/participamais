import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { EventsExplorer } from "@/features/events/components/events-explorer";
import { demoEvents } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Eventos", description: "Agenda pública de seminários, conferências e encontros cívicos em STP." };
export default function EventsPage() { return <><PageHeader eyebrow="Agenda pública" title="Conferências, seminários e encontros" description="Participe presencialmente ou online em conversas ligadas aos problemas e oportunidades das comunidades." /><EventsExplorer events={demoEvents} /></>; }
