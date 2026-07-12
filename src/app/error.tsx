"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) { useEffect(() => { console.error(error); }, [error]); return <main className="content-grid grid min-h-[70vh] place-items-center py-10"><div className="max-w-lg text-center"><span className="mx-auto grid size-14 place-items-center rounded-full bg-destructive/10 text-destructive"><AlertTriangle /></span><h1 className="mt-5 text-2xl font-bold">Algo não correu como esperado</h1><p className="mt-3 leading-7 text-muted-foreground">A ação foi interrompida com segurança. Tente novamente; se o problema continuar, contacte a equipa de suporte.</p><Button className="mt-6" onClick={reset}><RotateCcw />Tentar novamente</Button></div></main>; }
