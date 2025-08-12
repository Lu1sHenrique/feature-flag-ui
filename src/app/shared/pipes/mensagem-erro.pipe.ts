import { Pipe, PipeTransform } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { ValidatorValue } from '../models/validator';

@Pipe({
  name: 'mensagemErro',
  standalone: true,
  pure: false,
})
export class MensagemErroPipe implements PipeTransform {
  transform(control: AbstractControl | null): string | null {
    return control && this.getErrorMessage(control.errors);
  }

  private getErrorMessage(errors: ValidationErrors | null): string | null {
    for (const error in errors) {
      if (Object.hasOwn(errors, error)) {
        const validatorValue = errors[error] as ValidatorValue;
        return this.getMessage(error, validatorValue);
      }
    }

    return null;
  }

  private getMessage(validatorName: string, validatorValue: ValidatorValue): string {
    const messages: { [key: string]: string } = {
      required: 'Campo obrigatório.',
      email: 'Formato do e-mail inválido',
      select: 'Erro ao carregar as opções',
      autocomplete: 'Opção selecionada não existe',
      min: `Precisa ter no mínimo ${validatorValue.min?.min}`,
      max: `Precisa ter no máximo ${validatorValue.max?.max}`,
      minlength: `Precisa ter no mínimo ${validatorValue.minlength?.requiredLength} caracteres.`,
      maxlength: `Precisa ter no máximo ${validatorValue.maxlength?.requiredLength} caracteres.`,
      invalid: `Data ${validatorValue.invalid} inválida`,
      pattern: `${validatorValue.pattern?.mensagem}`,
      cpf: 'CPF inválido',
      cep: 'CEP inválido',
      cnpj: 'CNPJ inválido',
      cpfCnpj: 'CPF/CNPJ inválido',
      inscricaoEstadual: 'Inscrição inválida',
      chassis: 'Chassi inválido',
      mask: 'Formato inválido',
      numbers: 'Digite apenas números',
      alfaNumeric: 'Digite apenas letras e números',
      letters: 'Digite apenas letras',
      afterDate: `Data menor ou igual a ${validatorValue?.afterDate?.dateFrom}`,
      beforeDate: `Data maior ou igual a ${validatorValue?.beforeDate?.dateFrom}`,
      afterCustomDate: validatorValue.afterCustomDate?.message,
      beforeCustomDate: validatorValue.beforeCustomDate?.message,
      matDatepickerMin: `A Data ${new Date(
        validatorValue.matDatepickerMin?.actual
      ).toLocaleDateString()} é menor que ${new Date(
        validatorValue.matDatepickerMin?.min
      ).toLocaleDateString()}`,
      matDatepickerMax: `A Data ${new Date(
        validatorValue.matDatepickerMax?.actual
      ).toLocaleDateString()} é maior que ${new Date(
        validatorValue.matDatepickerMax?.max
      ).toLocaleDateString()}`,
    };

    return messages[validatorName];
  }
}
