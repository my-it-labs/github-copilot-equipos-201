import { describe, expect, it } from 'vitest';
import { formatEuros } from '../src/format.js';

describe('formatEuros', () => {
  it('formatea un pedido normal', () => {
    expect(formatEuros(13370)).toBe('133,70 €');
  });

  it('formatea cero', () => {
    expect(formatEuros(0)).toBe('0,00 €');
  });

  it('formatea un céntimo', () => {
    expect(formatEuros(1)).toBe('0,01 €');
  });

  it('formatea un importe grande', () => {
    expect(formatEuros(123456789)).toBe('1.234.567,89 €');
  });

  it('formatea un reembolso negativo', () => {
    expect(formatEuros(-13370)).toBe('-133,70 €');
  });
});
