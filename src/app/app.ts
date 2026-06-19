import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: false
})
export class App {
  nome = '';
  nota1: number | null = null;
  nota2: number | null = null;
  nota3: number | null = null;

  media: number | null = null;
  mensagemErro = '';

  get situacao(): string {
    if (this.media === null) return '';
    if (this.media >= 7) return 'APROVADO';
    if (this.media >= 5) return 'RECUPERAÇÃO';
    return 'REPROVADO';
  }

  get classeSituacao(): string {
    return this.situacao.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); 
  }

  calcularMedia() {
    this.mensagemErro = '';

    const notas = [this.nota1, this.nota2, this.nota3];

    if (!this.nome || notas.includes(null)) {
      this.mensagemErro = 'Preencha todos os campos!';
      return;
    }
    if (notas.some(nota => nota! < 0 || nota! > 10)) {
      this.mensagemErro = 'As notas devem estar entre 0 e 10!';
      return;
    }
    const soma = notas.reduce((acc, nota) => acc! + nota!, 0)!;
    this.media = Number((soma / notas.length).toFixed(1));
  }

  limpar() {
    this.nome = '';
    this.nota1 = null;
    this.nota2 = null;
    this.nota3 = null;
    this.media = null;
    this.mensagemErro = '';
  }
}