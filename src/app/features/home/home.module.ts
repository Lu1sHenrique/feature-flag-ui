import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from 'src/app/shared/shared.module';
import { FeatureCardComponent } from './components/feature-card/feature-card.component';
import { CadastrarFeatureDialogComponent } from './dialogs/cadastrar-feature-dialog/cadastrar-feature-dialog.component';
import { ExcluirFeatureDialogComponent } from './dialogs/excluir-feature-dialog/excluir-feature-dialog.component';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './pages/home.component';

@NgModule({
  declarations: [
    HomeComponent,
    FeatureCardComponent,
    ExcluirFeatureDialogComponent,
    CadastrarFeatureDialogComponent,
  ],
  imports: [CommonModule, HomeRoutingModule, SharedModule],
})
export class HomeModule {}
