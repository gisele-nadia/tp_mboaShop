import { Component , input} from '@angular/core';
import {Produit} from '../../models/produit';
import { JsonPipe,CurrencyPipe} from '@angular/common';
import { ProduitService } from '../../services/produit';


@Component({
  selector: 'app-mboa-card',
  imports: [JsonPipe,CurrencyPipe],
  templateUrl: './mboa-card.html',
  styleUrl: './mboa-card.css',
})
export class MboaCard {
  // @Input() p!:product;
  // @Input() product!: Produit;
  // private readonly produitService= inject(ProduitService);
  // readonly mboacard= this.produitService.mboacard;
  p= input.required<Produit>();

}
