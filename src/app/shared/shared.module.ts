import { CommonModule, DatePipe } from '@angular/common';
import { NgModule } from '@angular/core';

import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { SefaComponentesUiModule } from 'sefa-componentes-ui';
import { CommonMaterialComponentsModule } from './modules/common-material-components.module';
import { MensagemErroPipe } from './pipes/mensagem-erro.pipe';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CommonMaterialComponentsModule,
    NgxMaskDirective,
    NgxMaskPipe,
    FlexLayoutModule,
    MensagemErroPipe,
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CommonMaterialComponentsModule,
    SefaComponentesUiModule,
    NgxMaskDirective,
    NgxMaskPipe,
    FlexLayoutModule,
    MensagemErroPipe,
  ],
  providers: [provideNgxMask(), DatePipe],
})
export class SharedModule {}
