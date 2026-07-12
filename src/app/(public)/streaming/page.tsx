import { Radio } from "lucide-react";
import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { StreamCard } from "@/features/streaming/components/stream-card";
import { demoStreams } from "@/lib/demo-data";

export const metadata: Metadata = {
  title: "Direto e vídeos",
  description: "Palestras e seminários gratuitos em direto e sob demanda."
};
export default function StreamingPage() {
  const live = demoStreams.filter((item) => item.status === "live");
  const others = demoStreams.filter((item) => item.status !== "live");
  return (
    <>
      <PageHeader
        eyebrow="Conhecimento aberto"
        title="Palestras em direto e sob demanda"
        description="Assista gratuitamente, participe no chat e reveja sessões com especialistas e comunidades de STP."
        action={
          live.length ? (
            <Badge variant="danger">
              <Radio className="size-3.5" />
              {live.length} transmissão em direto
            </Badge>
          ) : undefined
        }
      />
      <div className="content-grid py-10">
        {live.length ? (
          <section>
            <h2 className="text-xl font-semibold">Agora em direto</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {live.map((stream, index) => (
                <StreamCard
                  key={stream.id}
                  stream={stream}
                  priority={index === 0}
                />
              ))}
            </div>
          </section>
        ) : null}
        <section className={live.length ? "mt-12" : ""}>
          <h2 className="text-xl font-semibold">
            Próximas sessões e gravações
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {others.map((stream, index) => (
              <StreamCard
                key={stream.id}
                stream={stream}
                priority={live.length === 0 && index === 0}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
