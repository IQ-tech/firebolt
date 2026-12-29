import isDate from './index';

describe('Date validation', () => {
  test.each(['02/13/2016', '02/02/1000', '32/12/2016', '__02/2003'])(
    'the date %p should not pass in Date validator',
    (value) => {
      expect(isDate.run(value).isValid).toBeFalsy();
    },
  );

  test.each(['02/12/2016', '02/02/2000', '31/12/2016', '15/10/1961'])(
    'these date should pass in Date validator',
    (value) => {
      expect(isDate.run(value).isValid).toBeTruthy();
    },
  );
});

test.each(['02/1995', '12/2001', '4/2003', '08/1991'])(
  'The value %p should pass on partial date (month and year) validation',
  (value) => {
    expect(isDate.run(value, { partialDate: true }).isValid).toBeTruthy();
  },
);

test.each(['15/1995', '12/4001', '-1/2003', '08/2991'])(
  'The value %p should not pass on partial date (month and year) validation',
  (value) => {
    expect(isDate.run(value, { partialDate: true }).isValid).toBeFalsy();
  },
);

describe('Date validation regardless of the device timezone', () => {
  const originalTZ = process.env.TZ;

  afterEach(() => {
    process.env.TZ = originalTZ;
    vi.useRealTimers();
  });

  test.each([
    'America/Sao_Paulo',
    'America/New_York',
    'UTC',
    'Europe/Lisbon',
    'Europe/Paris',
    'Asia/Tokyo',
  ])('valid dates should pass when the device is in %p', (timezone) => {
    process.env.TZ = timezone;

    expect(isDate.run('13/08/1992').isValid).toBeTruthy();
    expect(isDate.run('01/01/1990').isValid).toBeTruthy();
    expect(isDate.run('29/02/2000').isValid).toBeTruthy();
  });

  test.each(['Europe/Paris', 'America/Sao_Paulo'])(
    'dates that do not exist should still fail when the device is in %p',
    (timezone) => {
      process.env.TZ = timezone;

      expect(isDate.run('31/04/1990').isValid).toBeFalsy();
      expect(isDate.run('29/02/1991').isValid).toBeFalsy();
    },
  );

  test('"today" is the device day, not the UTC day', () => {
    process.env.TZ = 'Asia/Tokyo';
    // 16/06/2026 05:00 em Tóquio, ainda 15/06 em UTC
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-15T20:00:00Z'));

    expect(isDate.run('16/06/2026').isValid).toBeTruthy();
    expect(isDate.run('17/06/2026').isValid).toBeFalsy();
  });
});
