import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule, RouterLink]
})
export class CadastroPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  cadastroForm: FormGroup;
  errorMessage: string = '';

  constructor() {
    this.cadastroForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarSenha: ['', [Validators.required]]
    });
  }

  async onCadastro() {
    if (this.cadastroForm.valid) {
      const { email, senha, confirmarSenha } = this.cadastroForm.value;

      if (senha !== confirmarSenha) {
        this.errorMessage = 'As senhas não coincidem.';
        return;
      }

      try {
        await this.authService.cadastro(email, senha);
        // Sucesso! Podemos redirecionar para a Home ou mostrar uma mensagem
        console.log('Usuário criado com sucesso!');
        this.router.navigate(['/home']);
      } catch (error: any) {
        console.error(error);
        // Tratamento de erros comuns do Firebase
        if (error.code === 'auth/email-already-in-use') {
          this.errorMessage = 'Este e-mail já está cadastrado.';
        } else if (error.code === 'auth/weak-password') {
          this.errorMessage = 'A senha deve ter pelo menos 6 caracteres.';
        } else {
          this.errorMessage = 'Erro ao cadastrar. Tente novamente.';
        }
      }
    } else {
      this.errorMessage = 'Por favor, preencha todos os campos corretamente.';
    }
  }
}