/**
 * Time utilities for sextafeirachegou.com.br
 * All functions use America/Sao_Paulo timezone (UTC-3, no DST since 2019)
 */

const SAO_PAULO_TIMEZONE = 'America/Sao_Paulo';
const FRIDAY = 5; // JavaScript: Sun=0, Mon=1, ..., Fri=5, Sat=6

export interface TimeToFriday {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Get the current weekday (0-6) in Sao Paulo timezone
 */
function getWeekdayInSaoPaulo(date: Date = new Date()): number {
  const saoPauloDateString = date.toLocaleString('en-US', {
    timeZone: SAO_PAULO_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  // Parse the string back to get the date in Sao Paulo timezone
  // This gives us a Date object representing the Sao Paulo time
  const localDate = new Date(saoPauloDateString);
  return localDate.getDay();
}

/**
 * Check if today is Friday in Sao Paulo timezone
 */
export function isFriday(date: Date = new Date()): boolean {
  return getWeekdayInSaoPaulo(date) === FRIDAY;
}

/**
 * Get number of days until next Friday (0 if today is Friday)
 */
export function getDaysUntilFriday(date: Date = new Date()): number {
  const currentWeekday = getWeekdayInSaoPaulo(date);

  if (currentWeekday === FRIDAY) {
    return 0;
  }

  // Calculate days until Friday
  // If today is Saturday (6), next Friday is 6 days away
  // If today is Sunday (0), next Friday is 5 days away
  // If today is Monday (1), next Friday is 4 days away
  // etc.
  const daysUntil = (FRIDAY - currentWeekday + 7) % 7;
  return daysUntil === 0 ? 7 : daysUntil;
}

/**
 * Get the Date object for next Friday at 00:00 Sao Paulo time
 * Returns the date in UTC (which will be 03:00 UTC for midnight Sao Paulo)
 */
export function getNextFriday(date: Date = new Date()): Date {
  const daysUntil = getDaysUntilFriday(date);

  // Get the current date in Sao Paulo timezone
  const saoPauloDateString = date.toLocaleString('en-US', {
    timeZone: SAO_PAULO_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour12: false,
  });

  // Parse to get date components
  const [month, day, year] = saoPauloDateString
    .split(/[\s,/]+/)
    .filter(Boolean);

  // Create date for midnight Sao Paulo on target day
  // We need to create a date that represents midnight in Sao Paulo
  // Since Sao Paulo is UTC-3, midnight Sao Paulo = 03:00 UTC
  const targetDate = new Date(`${year}-${month}-${day}T00:00:00`);
  targetDate.setDate(targetDate.getDate() + daysUntil);

  // Convert to UTC by adding 3 hours (Sao Paulo offset)
  const utcDate = new Date(
    Date.UTC(
      targetDate.getFullYear(),
      targetDate.getMonth(),
      targetDate.getDate(),
      3, // 00:00 Sao Paulo = 03:00 UTC
      0,
      0,
      0,
    ),
  );

  return utcDate;
}

/**
 * Calculate time remaining until next Friday 00:00 Sao Paulo time
 * Returns all zeros if today is Friday
 */
export function calculateTimeToFriday(date: Date = new Date()): TimeToFriday {
  if (isFriday(date)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const nextFriday = getNextFriday(date);
  const diffMs = nextFriday.getTime() - date.getTime();

  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  return {
    days,
    hours: hours % 24,
    minutes: minutes % 60,
    seconds: seconds % 60,
  };
}
