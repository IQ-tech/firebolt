import { ValidationResult, Validator } from '../../classes';
import isDayValid from '../day';

interface ValidationProp {
  partialDate?: boolean;
}

function isDate(
  value: string,
  { partialDate = false }: ValidationProp = {},
): ValidationResult {
  if (!value) return new ValidationResult(true);
  const parms = value.split('/');

  const year = partialDate ? parseInt(parms[1], 10) : parseInt(parms[2], 10);
  const month = partialDate ? parseInt(parms[0], 10) : parseInt(parms[1], 10);
  const day = partialDate ? 1 : parseInt(parms[0], 10);
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentDay = currentDate.getDate();
  const currentMonth = currentDate.getMonth() + 1;

  if (!isDayValid.run(day).isValid) {
    return new ValidationResult(false, 'Dia inválido');
  }

  if (month > 12) {
    return new ValidationResult(false, 'Mês inválido');
  }

  if (
    year > currentYear ||
    year < 1914 ||
    (year === currentYear && month > currentMonth) ||
    (year === currentYear && month === currentMonth && day > currentDay)
  ) {
    return new ValidationResult(false, 'Ano inválido');
  }

  const reference = new Date(year, month - 1, day);
  // `reference` é meia-noite no fuso do aparelho: ler de volta em UTC reprova
  // toda data em fuso a leste do UTC, onde essa meia-noite cai no dia anterior
  const refYear = reference.getFullYear();
  const refDay = reference.getDate();
  const refMonth = reference.getMonth() + 1;

  if (refYear !== year || refMonth !== month || refDay !== day) {
    return new ValidationResult(false);
  }

  return new ValidationResult(true);
}

export default new Validator<ValidationProp>(isDate);
