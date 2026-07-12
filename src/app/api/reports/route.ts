const rows = [
  ["indicador", "valor", "periodo"],
  ["utilizadores_ativos", "4318", "6_meses"],
  ["problemas_submetidos", "1284", "total"],
  ["problemas_resolvidos", "426", "total"],
  ["eventos_realizados", "94", "total"],
  ["organizacoes_mapeadas", "128", "total"]
];

export function GET() { const csv = rows.map((row) => row.join(",")).join("\n"); return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="relatorio-participa-plus.csv"' } }); }
