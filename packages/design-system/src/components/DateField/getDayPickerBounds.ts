import { endOfMonth, startOfDay, startOfMonth } from 'date-fns';
import type { Matcher } from 'react-day-picker';
import type { BaseSingleInputDateFieldProps } from './SingleInputDateField';

export type DayPickerBoundaryProps = Pick<
  BaseSingleInputDateFieldProps,
  'fromDate' | 'fromMonth' | 'fromYear' | 'toDate' | 'toMonth' | 'toYear'
>;

export interface DayPickerBounds {
  startMonth?: Date;
  endMonth?: Date;
  disabled: Matcher[];
}

/**
 * Returns the first and last selectable days, taking a month prop over a year
 * prop and a year prop over a date prop, with the matchers that disable every
 * day outside them.
 */
export function getDayPickerBounds({
  fromDate,
  fromMonth,
  fromYear,
  toDate,
  toMonth,
  toYear,
}: DayPickerBoundaryProps): DayPickerBounds {
  let start: Date | undefined;
  if (fromMonth) {
    start = startOfMonth(fromMonth);
  } else if (typeof fromYear === 'number' && Number.isInteger(fromYear)) {
    start = new Date(fromYear, 0, 1);
  } else if (fromDate) {
    start = startOfDay(fromDate);
  }

  let end: Date | undefined;
  if (toMonth) {
    end = startOfDay(endOfMonth(toMonth));
  } else if (typeof toYear === 'number' && Number.isInteger(toYear)) {
    end = new Date(toYear, 11, 31);
  } else if (toDate) {
    end = startOfDay(toDate);
  }

  const disabled: Matcher[] = [];
  if (start) disabled.push({ before: start });
  if (end) disabled.push({ after: end });

  return { startMonth: start, endMonth: end, disabled };
}
