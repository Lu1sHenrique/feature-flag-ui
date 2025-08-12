export interface ValidatorValue {
  min?: { min: number };
  max?: { max: number };
  minlength?: { requiredLength: number };
  maxlength?: { requiredLength: number };
  invalid?: string;
  pattern?: { mensagem: string };
  afterDate?: { dateFrom: string };
  beforeDate?: { dateFrom: string };
  afterCustomDate: { message: string };
  beforeCustomDate: { message: string };
  matDatepickerMin: { actual: string | Date; min: string | Date };
  matDatepickerMax: { actual: string | Date; max: string | Date };
}
