import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { CONTROLE_ACESSO_ESEFA_INTERCEPTOR_PROVIDERS } from 'sefa-controle-acesso-esefa';

@NgModule({
  imports: [CommonModule, HttpClientModule],
  exports: [CommonModule, HttpClientModule],
  providers: [CONTROLE_ACESSO_ESEFA_INTERCEPTOR_PROVIDERS],
})
export class CoreModule {}
