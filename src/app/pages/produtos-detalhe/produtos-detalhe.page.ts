import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from 'src/app/services/produto.service';
import { Produto } from 'src/app/models/produto';
import { Observable } from 'rxjs';
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-produtos-detalhe',
  templateUrl: './produtos-detalhe.page.html',
  styleUrls: ['./produtos-detalhe.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ProdutosDetalhePage implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router); // Para navegação se precisar
  private produtoService = inject(ProdutoService);
  private carrinhoService = inject(CarrinhoService);

  produto$: Observable<Produto> | undefined;

  constructor() { }

  ngOnInit() {
    // Pega o ID da URL
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      this.produto$ = this.produtoService.getProdutoById(id);
    }
  }

  adicionarAoCarrinho(produto: Produto) {
    this.carrinhoService.adicionarItem(produto);
    alert(`${produto.nome} adicionado! 🛒`);
    this.router.navigate(['/carrinho']);
  }
}