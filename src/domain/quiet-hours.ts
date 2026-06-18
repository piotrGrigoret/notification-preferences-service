import { DateTime } from 'luxon';
import type { QuietHours } from './types';

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);

  return hours * 60 + minutes;
}

export function isWithinQuietHours(
  utcDateTime: string,
  timezone: string,
  quietHours: QuietHours,
): boolean {
  const localTime = DateTime
    .fromISO(utcDateTime, { zone: 'utc' })
    .setZone(timezone);

  const currentMinutes =
    localTime.hour * 60 +
    localTime.minute;

  const startMinutes =
    toMinutes(quietHours.start);

  const endMinutes =
    toMinutes(quietHours.end);

  if (startMinutes < endMinutes) {
    return (
      currentMinutes >= startMinutes &&
      currentMinutes < endMinutes
    );
  }

  return (
    currentMinutes >= startMinutes ||
    currentMinutes < endMinutes
  );
}