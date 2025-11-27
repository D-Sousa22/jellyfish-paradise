import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { PedidoService } from 'src/app/services/pedido.service';
import { Observable } from 'rxjs';
import { Pedido } from 'src/app/models/pedido';
import { User } from '@angular/fire/auth';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class PerfilPage implements OnInit {
  private authService = inject(AuthService);
  private pedidoService = inject(PedidoService);
  private router = inject(Router);

  user$: Observable<User | null> = this.authService.user$;
  pedidos$: Observable<Pedido[]> | undefined;

  constructor() { }

  ngOnInit() {
    // Carrega os pedidos do usuário logado
    this.pedidos$ = this.pedidoService.meusPedidos();
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}