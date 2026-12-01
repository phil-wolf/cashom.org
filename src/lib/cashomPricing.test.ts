import { describe, expect, it } from 'vitest';
import {
  CASHOM_PRICING,
  CASHOM_TRAINING,
  CASHOM_VEGAS_TRAINING,
  getCourse,
} from '../data/courses';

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

describe('CashoM in-person training', () => {
  it('has four days of Boulder training', () => {
    expect(CASHOM_TRAINING.boulderDays).toBe(4);
  });

  it('has two days of Las Vegas training', () => {
    expect(CASHOM_TRAINING.lasVegasDays).toBe(2);
  });

  it('prices the Las Vegas training separately from tuition, in December 2027', () => {
    expect(CASHOM_VEGAS_TRAINING).toContain('December 2027');
    expect(CASHOM_VEGAS_TRAINING).toContain('additional cost, not included in tuition');
    expect(getCourse('cashom-level-1')?.format).toContain('2-day training in Las Vegas in December 2027');
  });
});