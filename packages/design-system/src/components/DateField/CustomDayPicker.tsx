import CustomDayPickerCaption from './CustomDayPickerCaption';
import { DayPicker, DayPickerSingleProps, defaultDateLib } from 'react-day-picker';
import type { DateLib } from 'react-day-picker';
import { ArrowsStackedIcon } from '../Icons';
import { t, getLocale } from '../i18n';
import { CustomDayPickerDayContent } from './CustomDayPickerDayContent';

/**
 * Returns the short month name for the month dropdown, in the picker's locale.
 */
export function formatMonthDropdown(month: Date, dateLib: DateLib = defaultDateLib) {
  return dateLib.format(month, 'LLL');
}

type CustomDayPickerProps = Pick<
  DayPickerSingleProps,
  | 'selected'
  | 'onSelect'
  | 'required'
  | 'defaultMonth'
  | 'fromDate'
  | 'fromMonth'
  | 'fromYear'
  | 'toDate'
  | 'toMonth'
  | 'toYear'
>;

export function CustomDayPicker(props: CustomDayPickerProps) {
  return (
    <DayPicker
      locale={getLocale()}
      mode="single"
      footer={
        <span className="ds-u-visibility--screen-reader">
          {t('singleInputDateField.arrowKeyInstructions')}
        </span>
      }
      captionLayout="dropdown"
      components={{
        Caption: CustomDayPickerCaption,
        IconDropdown: ArrowsStackedIcon,
        DayContent: CustomDayPickerDayContent,
      }}
      formatters={{ formatMonthDropdown }}
      {...props}
    />
  );
}

export default CustomDayPicker;
