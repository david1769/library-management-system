const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const dueTime = dueDate.getTime();
  const returnedTime = returnDate.getTime();
  if (!Number.isFinite(dueTime) || !Number.isFinite(returnedTime)) {
    throw new RangeError('dueDate and returnDate must be valid dates');
  }
  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
    throw new RangeError('ratePerDay must be a non-negative number');
  }

  const millisecondsLate = returnedTime - dueTime;
  if (millisecondsLate <= 0) {
    return 0;
  }

  const lateDays = Math.ceil(millisecondsLate / MILLISECONDS_PER_DAY);
  return lateDays * ratePerDay;
}
