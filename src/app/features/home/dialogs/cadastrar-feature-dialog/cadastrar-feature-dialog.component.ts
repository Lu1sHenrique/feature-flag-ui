import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { UserService } from 'sefa-controle-acesso-esefa';
import { FeatureService } from '../../services/feature.service';
import { Contexto } from 'src/app/shared/models/feature';

@Component({
  selector: 'app-cadastrar-feature-dialog',
  styleUrls: ['cadastrar-feature-dialog.component.scss'],
  templateUrl: 'cadastrar-feature-dialog.component.html',
})
export class CadastrarFeatureDialogComponent implements OnInit {
  private matDialogRef = inject(MatDialogRef<CadastrarFeatureDialogComponent>);
  private datePipe = inject(DatePipe);
  private featureService = inject(FeatureService);
  private userService = inject(UserService);

  userMatricula = this.userService.getAuthenticatedUser().matricula;

  currentDate = new Date().toLocaleDateString('pt-BR');

  toppings = new FormControl('');

  contextoList: Contexto[] = []

  onDateChange() {
    this.createFeatureForm.updateValueAndValidity();
  }

  ngOnInit() {
    this.loadContextos();
  }

  dateRangeValidator: ValidatorFn = (
    control: AbstractControl
  ): ValidationErrors | null => {
    const form = control as FormGroup;
    const startDate = form.get('dataInicioFeature')?.value;
    const endDate = form.get('dataFimFeature')?.value;

    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      return { dateRange: true };
    }
    return null;
  };

  createFeatureForm = new FormGroup(
    {
      nomeFeature: new FormControl<string | null>(null, [
        Validators.required,
        Validators.pattern(/^[A-Z_]+$/),
        Validators.maxLength(70),
      ]),
      dataInicioFeature: new FormControl<Date | null>(null, [
        Validators.required,
      ]),
      dataFimFeature: new FormControl<Date | null>(null, [Validators.required]),
      descricaoFeature: new FormControl<string | null>(null, [
        Validators.required,
        Validators.maxLength(100),
      ]),
      idContexto: new FormControl<number | null>(null, [Validators.required])
    },
    { validators: this.dateRangeValidator }
  );

  onSubmit() {
    if (this.createFeatureForm.valid) {
      const formValue = this.createFeatureForm.value;

      const nomeFeature = formValue.nomeFeature;
      const dataInicioFeature = this.datePipe.transform(
        formValue.dataInicioFeature,
        'dd/MM/yyyy'
      );
      const dataFimFeature = this.datePipe.transform(
        formValue.dataFimFeature,
        'dd/MM/yyyy'
      );
      const descricaoFeature = formValue.descricaoFeature;
      const idContexto = formValue.idContexto;

      if (nomeFeature && descricaoFeature && idContexto && dataInicioFeature && dataFimFeature) {
        const newFeatureRequest = {
          nomeFeature: nomeFeature,
          dataInicioFeature: dataInicioFeature,
          dataFimFeature: dataFimFeature,
          descricaoFeature: descricaoFeature,
          idContexto: idContexto
        };

        this.featureService
          .createFeature(newFeatureRequest)
          .subscribe(feature => {
            this.createFeatureForm.reset();
            this.matDialogRef.close(feature);
          });
      } else {
        this.createFeatureForm.markAllAsTouched();
      }
    }
  }

  loadContextos() {
    this.featureService.getContextos().subscribe({
      next: contextoLista => {
        this.contextoList = contextoLista;
      },
      error: error => console.log(error),
      complete: () =>
        console.log('Observable emitted the complete notification'),
    });
  }
}
