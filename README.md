# Jellyfish Paradise 🪼🌊

[cite_start]Projeto desenvolvido para a componente curricular de **Desenvolvimento de Programação Mobile II** do Curso Técnico em Informática para Internet da ETEC de Praia Grande[cite: 337, 408].

[cite_start]O **Jellyfish Paradise** é um aplicativo mobile e-commerce focado em entusiastas de águas-vivas e vida marinha, visando facilitar o acesso a produtos deste nicho [cite: 425-426, 437].

## 👥 Equipa de Desenvolvimento
* **Ana Beatriz Pereira da Silva**
* **Brenda Lira Rodrigues**
* **Lucas de Sousa Bezerra**
* **Pedro Henrique Brandão de Andrade**
* **Victória Régia Silva Reis**
[cite_start][cite: 324-328]

## 🚀 Tecnologias Utilizadas
O projeto foi construído com uma arquitetura moderna e escalável:
* [cite_start]**Frontend:** Ionic 7 (Standalone Components) + Angular [cite: 362, 461-462]
* [cite_start]**Backend (BaaS):** Firebase [cite: 360]
  * [cite_start]**Authentication:** Gestão de login e registo de utilizadores [cite: 365-366]
  * [cite_start]**Cloud Firestore:** Base de dados NoSQL em tempo real (Produtos, Pedidos, Utilizadores) [cite: 369-370]
  * [cite_start]**Cloud Storage:** Armazenamento de imagens dos produtos [cite: 375-376]
* **Linguagem:** TypeScript / SCSS

## 📱 Funcionalidades Implementadas
* [cite_start]**Autenticação:** Login e Cadastro de utilizadores com validação por e-mail[cite: 367].
* [cite_start]**Catálogo de Produtos:** Listagem visual com banners e categorias (Aquários, Acessórios, Roupas)[cite: 441, 447].
* **Detalhes do Produto:** Página dinâmica com informações detalhadas e stock.
* **Carrinho de Compras:** Gestão de estado (adicionar/remover itens e cálculo automático de total).
* **Checkout:** Formulário de endereço, seleção de pagamento (PIX/Cartão) e gravação do pedido.
* [cite_start]**Perfil do Utilizador:** Histórico de pedidos com status em tempo real e opção de logout[cite: 445].

## 🛠️ Como Rodar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/SEU_USUARIO/jellyfish-paradise.git](https://github.com/SEU_USUARIO/jellyfish-paradise.git)
   cd jellyfish-paradise