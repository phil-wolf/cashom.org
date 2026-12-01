import { describe, expect, it } from 'vitest';
import { CASHOM_PRICING, getCourse } from '../data/courses';

describe('CashoM pricing', () => {
  it('sets tuition to $6,000', () => {
    expect(CASHOM_PRICING.tuition).toBe(6000);
    expect(getCourse('cashom-level-1')?.price).toBe('$6,000');
  });

  it('charges for the retreat separately from tuition', () => {
    expect(CASHOM_PRICING.retreatIncluded).toBe(false);
  });

  it('offers pay in full, two payments, and four payments', () => {
    expect(getCourse('cashom-level-1')?.paymentOptions).toEqual([
      { label: 'Pay in full', value: '$6,000 at acceptance' },
      { label: 'Two payments', value: '$3,100 each' },
      { label: 'Four payments', value: '$1,600 each' },
    ]);
  });
});