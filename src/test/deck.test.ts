import { describe, expect, it } from 'vitest';
import { clampSlide, easterRows, investments, preEasterRows, slides, timeline } from '@/lib/deck';

describe('Approved commercial proposal', () => {
  it('contains exactly 11 slides', () => { expect(slides).toHaveLength(11); });
  it('preserves all seven Easter deliveries and inventory values', () => {
    expect(easterRows.map(r => [r.tool, r.delivery, r.inventory])).toEqual([
      ['Pop Up de Abertura', '2 slots', '100%'], ['Banner Home', '3 slots', '25%'],
      ['Banner Compas', '3 slots', '25%'], ['Banner Pós Compras', '1 slot', '100%'],
      ['Banner Cross Selling', '20 produtos', '—'], ['Banner Carrinho', '20 produtos', '—'], ['Telas', '3 slots', '25%'],
    ]);
  });
  it('preserves all seven pre-Easter deliveries and inventory values', () => {
    expect(preEasterRows.map(r => [r.tool, r.delivery, r.inventory])).toEqual([
      ['Pop Up de Abertura', '1 slot', '50%'], ['Banner Home', '2 slots', '16%'],
      ['Banner Compas', '2 slots', '16%'], ['Banner Pós Compras', '1 slot', '100%'],
      ['Banner Cross Selling', '10 produtos', '—'], ['Banner Carrinho', '10 produtos', '—'], ['Telas', '2 slots', '16%'],
    ]);
  });
  it('preserves the two campaign date ranges and their actual duration ratio', () => {
    expect(timeline.map(t => [t.dates, t.days])).toEqual([['01 a 21/03/2027', 21], ['22 a 28/03/2027', 7]]);
  });
  it('keeps exactly the three emblematic-store deliverables', () => {
    expect(slides[5]?.stats).toEqual([{ value: '5', label: 'Lojas emblemáticas' }, { value: '360°', label: 'Ambientação imersiva' }, { value: '∞', label: 'Pontos instagramáveis' }]);
  });
  it('keeps exactly the three sampling deliverables', () => {
    expect(slides[6]?.stats).toEqual([{ value: '40', label: 'Ativações' }, { value: '10', label: 'PDX' }, { value: 'Sampling', label: '+ promoter' }]);
  });
  it('marks only Easter as required', () => { expect(investments.filter(i => i.required).map(i => i.label)).toEqual(['Páscoa']); });
  it('preserves all investment values including additional samplings', () => {
    expect(investments.map(i => i.value)).toEqual(['R$ 200.000,00', 'R$ 100.000,00', 'R$ 70.000,00', 'R$ 30.000,00 + samplings']);
  });
  it('preserves all four expected metrics', () => {
    expect(slides[9]?.stats).toEqual([{ value: 'R$ 2,6 milhões', label: 'GMV' }, { value: '300.000', label: 'Transações' }, { value: '150.000', label: 'Clientes distintos' }, { value: '31%', label: 'Market share em valor' }]);
  });
  it('keeps navigation inside slides 1 through 11', () => { expect(clampSlide(-1)).toBe(0); expect(clampSlide(11)).toBe(10); expect(clampSlide(5)).toBe(5); });
});