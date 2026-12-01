import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-01T10:00:00.000Z');

  it('returns no fine for an on-time return', () => {
    expect(calculateFine(dueDate, dueDate, 10)).toBe(0);
  });

  it('charges for each late day, rounding a partial day up', () => {
    const returnDate = new Date('2026-12-03T11:00:00.000Z');
    expect(calculateFine(dueDate, returnDate, 10)).toBe(30);
  });
});
