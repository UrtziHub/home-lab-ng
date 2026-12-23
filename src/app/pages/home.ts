import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1>Hola desde Angular {{ version() }}</h1>
      <p>Estás viendo el entorno <strong>{{ env.name }}</strong> (API: <code>{{ env.apiUrl }}</code>).</p>
      <p>Aplicación de prueba del homelab servida en <code>/ng/</code>.</p>
      <a class="btn" routerLink="/contador">Ir al contador</a>
    </section>
  `,
})
export class Home {
  protected readonly version = signal('22');
  protected readonly env = environment;
}
