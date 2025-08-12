import { Component, Inject, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Feature } from 'src/app/shared/models/feature';
import { FeatureService } from '../../services/feature.service';
import { ToastService } from 'sefa-componentes-ui';

@Component({
  selector: 'app-excluir-feature-dialog',
  styleUrls: ['excluir-feature-dialog.component.scss'],
  templateUrl: 'excluir-feature-dialog.component.html',
})
export class ExcluirFeatureDialogComponent {
  constructor(
    private matDialogRef: MatDialogRef<ExcluirFeatureDialogComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: Feature
  ) {}

  private featureService = inject(FeatureService);
  private toastService = inject(ToastService);

  isActive() {
    return this.data.status === 1;
  }

  confirmarExclusao() {
    this.deleteFeature();
    this.matDialogRef.close();
  }

  deleteFeature() {
    this.featureService.deleteFeature(this.data.id).subscribe({
      next: () => {
        this.toastService.success({
          message: 'Feature excluída com sucesso.',
        });
      },
      error: error => console.log(error)
    });
  }
}
