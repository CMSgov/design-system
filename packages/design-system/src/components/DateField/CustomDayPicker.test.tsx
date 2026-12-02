import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DateLib } from 'react-day-picker';
import { enUS } from 'date-fns/locale/en-US';
import { es } from 'date-fns/locale/es';
import CustomDayPicker, { formatMonthDropdown } from './CustomDayPicker';
import { setLanguage } from '../i18n';

const defaultProps = {
  defaultMonth: new Date(2000, 0, 1),
  onSelect: jest.fn(),
};

function renderCustomDayPicker(customProps = {}) {
  return {
    user: userEvent.setup(),
    ...render(<CustomDayPicker {...defaultProps} {...customProps} />),
  };
}

function getDay(container: HTMLElement, isoDate: string) {
  return container.querySelector(`td[data-day="${isoDate}"]`) as HTMLElement;
}

describe('CustomDayPicker', function () {
  afterEach(() => {
    setLanguage('en');
    jest.clearAllMocks();
  });

  it('calls onSelect with the clicked day', async () => {
    const { container, user } = renderCustomDayPicker();
    const dayButton = within(getDay(container, '2000-01-19')).getByRole('button');
    await user.click(dayButton);
    expect(defaultProps.onSelect.mock.calls[0][0]).toEqual(new Date(2000, 0, 19));
  });

  it('does not deselect the selected day when it is clicked again', async () => {
    const { container, user } = renderCustomDayPicker({ selected: new Date(2000, 0, 19) });
    const selectedDayButton = within(getDay(container, '2000-01-19')).getByRole('button');
    await user.click(selectedDayButton);
    expect(defaultProps.onSelect.mock.calls[0][0]).toEqual(new Date(2000, 0, 19));
  });

  it('disables the days outside fromDate and toDate without hiding them', () => {
    const { container } = renderCustomDayPicker({
      fromDate: new Date(2000, 0, 10),
      toDate: new Date(2000, 0, 20),
    });
    ['2000-01-09', '2000-01-21'].forEach((isoDate) => {
      expect(getDay(container, isoDate)).toHaveAttribute('data-disabled');
      expect(getDay(container, isoDate)).not.toHaveAttribute('data-hidden');
    });
    ['2000-01-10', '2000-01-20'].forEach((isoDate) => {
      expect(getDay(container, isoDate)).not.toHaveAttribute('data-disabled');
    });
  });

  it('limits the year select to fromYear through toYear', () => {
    renderCustomDayPicker({ fromYear: 2000, toYear: 2002 });
    const yearSelect = screen.getByRole('combobox', { name: /year/i });
    const years = within(yearSelect)
      .getAllByRole('option')
      .map((option) => option.textContent);
    expect(years).toEqual(['2000', '2001', '2002']);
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
