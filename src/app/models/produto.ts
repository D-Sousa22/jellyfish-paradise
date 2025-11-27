export interface Produto {
  id?: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem: string; // URL da imagem
  categoria: 'aquarios' | 'acessorios' | 'roupas' | 'pelucias' | 'outros';
  destaque?: boolean; // Para aparecer no topo ou banner
}