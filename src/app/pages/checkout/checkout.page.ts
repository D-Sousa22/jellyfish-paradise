import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

import { CarrinhoService } from 'src/app/services/carrinho.service';
import { PedidoService } from 'src/app/services/pedido.service';
import { AuthService } from 'src/app/services/auth.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule]
})
export class CheckoutPage implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private carrinhoService = inject(CarrinhoService);
  private pedidoService = inject(PedidoService);
  private authService = inject(AuthService);

  checkoutForm: FormGroup;
  total$ = this.carrinhoService.valorTotal$;
  itens$ = this.carrinhoService.itens$;

  constructor() {
    this.checkoutForm = this.fb.group({
      rua: ['', Validators.required],
      numero: ['', Validators.required],
      cidade: ['Praia Grande', Validators.required], // Valor padrão da sua região
      cep: ['', Validators.required],
      pagamento: ['pix', Validators.required] // Padrão PIX
    });
  }

  ngOnInit() {
    if (!this.authService.currentUser) {
      this.router.navigate(['/login']);
    }
  }

  async finalizarPedido() {
    // 1. Verificação de Segurança: Usuário está logado?
    const user = this.authService.currentUser;
    
    if (!user) {
      alert('Você precisa estar logado para finalizar a compra!');
      this.router.navigate(['/login']);
      return; // PARE AQUI! Não continue executando o código.
    }

    // 2. Verificação de Formulário
    if (!this.checkoutForm.valid) {
      alert('Preencha o endereço completo!');
      return;
    }

    // 3. Verificação do Carrinho
    const itens = await firstValueFrom(this.itens$);
    if (itens.length === 0) {
      alert('Seu carrinho está vazio.');
      return;
    }

    const total = await firstValueFrom(this.total$);
    const dadosForm = this.checkoutForm.value;

    const novoPedido: any = {
      userId: user.uid,
      userEmail: user.email,
      itens: itens,
      valorTotal: total,
      status: 'pendente',
      data: new Date().toISOString(),
      endereco: {
        rua: dadosForm.rua,
        numero: dadosForm.numero,
        cidade: dadosForm.cidade,
        cep: dadosForm.cep
      },
      metodoPagamento: dadosForm.pagamento
    };

    try {
      await this.pedidoService.criarPedido(novoPedido);
      
      // Limpar Carrinho
      this.carrinhoService.limparCarrinho();
      
      alert('Pedido realizado com sucesso! 🐙');
      this.router.navigate(['/home']); // Ou para /pedidos futuramente
    } catch (erro) {
      console.error(erro);
      alert('Erro ao finalizar compra.');
    }
  }
}