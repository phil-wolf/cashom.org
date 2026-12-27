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

  it('prices the Certified Steward of Cannabis at $599', () => {
    expect(getCourse('certified-steward-of-cannabis')?.price).toBe('$599');
  });

  it('values the combined Server and Steward courses at $748', () => {
    const cashom = getCourse('cashom-level-1');
    expect(cashom?.receive).toContain(
      'The Certified Server and Certified Steward courses ($748 value), included in the foundation term',
    );
    expect(cashom?.cardReceive).toContain(
      'The Certified Server and Certified Steward courses ($748 value)',
    );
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

  it('prices the Las Vegas training separately from tuition, on November 28–29, 2027', () => {
    expect(CASHOM_VEGAS_TRAINING).toContain('November 28–29, 2027');
    expect(CASHOM_VEGAS_TRAINING).toContain('additional cost, not included in tuition');
    expect(getCourse('cashom-level-1')?.format).toContain('2-day training in Las Vegas, November 28–29, 2027');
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

  it('prices Boulder at $1,200 and Las Vegas at $800, separate from tuition', () => {
    const answer = find('Is there an in-person component?')?.answer;
    expect(answer).toContain(
      'The Boulder retreat is $1,200 and the Las Vegas training is $800, both separate from tuition.',
    );
    expect(answer).not.toContain('Each training is $1,600');
  });
});
