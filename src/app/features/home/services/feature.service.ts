import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, retry, throwError } from 'rxjs';
import { ToastService } from 'sefa-componentes-ui';
import { Contexto, Feature, Produto } from 'src/app/shared/models/feature';
import { FeatureRequest } from 'src/app/shared/models/feature-request';
import { Page } from 'src/app/shared/models/pagination/page';
import { UpdateFeatureRequest } from 'src/app/shared/models/update-feature-request';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FeatureService {
  private toastService = inject(ToastService);
  private http = inject(HttpClient);

  private baseUrl = `${environment.apiGatewayIntranetBaseUrl}/feature-flag-api`;

  getFeatures(): Observable<Page<Feature>> {
    return this.http.get<Page<Feature>>(`${this.baseUrl}/feature-flag/todos`).pipe(
      retry(2),
      catchError((erro: HttpErrorResponse) => this.handleError(erro))
    );
  }

  createFeature(feature: FeatureRequest): Observable<Feature> {
    return this.http.post<Feature>(`${this.baseUrl}/feature-flag`, feature).pipe(
      retry(2),
      catchError((erro: HttpErrorResponse) => this.handleError(erro))
    );
  }

  updateFeature(updateFeatureRequest: UpdateFeatureRequest, idFeature: number): Observable<Feature> {
    return this.http.put<Feature>(`${this.baseUrl}/feature-flag?idFeature=${idFeature}`, updateFeatureRequest).pipe(
      retry(2),
      catchError((erro: HttpErrorResponse) => this.handleError(erro))
    );
  }

  deleteFeature(idFeature: number): Observable<string> {
    return this.http.delete<string>(`${this.baseUrl}/feature-flag/${idFeature}`).pipe(
      retry(2),
      catchError((erro: HttpErrorResponse) => this.handleError(erro))
    );
  }

  getProdutos(): Observable<Produto[]>  {
    return this.http.get<Produto[]>(`${this.baseUrl}/produto`).pipe(
      retry(2),
      catchError((erro: HttpErrorResponse) => this.handleError(erro))
    );
  }

  isTemPermissao(): Observable<boolean>  {
    return this.http.get<boolean>(`${this.baseUrl}/feature-flag/check-permissao`).pipe(
      retry(2),
      catchError((erro: HttpErrorResponse) => this.handleError(erro))
    );
  }

  getContextos(): Observable<Contexto[]>  {
    return this.http.get<Contexto[]>(`${this.baseUrl}/contexto`).pipe(
      retry(2),
      catchError((erro: HttpErrorResponse) => this.handleError(erro))
    );
  }

  private handleError(erro: HttpErrorResponse): Observable<never> {
    if (erro.status === 0) {
      this.toastService.warning({
        message: 'Falha na conexão do servidor, verifique sua internet.',
      });
    } else {
      this.toastService.error({ message: erro.error.mensagemDeErro });
    }
    return throwError(
      () =>
        new Error('Algo ruim aconteceu, por favor tente novamente mais tarde.')
    );
  }
}
