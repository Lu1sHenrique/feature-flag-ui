import { Component, inject, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Feature, Produto } from 'src/app/shared/models/feature';
import { Page } from 'src/app/shared/models/pagination/page';
import { CadastrarFeatureDialogComponent } from '../dialogs/cadastrar-feature-dialog/cadastrar-feature-dialog.component';
import { FeatureService } from '../services/feature.service';
import { ToastService } from 'sefa-componentes-ui';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {

  private toastService = inject(ToastService);

  private dialog = inject(MatDialog);
  private featureService = inject(FeatureService);

  featuresPage: Page<Feature> | null = null;

  filteredFeatures: Feature[] = [];

  toppings = new FormControl();

  searchControl = new FormControl();

  produtosList: Produto[] = [];

  isTemPermissao = false;

  loadFeatures() {
    this.featureService.getFeatures().subscribe({
      next: featuresPage => {
        this.featuresPage = featuresPage;
      },
      error: error => this.toastService.error({
        message: error.message,
      })
    });
  }

  loadProdutos() {
    this.featureService.getProdutos().subscribe({
      next: produtosLista => {
        this.produtosList = produtosLista;
      },
      error: error => this.toastService.error({
        message: error.message,
      })
    });
  }

  checkPermissao() {
    this.featureService.isTemPermissao().subscribe({
      next: permissao => {
        this.isTemPermissao = permissao;
      },
      error: error => this.toastService.error({
        message: error.message,
      })
    });
  }

  ngOnInit() {
    this.loadFeatures();
    this.loadProdutos();
    this.checkPermissao();

    this.featureService.getFeatures().subscribe(featuresPage => {
      this.featuresPage = featuresPage;
      this.filteredFeatures = this.featuresPage?.content || [];
    });

    this.toppings.valueChanges.subscribe((selectedProdutos: Produto[]) => {
      this.filterFeatures(selectedProdutos);
    });

    this.searchControl.valueChanges.subscribe((searchTerm: string) => {
      this.filterBySearchTerm(searchTerm);
    });
  }

  filterBySearchTerm(searchTerm: string) {
    searchTerm = searchTerm.trim().toLowerCase();
    if (this.featuresPage) {
      if (searchTerm) {
        this.filteredFeatures = this.featuresPage.content.filter(feature =>
          feature.nomeFeature.toLowerCase().includes(searchTerm)
        );
      } else {
        this.filteredFeatures = this.featuresPage.content;
      }
    }
  }

  filterFeatures(selectedProdutos: Produto[]) {
    if (this.featuresPage) {
      if (selectedProdutos.length > 0) {
        this.filteredFeatures = this.featuresPage.content.filter((feature) =>
          selectedProdutos.some((produto) => feature.contexto.produto.nomeProduto === produto.nomeProduto)
        );
      } else {
        this.filteredFeatures = this.featuresPage.content;
      }
    }
  }

  openCreateFeatureDialog() {
    const dialogRef = this.dialog.open(CadastrarFeatureDialogComponent, {
      minWidth: '1200px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(() => {
      this.handleRefreshFeatures();
    });
  }

  handleRefreshFeatures() {
    this.ngOnInit();
  }
}
