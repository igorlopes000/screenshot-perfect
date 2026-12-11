export type MediaRow = { tool: string; delivery: string; inventory: string };
export type SlideData = { title: string; subtitle?: string; eyebrow?: string; kind: 'cover' | 'timeline' | 'journey' | 'media' | 'stats' | 'quote' | 'investment' | 'results' | 'closing'; rows?: MediaRow[]; stats?: { value: string; label: string }[] };

export const easterRows: MediaRow[] = [
  { tool: 'Pop Up de Abertura', delivery: '2 slots', inventory: '100%' },
  { tool: 'Banner Home', delivery: '3 slots', inventory: '25%' },
  { tool: 'Banner Compas', delivery: '3 slots', inventory: '25%' },
  { tool: 'Banner Pós Compras', delivery: '1 slot', inventory: '100%' },
  { tool: 'Banner Cross Selling', delivery: '20 produtos', inventory: '—' },
  { tool: 'Banner Carrinho', delivery: '20 produtos', inventory: '—' },
  { tool: 'Telas', delivery: '3 slots', inventory: '25%' },
];
export const preEasterRows: MediaRow[] = [
  { tool: 'Pop Up de Abertura', delivery: '1 slot', inventory: '50%' },
  { tool: 'Banner Home', delivery: '2 slots', inventory: '16%' },
  { tool: 'Banner Compas', delivery: '2 slots', inventory: '16%' },
  { tool: 'Banner Pós Compras', delivery: '1 slot', inventory: '100%' },
  { tool: 'Banner Cross Selling', delivery: '10 produtos', inventory: '—' },
  { tool: 'Banner Carrinho', delivery: '10 produtos', inventory: '—' },
  { tool: 'Telas', delivery: '2 slots', inventory: '16%' },
];
export const investments = [
  { label: 'Páscoa', value: 'R$ 200.000,00', required: true },
  { label: 'Pré-Páscoa', value: 'R$ 100.000,00', required: false },
  { label: 'Lojas Emblemáticas', value: 'R$ 70.000,00', required: false },
  { label: 'Sampling', value: 'R$ 30.000,00 + samplings', required: false },
];
export const timeline = [
  { label: 'Pré-Páscoa', dates: '01 a 21/03/2027', description: 'Presença ao longo de três semanas', days: 21 },
  { label: 'Páscoa', dates: '22 a 28/03/2027', description: 'Mídia intensificada na semana da celebração', days: 7 },
];
export const slides: SlideData[] = [
  { kind: 'cover', title: 'Páscoa Lacta 2027', subtitle: 'Uma celebração mais perto de quem importa. — Igor' },
  { kind: 'timeline', title: 'Uma Páscoa que começa antes', subtitle: 'Da descoberta à semana da celebração.' },
  { kind: 'journey', title: 'A Páscoa mora perto', subtitle: 'O Market4U coloca o chocolate no caminho do shopper, da entrada no app ao momento da compra.' },
  { kind: 'media', title: 'Páscoa', subtitle: '22 a 28 de março de 2027', rows: easterRows },
  { kind: 'media', title: 'Pré-Páscoa', subtitle: '01 a 21 de março de 2027', rows: preEasterRows },
  { kind: 'stats', eyebrow: 'Lojas Emblemáticas', title: 'A Invasão Física', subtitle: '5 lojas emblemáticas transformadas em território oficial da Páscoa da Lacta.', stats: [{ value: '5', label: 'Lojas emblemáticas' }, { value: '360°', label: 'Ambientação imersiva' }, { value: '∞', label: 'Pontos instagramáveis' }] },
  { kind: 'stats', eyebrow: 'Sampling', title: 'Amplificação Humana', subtitle: 'O ciclo se fecha com presença humana: sampling e promoter no ponto de experiência.', stats: [{ value: '40', label: 'Ativações' }, { value: '10', label: 'PDX' }, { value: 'Sampling', label: '+ promoter' }] },
  { kind: 'quote', title: 'Abriu um Lacta, a Páscoa ficou mais perto.' },
  { kind: 'investment', title: 'Investimento', subtitle: 'Uma proposta em quatro módulos.' },
  { kind: 'results', title: 'Expectativa de resultados Mondelez', stats: [{ value: 'R$ 2,6 milhões', label: 'GMV' }, { value: '300.000', label: 'Transações' }, { value: '150.000', label: 'Clientes distintos' }, { value: '31%', label: 'Market share em valor' }] },
  { kind: 'closing', title: 'A Páscoa mora perto. Abriu um Lacta, celebrou.' },
];
export function clampSlide(index: number) { return Math.max(0, Math.min(slides.length - 1, index)); }