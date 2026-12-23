import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1>Hola desde Angular {{ version() }}</h1>
      <p>Aplicación de prueba del homelab servida en <code>/ng/</code>.</p>
      <a class="btn" routerLink="/contador">Ir al contador</a>
    </section>
  `,
})
export class Home {
  protected readonly version = signal('22');
}
