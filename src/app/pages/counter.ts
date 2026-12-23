import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <section class="card">
      <h1>Contador</h1>
      <p class="big">{{ clicks() }}</p>
      <div class="actions">
        <button class="btn" (click)="increment()">+1</button>
        <button class="btn secondary" (click)="reset()" [disabled]="clicks() === 0">Reiniciar</button>
      </div>
      @if (clicks() >= 10) {
        <p class="hint">¡Ya llevas {{ clicks() }} clics!</p>
      }
    </section>
  `,
})
export class Counter {
  protected readonly clicks = signal(0);

  protected increment() {
    this.clicks.update((c) => c + 1);
  }

  protected reset() {
    this.clicks.set(0);
  }
}
