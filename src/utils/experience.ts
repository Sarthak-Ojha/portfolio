export function getYearsOfExperience(startDateString = '2024-01-01'): number {
  const start = new Date(startDateString);
  const now = new Date();

  let years = now.getFullYear() - start.getFullYear();
  const monthDiff = now.getMonth() - start.getMonth();

  // Subtract 1 year if the anniversary month/day hasn't occurred yet this year
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < start.getDate())) {
    years--;
  }

  return Math.max(0, years);
}
