import { Injectable, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, authState, User } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth: Auth = inject(Auth);
  
  // Observable que emite o status do usuário (logado ou null)
  user$: Observable<User | null> = authState(this.auth);

  constructor() { }

  // Método para Login (Entrar)
  login(email: string, Contrasena: string) {
    return signInWithEmailAndPassword(this.auth, email, Contrasena);
  }

  // Método para Cadastro (Criar Conta)
  cadastro(email: string, Contrasena: string) {
    return createUserWithEmailAndPassword(this.auth, email, Contrasena);
  }

  // Método para Logout (Sair)
  logout() {
    return signOut(this.auth);
  }

  // Método auxiliar para pegar o usuário atual de forma síncrona (se já carregado)
  get currentUser() {
    return this.auth.currentUser;
  }
}