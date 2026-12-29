import isMinAge from './index';

describe('isMinAge validation', () => {
  test('This date should not pass as min age', () => {
    expect(isMinAge.run('02/02/1996', { minAge: 40 }).isValid).toBeFalsy();
  });

  test('This date should pass as min age', () => {
    expect(isMinAge.run('02/02/1996', { minAge: 18 }).isValid).toBeTruthy();
  });

  test('This date should pass as min age', () => {
    expect(isMinAge.run('16/06/2003', { minAge: 18 }).isValid).toBeTruthy();
  });

  describe('regardless of the device timezone', () => {
    const originalTZ = process.env.TZ;

    afterEach(() => {
      process.env.TZ = originalTZ;
      vi.useRealTimers();
    });

    test.each(['America/Sao_Paulo', 'Europe/Paris', 'Asia/Tokyo'])(
      'someone whose birthday is tomorrow is not yet of age in %p',
      (timezone) => {
        process.env.TZ = timezone;
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 5, 15, 12));

        expect(isMinAge.run('16/06/2008', { minAge: 18 }).isValid).toBeFalsy();
        expect(isMinAge.run('15/06/2008', { minAge: 18 }).isValid).toBeTruthy();
      },
    );
  });
});
