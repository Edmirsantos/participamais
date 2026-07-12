"use client";

import { Bold, Heading2, Italic, List, ListOrdered, Redo2, Undo2 } from "lucide-react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import { Button } from "@/components/ui/button";

export function RichEditor({ initialContent = "<p>Comece a escrever o artigo...</p>" }: { initialContent?: string }) {
  const editor = useEditor({ extensions: [StarterKit], content: initialContent, immediatelyRender: false, editorProps: { attributes: { class: "min-h-80 px-5 py-4 text-sm leading-7 outline-none sm:px-6" } } });
  if (!editor) return <div className="min-h-96 animate-pulse bg-muted" />;
  const controls = [{ label: "Negrito", icon: Bold, active: editor.isActive("bold"), run: () => editor.chain().focus().toggleBold().run() }, { label: "Itálico", icon: Italic, active: editor.isActive("italic"), run: () => editor.chain().focus().toggleItalic().run() }, { label: "Título", icon: Heading2, active: editor.isActive("heading", { level: 2 }), run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() }, { label: "Lista", icon: List, active: editor.isActive("bulletList"), run: () => editor.chain().focus().toggleBulletList().run() }, { label: "Lista numerada", icon: ListOrdered, active: editor.isActive("orderedList"), run: () => editor.chain().focus().toggleOrderedList().run() }];
  return <div className="overflow-hidden rounded-md border bg-card"><div className="flex flex-wrap gap-1 border-b bg-muted/40 p-2">{controls.map(({ label, icon: Icon, active, run }) => <Button key={label} type="button" variant={active ? "secondary" : "ghost"} size="icon" onClick={run} aria-label={label} aria-pressed={active} title={label}><Icon /></Button>)}<span className="mx-1 w-px bg-border" /><Button type="button" variant="ghost" size="icon" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} aria-label="Anular"><Undo2 /></Button><Button type="button" variant="ghost" size="icon" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} aria-label="Refazer"><Redo2 /></Button></div><EditorContent editor={editor} /></div>;
}
