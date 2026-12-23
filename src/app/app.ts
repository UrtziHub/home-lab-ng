import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  styles: [`
    .card { max-width: 480px; margin: 48px auto; padding: 24px; border-radius: 12px;
      box-shadow: 0 2px 12px rgba(0,0,0,.12); text-align: center; font-family: sans-serif; }
    button { padding: 10px 18px; font-size: 16px; cursor: pointer; }
  `],
  template: `
    <div class="card">
      <h1>Hello, {{ title() }}</h1>
      <p>Cambio de prueba — versión {{ version() }}</p>
      <button (click)="increment()">Clics: {{ clicks() }}</button>
    </div>
  `,
})
export class App {
  protected readonly title = signal('mi-app-angular');
  protected readonly version = signal('2');
  protected readonly clicks = signal(0);

  protected increment() {
    this.clicks.update((c) => c + 1);
  }
}
