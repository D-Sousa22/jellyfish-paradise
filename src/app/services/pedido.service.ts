import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, query, where, collectionData, orderBy } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Pedido } from '../models/pedido';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  private firestore: Firestore = inject(Firestore);
  private authService = inject(AuthService);
  
  private pedidosCollection = collection(this.firestore, 'pedidos');

  constructor() { }

  // Cria um novo pedido no banco
  async criarPedido(pedido: Pedido) {
    // Adiciona a data do servidor se não vier
    const pedidoFinal = {
      ...pedido,
      data: new Date().toISOString()
    };
    return addDoc(this.pedidosCollection, pedidoFinal);
  }

  // Busca apenas os pedidos do usuário logado
  meusPedidos(): Observable<Pedido[]> {
    const user = this.authService.currentUser;
    
    if (!user) return new Observable(); // Retorna vazio se não logado

    // Query: Onde userId == id do usuário atual
    const q = query(
      this.pedidosCollection, 
      where('userId', '==', user.uid)
      // Nota: Para usar 'orderBy' com 'where', o Firestore pode pedir para criar um índice no console.
      // Por enquanto, vamos simplificar sem o orderBy para evitar erros de índice.
    );

    return collectionData(q, { idField: 'id' }) as Observable<Pedido[]>;
  }
}