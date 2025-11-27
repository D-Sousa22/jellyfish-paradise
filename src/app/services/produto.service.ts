import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, query, where, doc, docData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private firestore: Firestore = inject(Firestore);
  private produtosCollection = collection(this.firestore, 'produtos');

  constructor() { }

  getProdutos(): Observable<Produto[]> {
    return collectionData(this.produtosCollection, { idField: 'id' }) as Observable<Produto[]>;
  }

  // NOVO MÉTODO: Buscar produto pelo ID
  getProdutoById(id: string): Observable<Produto> {
    const produtoDocRef = doc(this.firestore, `produtos/${id}`);
    return docData(produtoDocRef, { idField: 'id' }) as Observable<Produto>;
  }

  getProdutosPorCategoria(categoria: string): Observable<Produto[]> {
    const q = query(this.produtosCollection, where('categoria', '==', categoria));
    return collectionData(q, { idField: 'id' }) as Observable<Produto[]>;
  }

  addProduto(produto: Produto) {
    return addDoc(this.produtosCollection, produto);
  }
}