import { render, screen } from '@testing-library/react';
import { DateLib } from 'react-day-picker';
import { enUS } from 'date-fns/locale/en-US';
import { es } from 'date-fns/locale/es';
import CustomDayPicker, { formatMonthDropdown } from './CustomDayPicker';
import { setLanguage } from '../i18n';

const defaultProps = {
  defaultMonth: new Date(2000, 0, 1),
};

function renderCustomDayPicker(customProps = {}) {
  return render(<CustomDayPicker {...defaultProps} {...customProps} />);
}

describe('CustomDayPicker', function () {
  afterEach(() => {
    setLanguage('en');
  });

  it('shows short month names in the month select in Spanish', () => {
    setLanguage('es');
    renderCustomDayPicker();
    expect(screen.getByRole('combobox', { name: /month/i })).toHaveDisplayValue('ene');
  });

  describe('formatMonthDropdown', () => {
    const month = new Date(2000, 0, 1);

    it('returns the short month name in Spanish', () => {
      expect(formatMonthDropdown(month, new DateLib({ locale: es }))).toBe('ene');
    });

    it('returns the short month name in English', () => {
      expect(formatMonthDropdown(month, new DateLib({ locale: enUS }))).toBe('Jan');
    });
  });
});
