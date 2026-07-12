"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ImagePlus, LoaderCircle, LocateFixed, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LocationPicker } from "@/features/problems/components/location-picker";
import { problemSchema, type ProblemInput } from "@/features/problems/validators";
import { districts, problemCategories } from "@/types/domain";

const defaultCoordinates = { latitude: 0.3365, longitude: 6.7273 };

export function ProblemForm() {
  const [successId, setSuccessId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<ProblemInput>({
    resolver: zodResolver(problemSchema),
    defaultValues: { title: "", description: "", locality: "", coordinates: defaultCoordinates, imageUrls: [] }
  });
  const coordinates = watch("coordinates");

  async function submit(values: ProblemInput) {
    setServerError(null);
    try {
      const response = await fetch("/api/problems", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(values) });
      const result = (await response.json()) as { id?: string; error?: string };
      if (!response.ok || !result.id) throw new Error(result.error ?? "Não foi possível enviar o relato.");
      setSuccessId(result.id);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Não foi possível enviar o relato.");
    }
  }

  if (successId) {
    return (
      <div className="border-y bg-card px-5 py-12 text-center sm:rounded-lg sm:border sm:px-10">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"><CheckCircle2 className="size-7" /></span>
        <h2 className="mt-5 text-2xl font-bold">Relato recebido</h2>
        <p className="mx-auto mt-3 max-w-lg leading-7 text-muted-foreground">A equipa de moderação irá verificar apenas dados pessoais ou conteúdo inadequado. Pode acompanhar o relato a partir do seu painel.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Button asChild><Link href="/dashboard/problemas">Acompanhar relato</Link></Button><Button variant="outline" asChild><Link href="/problemas">Ver problemas</Link></Button></div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="border-y bg-card sm:rounded-lg sm:border sm:shadow-soft" noValidate>
      <div className="border-b p-5 sm:p-7"><h2 className="text-xl font-semibold">O que está a acontecer?</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Descreva uma situação concreta. Não inclua números de documentos, dados de saúde ou contactos pessoais.</p></div>
      <div className="grid gap-6 p-5 sm:p-7">
        <Field label="Título do problema" htmlFor="title" required error={errors.title?.message}><Input id="title" placeholder="Ex.: Falta de iluminação na rua principal" aria-invalid={Boolean(errors.title)} {...register("title")} /></Field>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Categoria" htmlFor="category" required error={errors.category?.message}><Select id="category" defaultValue="" aria-invalid={Boolean(errors.category)} {...register("category")}><option value="" disabled>Selecione</option>{problemCategories.map((category) => <option key={category} value={category}>{category}</option>)}</Select></Field>
          <Field label="Distrito" htmlFor="district" required error={errors.district?.message}><Select id="district" defaultValue="" aria-invalid={Boolean(errors.district)} {...register("district")}><option value="" disabled>Selecione</option>{districts.map((district) => <option key={district} value={district}>{district}</option>)}</Select></Field>
        </div>
        <Field label="Descrição" htmlFor="description" required error={errors.description?.message} hint="Explique quem é afetado, há quanto tempo e com que frequência acontece."><Textarea id="description" rows={6} placeholder="Descreva a situação com factos observáveis..." aria-invalid={Boolean(errors.description)} {...register("description")} /></Field>
      </div>
      <div className="border-t p-5 sm:p-7">
        <div className="mb-5 flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-secondary text-primary"><LocateFixed className="size-5" /></span><div><h2 className="font-semibold">Onde acontece?</h2><p className="mt-1 text-sm text-muted-foreground">Clique no mapa para posicionar o marcador com precisão.</p></div></div>
        <Field label="Localidade ou referência" htmlFor="locality" required error={errors.locality?.message} className="mb-5"><Input id="locality" placeholder="Bairro, comunidade ou ponto de referência" aria-invalid={Boolean(errors.locality)} {...register("locality")} /></Field>
        <div className="overflow-hidden border-y sm:rounded-md sm:border"><LocationPicker value={coordinates} onChange={(value) => setValue("coordinates", value, { shouldValidate: true })} /></div>
        <p className="mt-2 text-xs text-muted-foreground">Coordenadas: {coordinates.latitude.toFixed(5)}, {coordinates.longitude.toFixed(5)}</p>
      </div>
      <div className="border-t p-5 sm:p-7">
        <Field label="Imagens" htmlFor="images" hint="Opcional. Até 4 imagens JPG, PNG ou WebP, sem rostos identificáveis sempre que possível.">
          <label htmlFor="images" className="flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-input bg-muted/25 p-5 text-center transition-colors hover:border-primary hover:bg-secondary/50"><ImagePlus className="size-6 text-primary" /><span className="mt-2 text-sm font-semibold">Escolher imagens</span><span className="mt-1 text-xs text-muted-foreground">Máximo de 8 MB por imagem</span></label>
          <input id="images" type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(event) => setSelectedFiles(Array.from(event.target.files ?? []).slice(0, 4))} />
        </Field>
        {selectedFiles.length > 0 ? <ul className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">{selectedFiles.map((file) => <li className="truncate rounded-md bg-muted px-3 py-2" key={`${file.name}-${file.size}`}>{file.name}</li>)}</ul> : null}
      </div>
      <div className="flex flex-col gap-4 border-t bg-muted/25 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <p className="flex max-w-md items-start gap-2 text-xs leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" />Ao enviar, confirma que o relato é verdadeiro e pode ser publicado sem os seus dados de contacto.</p>
        <Button type="submit" size="lg" variant="accent" disabled={isSubmitting}>{isSubmitting ? <LoaderCircle className="animate-spin" /> : null}{isSubmitting ? "A enviar..." : "Enviar relato"}</Button>
      </div>
      {serverError ? <p className="border-t bg-destructive/10 px-5 py-3 text-sm text-destructive" role="alert">{serverError}</p> : null}
    </form>
  );
}
