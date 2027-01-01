import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { History } from './history';

@Component({
  selector: 'app-root',
  imports: [FormsModule, History],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  num1 = signal<number | null>(null);
  num2 = signal<number | null>(null);
  operator = signal('+');
  result = signal<number | null>(null);
  error = signal('');
  history = signal<string[]>([]);

  calculate() {
    const a = this.num1();
    const b = this.num2();
    const op = this.operator();

    this.result.set(null);
    this.error.set('');

    if (a === null || b === null) {
      this.error.set('กรุณากรอกตัวเลขทั้งสองช่อง');
      return;
    }

    if (op === '/' && b === 0) {
      this.error.set('ไม่สามารถหารด้วย 0 ได้');
      return;
    }

    let answer = 0;
    switch (op) {
      case '+':
        answer = a + b;
        break;
      case '-':
        answer = a - b;
        break;
      case '*':
        answer = a * b;
        break;
      case '/':
        answer = a / b;
        break;
    }

    answer = Number(answer.toPrecision(12));
    this.result.set(answer);
    this.history.update(items => [`${a} ${op} ${b} = ${answer}`, ...items]);
  }

  clear() {
    this.num1.set(null);
    this.num2.set(null);
    this.operator.set('+');
    this.result.set(null);
    this.error.set('');
  }

  clearHistory() {
    this.history.set([]);
  }
}
