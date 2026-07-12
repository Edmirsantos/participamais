import { Compass, Home } from "lucide-react";
import Link from "next/link";

import { Brand } from "@/components/shared/brand";
import { Button } from "@/components/ui/button";

export default function NotFound() { return <main className="content-grid grid min-h-screen place-items-center py-10"><div className="max-w-lg text-center"><Brand className="justify-center" /><p className="mt-12 text-7xl font-bold text-primary">404</p><h1 className="mt-5 text-3xl font-bold">Página não encontrada</h1><p className="mt-3 leading-7 text-muted-foreground">A ligação pode estar desatualizada ou o conteúdo pode ter sido removido.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Button asChild><Link href="/"><Home />Voltar ao início</Link></Button><Button variant="outline" asChild><Link href="/problemas"><Compass />Explorar a plataforma</Link></Button></div></div></main>; }
