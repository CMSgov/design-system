import { getDayPickerBounds } from './getDayPickerBounds';

describe('getDayPickerBounds', () => {
  describe('with a single boundary prop', () => {
    it('uses midnight on fromDate as the start', () => {
      const start = new Date(2000, 0, 10);
      expect(getDayPickerBounds({ fromDate: new Date(2000, 0, 10, 14, 30) })).toEqual({
        startMonth: start,
        endMonth: undefined,
        disabled: [{ before: start }],
      });
    });

    it('uses the first day of fromMonth as the start', () => {
      const start = new Date(2000, 0, 1);
      expect(getDayPickerBounds({ fromMonth: new Date(2000, 0, 15) })).toEqual({
        startMonth: start,
        endMonth: undefined,
        disabled: [{ before: start }],
      });
    });

    it('uses January 1 of fromYear as the start', () => {
      const start = new Date(2000, 0, 1);
      expect(getDayPickerBounds({ fromYear: 2000 })).toEqual({
        startMonth: start,
        endMonth: undefined,
        disabled: [{ before: start }],
      });
    });

    it('uses midnight on toDate as the end', () => {
      const end = new Date(2000, 0, 20);
      expect(getDayPickerBounds({ toDate: new Date(2000, 0, 20, 9, 15) })).toEqual({
        startMonth: undefined,
        endMonth: end,
        disabled: [{ after: end }],
      });
    });

    it('uses the last day of toMonth as the end', () => {
      const end = new Date(2000, 1, 29);
      expect(getDayPickerBounds({ toMonth: new Date(2000, 1, 3) })).toEqual({
        startMonth: undefined,
        endMonth: end,
        disabled: [{ after: end }],
      });
    });

    it('uses December 31 of toYear as the end', () => {
      const end = new Date(2000, 11, 31);
      expect(getDayPickerBounds({ toYear: 2000 })).toEqual({
        startMonth: undefined,
        endMonth: end,
        disabled: [{ after: end }],
      });
    });
  });

  describe('with more than one prop on the same side', () => {
    it('prefers fromMonth over fromYear and fromDate', () => {
      const bounds = getDayPickerBounds({
        fromDate: new Date(1999, 5, 5),
        fromMonth: new Date(2000, 2, 15),
        fromYear: 1998,
      });
      expect(bounds.startMonth).toEqual(new Date(2000, 2, 1));
    });

    it('prefers fromYear over fromDate', () => {
      const bounds = getDayPickerBounds({ fromDate: new Date(1999, 5, 5), fromYear: 1998 });
      expect(bounds.startMonth).toEqual(new Date(1998, 0, 1));
    });

    it('prefers toMonth over toYear and toDate', () => {
      const bounds = getDayPickerBounds({
        toDate: new Date(2001, 5, 5),
        toMonth: new Date(2000, 2, 15),
        toYear: 2002,
      });
      expect(bounds.endMonth).toEqual(new Date(2000, 2, 31));
    });

    it('prefers toYear over toDate', () => {
      const bounds = getDayPickerBounds({ toDate: new Date(2001, 5, 5), toYear: 2002 });
      expect(bounds.endMonth).toEqual(new Date(2002, 11, 31));
    });

    it('falls back to fromDate when fromYear is not an integer', () => {
      const bounds = getDayPickerBounds({ fromDate: new Date(1999, 5, 5), fromYear: 1998.5 });
      expect(bounds.startMonth).toEqual(new Date(1999, 5, 5));
    });

    it('falls back to toDate when toYear is not an integer', () => {
      const bounds = getDayPickerBounds({ toDate: new Date(2001, 5, 5), toYear: 2002.5 });
      expect(bounds.endMonth).toEqual(new Date(2001, 5, 5));
    });
  });

  it('combines fromYear and toDate', () => {
    const start = new Date(2000, 0, 1);
    const end = new Date(2025, 5, 30);
    expect(getDayPickerBounds({ fromYear: 2000, toDate: end })).toEqual({
      startMonth: start,
      endMonth: end,
      disabled: [{ before: start }, { after: end }],
    });
  });

  it('returns no bounds when no boundary prop is set', () => {
    expect(getDayPickerBounds({})).toEqual({
      startMonth: undefined,
      endMonth: undefined,
      disabled: [],
    });
  });
});
