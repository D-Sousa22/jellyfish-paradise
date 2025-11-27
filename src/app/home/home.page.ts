import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { ProdutoService } from 'src/app/services/produto.service';
import { Produto } from 'src/app/models/produto';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink, FormsModule],
})
export class HomePage implements OnInit {
  private produtoService = inject(ProdutoService);
  
  produtos$: Observable<Produto[]> = this.produtoService.getProdutos();
  termoBusca: string = '';

  categorias = [
    { nome: 'Aquários', img: 'assets/icon/aquario.png', filtro: 'aquarios' },
    { nome: 'Acessórios', img: 'assets/icon/acessorios.png', filtro: 'acessorios' },
    { nome: 'Roupas', img: 'assets/icon/roupas.png', filtro: 'roupas' }
  ];

  constructor() {}

  ngOnInit() {}

  // FUNÇÃO TEMPORÁRIA: Execute isso uma vez clicando num botão escondido para encher seu Firebase
  async popularBanco() {
    const produtosIniciais: Produto[] = [
      {
        nome: 'Pelúcia Água-viva',
        descricao: 'Pelúcia fofinha azul em formato de estrela do mar.',
        preco: 80.00,
        categoria: 'pelucias',
        imagem: 'images/pelucia-viva.png' 
      },
      {
        nome: 'Aquário Jellyfish LED RGB',
        descricao: 'Luminária aquário com águas-vivas artificiais.',
        preco: 80.00,
        categoria: 'aquarios',
        // Verifique se é .jpg ou .png
        imagem: 'assets/images/aquario.png' 
      },
      {
        nome: 'Garrafa Térmica Jellyfish',
        descricao: 'Garrafa térmica com estampa de águas-vivas.',
        preco: 80.00,
        categoria: 'acessorios',
        imagem: 'assets/images/garrafa.jpg'
      }
    ];

    for (const p of produtosIniciais) {
      await this.produtoService.addProduto(p);
    }
    alert('Produtos adicionados ao Firebase!');
  }
}