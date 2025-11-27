import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PedidoDetalhePage } from './pedido-detalhe.page';

describe('PedidoDetalhePage', () => {
  let component: PedidoDetalhePage;
  let fixture: ComponentFixture<PedidoDetalhePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PedidoDetalhePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
