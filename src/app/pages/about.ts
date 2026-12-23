import { Component, signal } from '@angular/core';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-about',
  template: `
    <section class="card">
      <h1>Acerca de</h1>
      <ul>
        @for (item of items(); track item.label) {
          <li><strong>{{ item.label }}:</strong> {{ item.value }}</li>
        }
      </ul>
    </section>
  `,
})
export class About {
  protected readonly items = signal([
    { label: 'Framework', value: 'Angular 22' },
    { label: 'Entorno', value: environment.name + (environment.production ? ' (producción)' : ' (desarrollo)') },
    { label: 'API', value: environment.apiUrl },
    { label: 'Enrutado', value: 'Router con carga diferida y view transitions' },
    { label: 'Estado', value: 'Signals' },
    { label: 'Servidor', value: 'Debian 13 · nginx · 192.168.1.100/ng/' },
  ]);
}
