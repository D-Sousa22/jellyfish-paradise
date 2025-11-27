import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { CarrinhoService } from 'src/app/services/carrinho.service';
import { Observable } from 'rxjs';
import { ItemCarrinho } from 'src/app/models/item-carrinho';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.page.html',
  styleUrls: ['./carrinho.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink]
})
export class CarrinhoPage {
  private carrinhoService = inject(CarrinhoService);

  itens$: Observable<ItemCarrinho[]> = this.carrinhoService.itens$;
  total$: Observable<number> = this.carrinhoService.valorTotal$;

  constructor() { }

  aumentarQtd(item: ItemCarrinho) {
    this.carrinhoService.adicionarItem(item.produto);
  }

  diminuirQtd(item: ItemCarrinho) {
    // O ID é opcional no modelo, mas garantimos que existe no Firebase
    if (item.produto.id) {
      this.carrinhoService.diminuirQuantidade(item.produto.id);
    }
  }

  remover(item: ItemCarrinho) {
    if (item.produto.id) {
      this.carrinhoService.removerItem(item.produto.id);
    }
  }
}