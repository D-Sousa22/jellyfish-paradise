import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProdutosDetalhePage } from './produtos-detalhe.page';

describe('ProdutosDetalhePage', () => {
  let component: ProdutosDetalhePage;
  let fixture: ComponentFixture<ProdutosDetalhePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProdutosDetalhePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
