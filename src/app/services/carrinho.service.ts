import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ItemCarrinho } from '../models/item-carrinho';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {
  // Guarda o estado atual dos itens
  private itensSubject = new BehaviorSubject<ItemCarrinho[]>([]);
  
  // "Antena" pública para os componentes escutarem as mudanças
  itens$ = this.itensSubject.asObservable();

  constructor() { }

  // Retorna o valor atual sem precisar se inscrever
  private get itensAtuais() {
    return this.itensSubject.value;
  }

  // Adicionar produto ao carrinho
  adicionarItem(produto: Produto) {
    const itens = this.itensAtuais;
    const itemExistente = itens.find(i => i.produto.id === produto.id);

    if (itemExistente) {
      // Se já existe, apenas aumenta a quantidade
      itemExistente.quantidade++;
    } else {
      // Se não existe, adiciona novo item
      itens.push({ produto, quantidade: 1 });
    }

    // Avisa o app que a lista mudou
    this.itensSubject.next(itens);
  }

  // Remover um item completamente
  removerItem(produtoId: string) {
    const itensFiltrados = this.itensAtuais.filter(i => i.produto.id !== produtoId);
    this.itensSubject.next(itensFiltrados);
  }

  // Diminuir quantidade
  diminuirQuantidade(produtoId: string) {
    const itens = this.itensAtuais;
    const item = itens.find(i => i.produto.id === produtoId);

    if (item) {
      item.quantidade--;
      if (item.quantidade === 0) {
        this.removerItem(produtoId);
      } else {
        this.itensSubject.next(itens);
      }
    }
  }

  // Calcular total (R$)
  get valorTotal$(): Observable<number> {
    return this.itens$.pipe(
      map(itens => itens.reduce((total, item) => total + (item.produto.preco * item.quantidade), 0))
    );
  }

  // Calcular quantidade total de itens (para o ícone do carrinho)
  get quantidadeTotal$(): Observable<number> {
    return this.itens$.pipe(
      map(itens => itens.reduce((qtd, item) => qtd + item.quantidade, 0))
    );
  }

  limparCarrinho() {
    this.itensSubject.next([]);
  }
}