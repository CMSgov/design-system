import CustomDayPickerCaption from './CustomDayPickerCaption';
import { format } from 'date-fns';
import { DayPicker, DayPickerSingleProps } from 'react-day-picker';
import { ArrowsStackedIcon } from '../Icons';
import { t, getLocale } from '../i18n';
import type { Locale } from 'date-fns';
import { CustomDayPickerDayContent } from './CustomDayPickerDayContent';

/**
 * The default formatter for the Month caption.
 */
export function formatMonthCaption(month: Date, options?: { locale?: Locale }) {
  return format(month, 'LLL', options);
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
      formatters={{ formatMonthCaption }}
      labels={{
        labelPrevious: () => t('singleInputDateField.labelPrevious'),
        labelNext: () => t('singleInputDateField.labelNext'),
        labelMonthDropdown: () => t('singleInputDateField.labelMonthDropdown'),
        labelYearDropdown: () => t('singleInputDateField.labelYearDropdown'),
      }}
      {...props}
    />
  );
}

export default CustomDayPicker;
