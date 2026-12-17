/* =========================================================================
   ILUMI STYLUS+ — Conteúdo do manual
   -------------------------------------------------------------------------
   TODO o conteúdo técnico fica neste arquivo. Para incluir as etapas de
   montagem, edite apenas o array `steps` de cada modalidade.

   Regras de fidelidade:
   - Cada etapa traz `fonte`: de onde a informação foi tirada.
   - A ordem das etapas segue os arquivos CorelDRAW oficiais. Não reordene.

   Formato de uma etapa:
   {
     titulo:  'Encaixe o módulo',              // curto e objetivo
     texto:   'Uma ou duas frases simples.',
     rotulo:  '1.1',                           // número como no arquivo
     imgs:    [{ src: 'assets/img/etapas/x.webp', alt: '...' }], // quadros em sequência
     extra:   { src, alt, legenda },            // imagem complementar (opcional)
     marcas:  [{ x: 62, y: 40, rotulo: 'Parafuso' }], // destaques em % da imagem
     itens:   ['Lista curta (opcional)'],
     alerta:  true,                            // estilo de segurança (opcional)
     fonte:   'Arquivo 4x2'          // só para controle interno (não aparece)
   }
   ========================================================================= */

/* Endereço dos arquivos. Vazio no GitHub Pages; a página ponte do site da ILUMI
   define window.MANUAL_BASE com o endereço do GitHub Pages. */
const BASE = window.MANUAL_BASE || '';

/* Largura × altura das imagens das etapas (evita a página “pular” enquanto carregam) */
const DIM = {"4x2-aneis-alturas":[608,225],"4x2-e1-a":[686,664],"4x2-e1-b":[639,615],"4x2-e11-a":[701,664],"4x2-e11-b":[465,615],"4x2-e11-c":[639,615],"4x2-e2-a":[674,677],"4x2-e2-b":[958,662],"4x4-aneis-alturas":[608,225],"4x4-e1-a":[678,683],"4x4-e1-b":[639,615],"4x4-e11-a":[813,683],"4x4-e11-b":[466,615],"4x4-e11-c":[639,615],"4x4-e2-a":[677,668],"4x4-e2-b":[1062,634],"monobloco-aneis-alturas":[608,226],"monobloco-e1-a":[691,673],"monobloco-e1-b":[602,615],"monobloco-e11-a":[663,673],"monobloco-e11-b":[466,615],"monobloco-e11-c":[639,615],"monobloco-e2-a":[660,672],"monobloco-e2-b":[945,664]};

const IMG = {
  explodida: BASE + 'assets/img/stylus-explodida.svg',
  anel: BASE + 'assets/img/anel-nivelador.svg'
};

/* Textos documentados na embalagem STYLUS+ (CDR "ilumi_embalagem stylus ... AGO2026") */
const SEGURANCA = {
  rotulo: '!',
  titulo: 'Antes de começar',
  texto: 'Desligue a energia elétrica antes da instalação.',
  itens: [
    'Desligue a energia elétrica antes da instalação.',
    'A instalação deve ser feita por um profissional qualificado, conforme a NBR 5410.',
    'Não utilize o produto se ele estiver visivelmente danificado.'
  ],
  alerta: true,
  fonte: 'Embalagem STYLUS+ (textos Importante, Instalação e Riscos)'
};

/* Etapas extraídas dos arquivos CorelDRAW oficiais de instalação
   (pasta ilumi_manuais_stylus_ARQUIVOS_EM_COREL_17_12_2026).
   Imagens: página exportada do CorelDRAW a 300 dpi e recortada por quadro.
   Os textos são os do arquivo; o da etapa 1.1 foi dividido em itens, sem mudar a ordem. */
const etapas = (id, arquivo) => {
  const im = (n) => `${BASE}assets/img/etapas/${id}-${n}.webp`;
  return [
    {
      rotulo: '1',
      titulo: 'Instalação do módulo',
      texto: 'Posicione a base na caixa de derivação e fixe-o com os parafusos.',
      imgs: [
        { src: im('e1-a'), alt: 'Base sendo posicionada na caixa de derivação, com os parafusos' },
        { src: im('e1-b'), alt: 'Base fixada na caixa de derivação' }
      ],
      fonte: arquivo
    },
    {
      rotulo: '1.1',
      titulo: 'Instalação com anel nivelador',
      tag: 'Se necessário',
      texto: 'Quando a caixa de derivação estiver instalada em uma profundidade maior que a adequada:',
      itens: [
        'Selecione o anel nivelador de acordo com a profundidade da caixa.',
        'Separe o anel selecionado do conjunto.',
        'Apoie-o sobre a caixa de derivação.',
        'Posicione a base sobre o anel.',
        'Fixe o conjunto com os parafusos.'
      ],
      imgs: [
        { src: im('e11-a'), alt: 'Anéis niveladores (em verde) entre a caixa de derivação e a base' },
        { src: im('e11-b'), alt: 'Vista lateral: anéis niveladores apoiados sobre a caixa' },
        { src: im('e11-c'), alt: 'Conjunto fixado sobre os anéis niveladores' }
      ],
      extra: { src: im('aneis-alturas'), alt: 'Alturas dos anéis niveladores: 2 mm, 3 mm, 4 mm, 6 mm e 8 mm', legenda: 'Alturas dos anéis: 2 mm · 3 mm · 4 mm · 6 mm · 8 mm' },
      fonte: arquivo
    },
    {
      rotulo: '2',
      titulo: 'Fixação da placa',
      texto: 'Encaixe a placa na base, conforme indicado na ilustração.',
      imgs: [{ src: im('e2-a'), alt: 'Placa sendo encaixada na base nos pontos indicados' }],
      fonte: arquivo
    },
    {
      rotulo: '↺',
      titulo: 'Retirada da placa',
      texto: 'Para retirar a placa, utilizar uma ferramenta nos entalhes indicados.',
      imgs: [{ src: im('e2-b'), alt: 'Chaves de fenda nos entalhes laterais da placa' }],
      fonte: arquivo
    }
  ];
};

const MODOS = [
  {
    id: '4x2',
    num: '01',
    titulo: 'Instalação 4x2',
    resumo: 'Interruptor + tomada em caixa 4x2.',
    icone: 'cx42',
    capa: BASE + 'assets/img/etapas/4x2-e1-b.webp',
    steps: [SEGURANCA, ...etapas('4x2', 'Arquivo CorelDRAW: ilumi_manual stylus+ 4x2 interr + tom')]
  },
  {
    id: '4x4',
    num: '02',
    titulo: 'Instalação 4x4',
    resumo: 'Saída de fio em caixa 4x4.',
    icone: 'cx44',
    capa: BASE + 'assets/img/etapas/4x4-e1-b.webp',
    steps: [SEGURANCA, ...etapas('4x4', 'Arquivo CorelDRAW: ilumi_manual stylus+ 4x4 saída de fio')]
  },
  {
    id: 'monobloco',
    num: '03',
    titulo: 'Conjunto monobloco',
    resumo: 'Conjunto monobloco em caixa 4x2.',
    icone: 'mono',
    capa: BASE + 'assets/img/etapas/monobloco-e1-b.webp',
    steps: [SEGURANCA, ...etapas('monobloco', 'Arquivo CorelDRAW: ilumi_manual stylus+ 4x2 monobloco')]
  }
];

/* Visualizador 3D oficial. As vistas são as que o próprio visualizador lista. */
const VIEWER = {
  url: 'https://3d.ilumi.com.br/stylus-mais-lancamento',
  vistas: ['Lançamento Stylus +', 'Placa Stylus +', 'Parafusos de Fixação', 'Corpo Tecla + Tomada', 'Anel Nivelador', 'Kit 4 Anel Nivelador']
};

/* Fotos da linha (pasta STYLUS+ no Google Drive, arquivos com link público).
   Para hospedar no GitHub Pages sem depender do Drive, salve as imagens em
   assets/fotos/ e troque `src` pelo caminho local. */
const FOTOS = [
  ['2113', '1QQ-Oah1IoN1s4dekXReubqVewiBG6v0I'],
  ['21143', '168UaVIGgZh7IwgvhILzVyBmN7V8-6jwM'],
  ['2117 / 2122', '183TzjEDU8d4pZaaRqEBWo6U1aDSpxqTH'],
  ['2118 / 2124', '1Q24O7FI085kRm09y7lFUAXCTYqzBJCeb'],
  ['2119 / 2127', '1-mNnWxynm1O1bv4BXqhAL0_jdFLCWA_e'],
  ['21140 / 21141', '1WCJ7xGwB-24OWPl1mVIrMvdUBn63tyQh'],
  ['21200 / 21201 / 21280 / 21281', '1OJEmpcWpvcJ-0_TD2lFzzQ7iUsvUWm5T'],
  ['21210 / 21211', '146ixpZuN7X2ECzNoaCpHmdtTyC7PLADu'],
  ['211200 / 211210', '1OowjqqZy7nnkCJaqGhek928rE_NQEQah'],
  ['211201 / 211211', '10rYqOSBqofIFd_gzeA7MOU9LizcuTq58']
].map(([ref, id]) => ({ ref, src: `https://lh3.googleusercontent.com/d/${id}=w600` }));
