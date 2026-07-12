"use client";

import { ArrowRight, ClipboardList, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Reveal } from "@/components/shared/reveal";
import { FeaturedSurveyCard } from "@/features/surveys/components/featured-survey-card";
import { listPublicSurveys } from "@/features/surveys/services/surveys-service";
import { demoSurveys } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import type { Survey } from "@/types/domain";

export function FeaturedSurveysSection() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listPublicSurveys()
      .then((items) => {
        const open = items.filter((survey) => survey.status === "open");
        setSurveys(open.length > 0 ? open : demoSurveys.filter((survey) => survey.status === "open"));
      })
      .catch(() => {
        setSurveys(demoSurveys.filter((survey) => survey.status === "open"));
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="border-b bg-primary py-10 text-primary-foreground">
        <div className="content-grid flex min-h-32 items-center justify-center gap-2 text-sm text-primary-foreground/80">
          <LoaderCircle className="size-4 animate-spin" />
          A carregar inquéritos em destaque...
        </div>
      </section>
    );
  }

  if (surveys.length === 0) return null;

  const [featured, ...others] = surveys;

  return (
    <section className="relative overflow-hidden border-b bg-primary text-primary-foreground">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_45%)]"
        aria-hidden="true"
      />
      <div className="content-grid relative py-10 sm:py-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p
              className="text-sm font-semibold uppercase text-primary-foreground/75"
              style={{ letterSpacing: "0.08em" }}
            >
              Inquéritos em destaque
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              A sua opinião conta — responda agora
            </h2>
            <p className="mt-3 text-base leading-7 text-primary-foreground/80">
              Inquéritos publicados pela plataforma. Participe com ou sem conta, de forma gratuita e
              transparente.
            </p>
          </div>
          <Button variant="secondary" asChild>
            <Link href="/inqueritos">
              Ver todos
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          {featured ? (
            <Reveal>
              <FeaturedSurveyCard survey={featured} featured />
            </Reveal>
          ) : null}
          {others.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {others.slice(0, 2).map((survey, index) => (
                <Reveal key={survey.id} delay={index * 0.08}>
                  <FeaturedSurveyCard survey={survey} />
                </Reveal>
              ))}
            </div>
          ) : (
            <aside className="flex flex-col justify-center rounded-lg border border-white/20 bg-white/10 p-6 backdrop-blur">
              <ClipboardList className="size-8 text-white/90" />
              <p className="mt-4 text-lg font-semibold">Participe na voz da comunidade</p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Novos inquéritos são publicados regularmente. Explore todos os temas abertos.
              </p>
              <Button className="mt-5 w-fit" variant="secondary" asChild>
                <Link href="/inqueritos">
                  Explorar inquéritos
                  <ArrowRight />
                </Link>
              </Button>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
