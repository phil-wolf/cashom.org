import { describe, expect, it } from 'vitest';
import { cashomFaq } from '../data/cashomFaq';
import {
  CASHOM_BOULDER_TRAINING,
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
  it('describes Boulder as a retreat on March 19–21, 2027', () => {
    expect(CASHOM_BOULDER_TRAINING).toContain('Boulder retreat, March 19–21, 2027');
    expect(CASHOM_BOULDER_TRAINING).not.toContain('4-day');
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
describe('CashoM FAQ', () => {
  const items = cashomFaq.flatMap((group) => group.items);
  const find = (question: string) => items.find((item) => item.question === question);

  it('lists the same payment options as the shared tuition data', () => {
    const faq = find('How much does the Initiation cost?');
    expect(faq?.answer).toContain(getCourse('cashom-level-1')?.price);
    expect(faq?.list).toEqual([
      'Pay in full: $6,000 at acceptance',
      'Two payments over 2 months: $3,100 each',
      'Four payments over 4 months: $1,600 each',
    ]);
  });

  it('meets every other Wednesday at 12pm Mountain Time', () => {
    expect(find('How often do we meet?')?.answer).toContain('Every other Wednesday at 12pm Mountain Time');
    expect(getCourse('cashom-level-1')?.format).toContain('every other Wednesday, 12pm Mountain Time');
  });

  it('charges $1,600 for each in-person training event', () => {
    expect(find('Is there an in-person component?')?.answer).toContain(
      'The in-person training fee is $1,600 for each event, separate from tuition.',
    );
  });
});
