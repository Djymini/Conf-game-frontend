export function generateNextMonths(
  count: number,
): { id: string; name: string; month: number; year: number }[] {
  const months = [];
  const date = new Date();

  for (let i = 0; i < count; i++) {
    const monthName = new Intl.DateTimeFormat("fr-FR", {
      month: "long",
    }).format(date);
    months.push({
      id: `${date.getFullYear()}-${date.getMonth()}`,
      name: monthName.charAt(0).toUpperCase() + monthName.slice(1),
      month: date.getMonth(),
      year: date.getFullYear(),
    });
    date.setMonth(date.getMonth() + 1);
  }
  return months;
}
