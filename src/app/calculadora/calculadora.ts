import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  standalone: true
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  numero1: number = 0;
  numero2: number = 0;
  resultado: number = 0;


  somar(): void {
    this.resultado = this.numero1 + this.numero2;
  }


  subtrair(): void {
    this.resultado = this.numero1 - this.numero2;
  }


  multiplicar(): void {
    this.resultado = this.numero1 * this.numero2;
  }


  dividir(): void {

    if(this.numero2 === 0){
      alert('Não é possível dividir por zero!');
      return;
    }

    this.resultado = this.numero1 / this.numero2;
  }

}

