import { HttpClient ,httpResource} from '@angular/common/http';
import { Injectable,inject } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Produit } from '../models/produit';

@Injectable({
     providedIn: 'root'
})
export class ProduitService {
    private readonly http= inject(HttpClient);
    private readonly url =environment.serverUrl;
    readonly mboacard=httpResource<Produit[]>(()=> this.url);

    ajouter(produit:Produit){
        return this.http.post<Produit>(this.url, produit)
    }
}
