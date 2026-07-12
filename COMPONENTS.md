# Componentes e interações

## Componentes base

- `Button`: variantes semânticas, tamanhos estáveis, ícone e estado desativado.
- `Input`, `Select`, `Textarea`, `Field`: labels explícitos, erro associado e ajuda contextual.
- `Card`: apenas para unidades de conteúdo ou ferramentas enquadradas.
- `Badge` e `StatusBadge`: estado por texto, cor e ícone.
- `Progress`: valor anunciado a tecnologia de apoio.
- `EmptyState`, `ErrorState`, `LoadingState`: linguagem e ação consistentes.

## Padrões de interação

- Filtros atualizam resultados sem recarregar e anunciam a contagem.
- Formulários validam ao submeter, mantêm dados após erro e confirmam sucesso no mesmo contexto.
- Ações assíncronas bloqueiam repetição e mudam o rótulo enquanto processam.
- O mapa é carregado apenas no cliente; lista e pesquisa permanecem utilizáveis sem JavaScript de mapa.
- A navegação usa sidebar em desktop e barra inferior fixa no telemóvel.
- Modais móveis têm overlay, título acessível, fecho explícito e gestão de foco Radix.
- Player, mapa e editor são isolados para reduzir JavaScript inicial.
