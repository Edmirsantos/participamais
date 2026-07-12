import { LockKeyhole, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

import { AuthPanel } from "@/features/auth/components/auth-panel";

export const metadata: Metadata = { title: "Entrar" };
export default function SignInPage() { return <div className="content-grid grid min-h-[calc(100svh-8rem)] items-center gap-10 py-10 lg:grid-cols-[1fr_28rem]"><div className="max-w-xl"><p className="eyebrow">Área pessoal</p><h1 className="mt-3 text-4xl font-bold leading-tight">Acompanhe a sua participação</h1><p className="mt-5 text-lg leading-8 text-muted-foreground">Consulte relatos, inscrições, consultas e certificados num único lugar. A sua informação de contacto permanece privada.</p><div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="flex gap-3"><ShieldCheck className="size-5 shrink-0 text-emerald-600" /><p className="text-sm leading-6">Perfis protegidos e regras de acesso por papel.</p></div><div className="flex gap-3"><LockKeyhole className="size-5 shrink-0 text-primary" /><p className="text-sm leading-6">Autenticação por email ou conta Google.</p></div></div></div><AuthPanel /></div>; }
