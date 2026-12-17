# Manual de instalação ILUMI STYLUS+

Aplicação web estática (HTML, CSS e JavaScript puros), pronta para GitHub Pages.

## Estrutura

```
index.html                 telas: início, tutorial, 3D, anel nivelador
css/style.css              visual (paleta do site ILUMI, mobile-first)
js/data.js                 TODO o conteúdo técnico (etapas, peças, fotos)
js/app.js                  navegação, progresso, ampliação, tela cheia, 3D
assets/img/*.svg           desenhos vetoriais extraídos do CDR da embalagem
fonts/ (opcional)          Gotham-Black.woff2 e Gotham-Book.woff2
```

## Publicar no GitHub Pages

1. Envie esta pasta para um repositório.
2. Settings → Pages → Deploy from a branch → `main` / raiz.

## Navegação (links diretos)

`#inicio` · `#4x2` · `#4x4` · `#monobloco` · `#4x2-3` (etapa 3 da 4x2) · `#tresd` · `#anel`

O link `#4x2-3` permite mandar uma etapa específica por WhatsApp.

## Origem das etapas

As etapas vêm dos 3 arquivos CorelDRAW oficiais (4x2 interruptor + tomada,
4x4 saída de fio e 4x2 monobloco). Cada página foi exportada do CorelDRAW em
PNG 300 dpi e recortada quadro a quadro em `assets/img/etapas/`.

## Como editar as etapas

Edite apenas `js/data.js`. Em cada modalidade, troque as etapas `pendente`
pelas etapas reais, na mesma ordem do arquivo oficial. Cada etapa aceita
`titulo`, `texto`, `img`, `alt`, `marcas` (destaques em % da imagem),
`itens` e `fonte`.

Para extrair os desenhos do .cdr: exporte cada etapa como SVG no CorelDRAW
(Arquivo → Exportar → SVG, texto convertido em curvas) e salve em `assets/img/`.

## Fontes

Gotham é uma fonte licenciada. Coloque os arquivos `.woff2` em `fonts/`
(nomes acima) e o site passa a usá-la. Sem eles, usa Montserrat.

## Visualizador 3D

O visualizador oficial (`3d.ilumi.com.br/stylus-mais-lancamento`) aceita
incorporação por iframe. Ele só carrega quando o usuário toca em
"Carregar visualizador 3D" (economiza dados no celular). Sempre há também
o botão "Abrir em nova aba".

## Fotos

As fotos da linha vêm da pasta STYLUS+ do Google Drive (links públicos).
Para não depender do Drive, salve versões leves (.webp, ~600 px) em
`assets/fotos/` e ajuste `FOTOS` em `js/data.js`.

## Publicar no domínio da ILUMI (página ponte)

O visitante pode abrir o manual pelo endereço da ILUMI, não pelo `github.io`. No servidor do site da ILUMI, crie a pasta do manual (por exemplo `manual-stylus-plus`) e coloque nela **só** o arquivo `servidor-ilumi/index.html` deste repositório. Essa "página ponte":

1. busca o `index.html` deste repositório (`raw.githubusercontent.com`, com o GitHub Pages como reserva);
2. troca a si mesma por ele, mantendo o endereço da ILUMI na barra do navegador;
3. carrega CSS, JS e imagens do GitHub Pages (`window.MANUAL_BASE`).

A ponte **não precisa ser trocada de novo**: qualquer commit aqui aparece no site da ILUMI em poucos minutos. Os links de etapa continuam funcionando no novo endereço, por exemplo `.../manual-stylus-plus/#4x2-3`.
