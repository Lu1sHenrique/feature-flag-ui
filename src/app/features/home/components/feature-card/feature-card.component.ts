import { Component, inject, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Feature } from 'src/app/shared/models/feature';
import { ExcluirFeatureDialogComponent } from '../../dialogs/excluir-feature-dialog/excluir-feature-dialog.component';
import { FeatureService } from '../../services/feature.service';

@Component({
  selector: 'app-feature-card',
  templateUrl: 'feature-card.component.html',
  styleUrls: ['feature-card.component.scss'],
})
export class FeatureCardComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialog = inject(MatDialog);

  private featureService = inject(FeatureService);

  @Input() featureData!: Feature;
  panelOpenState = false;
  featureForm!: FormGroup;

  @Output() refreshFeatures = new EventEmitter<void>();

  statusChecked = this.featureData?.status;

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.featureForm = this.fb.group({
      nomeFeature: [
        this.formatNameFeature(this.featureData?.nomeFeature),
        {
          validators: [
            Validators.required,
            Validators.pattern(/^[A-Z_]+$/),
            Validators.maxLength(70),
          ],
        },
      ],
      status: [this.featureData?.status, 0],
      dataInicioFeature: [
        {
          value: this.convertStringToDate(this.featureData?.dataInicioFeature),
          disabled: true,
        },
        '',
      ],
      dataFimFeature: [
        {
          value: this.convertStringToDate(this.featureData?.dataFimFeature),
          disabled: true,
        },
        '',
      ],
      descricaoFeature: [
        this.featureData?.descricaoFeature,
        {
          validators: [Validators.required, Validators.maxLength(100)],
        },
      ],
      nomeContexto: [
        {
          value: this.featureData?.contexto.nomeContexto,
          disabled: true,
        },
        '',
      ],
      nomeProduto: [
        {
          value: this.featureData?.contexto.produto.nomeProduto,
          disabled: true,
        },
        '',
      ],
    });
  }

  convertStringToDate(dateString: string): Date | null {
    if (!dateString) {
      return new Date(dateString);
    }

    const [day, month, year] = dateString.split('/');
    return new Date(+year, +month - 1, +day);
  }

  onSubmit() {
    if (this.featureForm.valid) {

      const formValue = this.featureForm.value;

      const nomeFeature = formValue.nomeFeature;
      const descricaoFeature = formValue.descricaoFeature;

      if (nomeFeature && descricaoFeature) {
        const updateFeatureRequest = {
          nomeFeature,
          descricaoFeature,
          status: formValue.status,
        };

        this.featureService
          .updateFeature(updateFeatureRequest, this.featureData.id)
          .subscribe(() => {
            this.refreshFeatures.emit();
          });
      } else {
        this.featureForm.markAllAsTouched();
      }
    }
  }

  formatNameFeature(inputString: string): string | null {
    const regex = /^[^.]*\.[^.]*\.(.*)$/;
    const match = regex.exec(inputString);

    return match?.[1] ?? inputString;
  }

  isActive() {
    return this.featureForm.get('status')?.value === 1;
  }

  handleToggleStatus() {
    this.statusChecked = this.statusChecked === 1 ? 0 : 1;
    this.featureForm.get('status')?.setValue(this.statusChecked);
  }

  openDeleteDialog() {
    const dialogRef = this.dialog.open(ExcluirFeatureDialogComponent, {
      minWidth: '1200px',
      data: this.featureData,
    });

    dialogRef.afterClosed().subscribe(() => {
      this.refreshFeatures.emit();
    });
  }
}
