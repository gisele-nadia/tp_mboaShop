import { Component, inject} from '@angular/core';
import { ProduitService } from '../../services/produit';
import { CurrencyPipe, JsonPipe } from '@angular/common';
import { MboaCard } from '../mboa-card/mboa-card';

@Component({
  selector: 'app-mboa-list',
  imports: [MboaCard,CurrencyPipe, JsonPipe],
  templateUrl: './mboa-list.html',
  styleUrl: './mboa-list.css',
})
export class MboaList {
  private readonly produitService= inject(ProduitService);

  readonly mboacard= this.produitService.mboacard;
}
