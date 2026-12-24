[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · [Français](email-builder.fr.md) · **Português** · [Italiano](email-builder.it.md) · [Türkçe](email-builder.tr.md) · [Bahasa Indonesia](email-builder.id.md) · [हिन्दी](email-builder.hi.md) · [日本語](email-builder.ja.md) · [한국어](email-builder.ko.md) · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · [简体中文](email-builder.zh.md)

<a id="email-designer-drag--drop"></a>
# Editor de e-mail (arrastar e soltar)

> 60 modelos prontos em alemão estão na **galeria de modelos**; testes A/B, segmentos e entregabilidade estão descritos em [E-mail marketing](email-marketing.md).

Crie e-mails como no GoHighLevel: arraste blocos para a tela à esquerda, ajuste-os à direita e pronto. O editor está disponível em

- **Campanhas** → abrir uma campanha → *Conteúdo* → **Criar com o editor de e-mail**,
- **Campanhas → Modelos** → modelo (e-mail) → **Criar com o editor de e-mail**,
- **Automações** → etapa **Enviar e-mail** → **Criar com o editor de e-mail**.

No [modo simples](theming.md#einfach-modus), alinhamento, espaçamento, cores e tamanho da fonte de um bloco (no botão também cores, cantos e largura total, na imagem a largura), o fundo e o espaçamento de uma seção e a aparência do e-mail inteiro ficam em **Aparência** – aberta assim que algo difere do padrão.

E-mails em texto simples ou HTML continuam funcionando como antes; *Escrever como texto* desfaz um design. Você não precisa de credenciais – os e-mails saem pelo método de envio configurado em **Configurações → E-mail e SMS** (sem SMTP, os e-mails apenas são salvos).

<a id="using-the-designer"></a>
## Usar o editor

| Área | O que você tem |
| --- | --- |
| Esquerda: blocos | **Layout** (uma seção com 1, 2 ou 3 colunas), **Conteúdo**: título, texto, imagem, botão, divisor, espaçador, redes sociais, vídeo, HTML, rodapé. Arraste-os (ou toque = inserir após a seleção). **Minhas seções**: seções salvas e reutilizáveis. **Modelos**: 6 modelos iniciais (newsletter, oferta, convite para evento, pedido de avaliação, boas-vindas, carta simples). |
| Meio: tela | Mova blocos (também entre colunas e seções), arraste seções pela alça; barra de ferramentas em um bloco/seção: subir, descer, duplicar, excluir. |
| Direita: ajustes | Para cada bloco, conteúdo e aparência (espaçamento, alinhamento, cores, tamanho da fonte); para cada seção, a divisão de colunas (50/50, 33/67, 67/33, 33/33/33), o fundo e o espaçamento interno. Sem seleção: largura (padrão 600 px), fundo, cor do conteúdo, fonte, cor do texto e dos links, texto de pré-visualização (preheader) e a verificação (erros/dicas). **Inserir variável** coloca `{{contact.first_name}}` e afins no cursor. |
| Topo | Assunto, desfazer/refazer (Ctrl+Z / Ctrl+Y), computador/celular, **Pré-visualização** (com dados de exemplo “Max Mustermann”), **Texto** (a versão em texto), **Teste** (e-mail de teste para um endereço, assunto com `[TEST]`), Salvar, ✕ ou Esc fecha. Del exclui o bloco selecionado. |

Os blocos de texto aceitam **negrito** (`**negrito**`), *itálico* (`*itálico*`), links (`[texto](https://…)`) e listas (linhas que começam com `- ` ou `1. `) – a barra de ferramentas os insere. As imagens vêm dos uploads (ou por endereço); os blocos de vídeo mostram uma miniatura (automática para YouTube) que leva ao vídeo.

**Rodapé:** nome da empresa, endereço (padrão `{{location.address}}` de *Configurações → Empresa*), texto de aviso, link de cancelamento de inscrição e um **link de preferências** opcional (o texto fica a seu critério; sem entrada própria, o envio acrescenta “Einstellungen” (configurações) ao lado de “Abmelden” (cancelar inscrição) enquanto a [central de preferências](consent.md) estiver vinculada). **Em campanhas o rodapé é obrigatório** – sem rodapé ou sem endereço, o envio não começa. Se ele faltar em modelos ou e-mails de automação, um rodapé pequeno com empresa, endereço e link de cancelamento é acrescentado automaticamente.

<a id="what-happens-when-you-save"></a>
## O que acontece ao salvar

O design é salvo como JSON (`design`) junto com o texto. O **servidor** o transforma em

- o HTML final (`body`, `is_html = 1`): layout em tabelas com estilos inline, botões para Outlook (VML), colunas empilhadas no celular, indicações para modo escuro, textos alternativos, texto com escape, apenas links `http(s)`, `mailto:` e `tel:`, blocos HTML sem scripts/formulários/iframes,
- a versão em texto (`body_text`), criada a partir do design (links como “texto (endereço)”, botões como “rótulo: endereço”).

Os marcadores permanecem no HTML e só são substituídos por destinatário no envio (os valores são seguros para HTML). O link pessoal de cancelamento de inscrição fica no HTML salvo como `%%unsubscribe_url%%` e é preenchido no envio; no texto você mesmo pode vinculá-lo com `{{unsubscribe_url}}`. O rastreamento de aberturas/cliques e os links de gatilho funcionam como em todos os outros e-mails.

Como o servidor renderiza, a API, o MCP e as automações sempre enviam o HTML final – eles não precisam saber nada sobre designs.

## API

Campos em `POST /api/templates`, `PATCH /api/templates/:id`, `POST /api/campaigns`, `PATCH /api/campaigns/:id` e nas etapas de automação `send_email` (em `steps`):

```json
{
  "name": "Herbst-News",
  "subject": "Neuigkeiten von {{location.name}}",
  "design": {
    "settings": { "width": 600, "background": "#f3f4f6", "contentBackground": "#ffffff", "fontFamily": "Arial, Helvetica, sans-serif",
                  "textColor": "#1f2937", "linkColor": "#2563eb", "fontSize": 16, "preheader": "Kurz vorab …" },
    "sections": [
      { "widths": [50, 50], "style": { "background": "", "paddingY": 0, "paddingX": 0 },
        "columns": [
          { "blocks": [ { "type": "heading", "props": { "text": "Hallo {{contact.first_name|du}}", "level": 1 } } ] },
          { "blocks": [ { "type": "button", "props": { "label": "Ansehen", "href": "https://example.com" }, "style": { "align": "center" } } ] }
        ] },
      { "columns": [ { "blocks": [ { "type": "footer" } ] } ] }
    ]
  }
}
```

- Tipos de bloco: `heading` (`text`, `level` 1–3), `text` (`text`), `image` (`src`, `alt`, `href`, `width`), `button` (`label`, `href`, `background`, `textColor`, `radius`, `fullWidth`), `divider` (`color`, `thickness`, `width` %), `spacer` (`height`), `social` (`variant: icons|text`, `items: [{network, url}]`, redes: facebook, instagram, linkedin, x, youtube, tiktok, whatsapp, website, email), `video` (`url`, `thumbnail`, `caption`, `alt`), `html` (`html`), `footer` (`company`, `address`, `text`, `unsubscribeLabel`). `style` por bloco: `paddingY`, `paddingX`, `align`, `color`, `background`, `fontSize`.
- Valores ausentes recebem padrões, as cores precisam ser `#rgb`/`#rrggbb`, os números são limitados ao intervalo permitido; tipos de bloco desconhecidos → 400.
- A resposta contém `design` (limpo), `body` (HTML) e `body_text`. `design: null` volta para um e-mail simples; um novo `body` sem `design` também descarta o design.
- `GET /api/templates/:id` retorna um modelo incluindo o design.

Em torno do editor:

| Endpoint | Finalidade |
| --- | --- |
| `GET /api/email-builder/starters` | Modelos iniciais `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML, texto e a verificação `issues: [{level: error\|warning, text}]`, sem salvar |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | E-mail de teste (marcadores preenchidos com dados de exemplo ou do contato, no máximo 20 por 10 minutos) |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | Seções salvas `{name, section}` |

MCP: `ghl_list_email_templates` (modelos + modelos iniciais) e `ghl_save_email_template` (`name`, `subject`, `body` ou `design` ou `starter`).

Permissões: tudo em *Campanhas e modelos*; modelos iniciais e seções podem ser lidos por todos os logins da subconta (inclusive o editor de automações).
