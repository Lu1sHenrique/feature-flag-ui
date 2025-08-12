import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { canAccessServiceGuard } from 'sefa-controle-acesso-esefa';

import { BreadcrumbObject } from 'xng-breadcrumb/lib/types/breadcrumb.config';

const routes: Routes = [
  {
    path: 'feature-flag',
    canActivate: [canAccessServiceGuard],
    loadChildren: () =>
      import('./features/home/home.module').then(m => m.HomeModule),
    data: {
      permissionToCheck: '/feature-flag',
      breadcrumb: {
        label: 'Gerenciamento de feature',
        disable: true,
      } as BreadcrumbObject,
    },
  },
  {
    path: '',
    redirectTo: '/feature-flag',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
