import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then( m => m.HomePage)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'cadastro',
    loadComponent: () => import('./pages/cadastro/cadastro.page').then( m => m.CadastroPage)
  },
  {
    path: 'produtos',
    loadComponent: () => import('./pages/produto-list/produto-list.page').then( m => m.ProdutoListPage)
  },
  {
    path: 'produtos/:id', // Rota dinâmica para detalhes
    loadComponent: () => import('./pages/produtos-detalhe/produtos-detalhe.page').then( m => m.ProdutosDetalhePage)
  },
  {
    path: 'carrinho',
    loadComponent: () => import('./pages/carrinho/carrinho.page').then( m => m.CarrinhoPage)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout.page').then( m => m.CheckoutPage)
  },
  {
    path: 'pedidos',
    loadComponent: () => import('./pages/pedido-list/pedido-list.page').then( m => m.PedidoListPage)
  },
  {
    path: 'pedidos/:id', // Rota dinâmica para detalhes do pedido
    loadComponent: () => import('./pages/pedido-detalhe/pedido-detalhe.page').then( m => m.PedidoDetalhePage)
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil.page').then( m => m.PerfilPage)
  },
  {
    path: '**', // Rota coringa para erro 404
    loadComponent: () => import('./pages/not-found/not-found.page').then( m => m.NotFoundPage)
  },
];