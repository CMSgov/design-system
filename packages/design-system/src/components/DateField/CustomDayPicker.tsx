import { DayPicker, defaultDateLib } from 'react-day-picker';
import type { DateLib } from 'react-day-picker';
import { t, getLocale } from '../i18n';
import { getDayPickerBounds } from './getDayPickerBounds';
import type { DayPickerBoundaryProps } from './getDayPickerBounds';
import type { BaseSingleInputDateFieldProps } from './SingleInputDateField';

/**
 * Returns the short month name for the month dropdown, in the picker's locale.
 */
export function formatMonthDropdown(month: Date, dateLib: DateLib = defaultDateLib) {
  return dateLib.format(month, 'LLL');
}

interface CustomDayPickerProps
  extends DayPickerBoundaryProps,
    Pick<BaseSingleInputDateFieldProps, 'defaultMonth'> {
  selected?: Date;
  onSelect: (date?: Date) => void;
}

export function CustomDayPicker({
  selected,
  onSelect,
  defaultMonth,
  ...boundaryProps
}: CustomDayPickerProps) {
  const { startMonth, endMonth, disabled } = getDayPickerBounds(boundaryProps);
  return (
    <DayPicker
      locale={getLocale()}
      mode="single"
      required
      selected={selected}
      onSelect={onSelect}
      defaultMonth={defaultMonth}
      startMonth={startMonth}
      endMonth={endMonth}
      disabled={disabled}
      footer={
        <span className="ds-u-visibility--screen-reader">
          {t('singleInputDateField.arrowKeyInstructions')}
        </span>
      }
      captionLayout="dropdown"
      formatters={{ formatMonthDropdown }}
      labels={{
        labelPrevious: () => t('singleInputDateField.labelPrevious'),
        labelNext: () => t('singleInputDateField.labelNext'),
        labelMonthDropdown: () => t('singleInputDateField.labelMonthDropdown'),
        labelYearDropdown: () => t('singleInputDateField.labelYearDropdown'),
      }}
    />
  );
}

export default CustomDayPicker;
