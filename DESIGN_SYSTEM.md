# Participa+ Design System

## Princípios

O sistema visual privilegia serviço público, clareza e confiança. A cor e a animação comunicam estado; nunca são a única forma de transmitir informação. O foco visível, a ordem semântica e os controlos com pelo menos 40 px garantem navegação por teclado e toque.

## Tokens

| Token | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| `background` | `#f8fafc` | `#0d131c` | Fundo da aplicação |
| `card` | `#ffffff` | `#141c26` | Superfícies de conteúdo |
| `primary` | azul `#0d66c2` | azul `#34a8ed` | Navegação, links e ações |
| `accent` | verde `#78c618` | verde `#91d936` | Ação cívica e sucesso |
| `destructive` | vermelho `#dc3f3a` | vermelho `#ee665f` | Erro e remoção |
| `muted` | cinza `#edf1f5` | cinza `#1f2935` | Fundos secundários |

Tipografia: Inter para interface e Poppins para títulos, com alternativas de sistema. Escala base de 16 px; textos operacionais nunca descem abaixo de 12 px. O espaçamento usa múltiplos de 4 px, com ritmo principal de 8, 12, 16, 24, 32, 48 e 64 px. O raio máximo regular é 8 px.

## Estados

- `default`: contraste neutro e superfície estável.
- `hover`: mudança de cor/borda sem alterar dimensões.
- `focus-visible`: anel de 2 px com afastamento de 2 px.
- `loading`: controlo bloqueado, rótulo presente e indicador animado.
- `success`: confirmação persistente perto da ação.
- `error`: mensagem descritiva associada ao campo ou região.
- `empty`: causa, próximo passo e ação opcional.
- `disabled`: opacidade reduzida e interação removida.

Animações duram 180-420 ms e são anuladas por `prefers-reduced-motion`.
