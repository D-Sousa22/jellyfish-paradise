import { ItemCarrinho } from "./item-carrinho";

export interface Pedido {
  id?: string;
  userId: string;        // ID do usuário que comprou
  userEmail: string;     // Email para facilitar contato
  itens: ItemCarrinho[]; // Lista dos produtos comprados
  valorTotal: number;
  data: any;             // Data da compra
  status: 'pendente' | 'aprovado' | 'enviado' | 'entregue';
  endereco: {
    rua: string;
    numero: string;
    cidade: string;
    cep: string;
  };
  metodoPagamento: string;
}