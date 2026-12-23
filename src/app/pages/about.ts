import { Component, signal } from '@angular/core';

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
    { label: 'Enrutado', value: 'Router con carga diferida y view transitions' },
    { label: 'Estado', value: 'Signals' },
    { label: 'Servidor', value: 'Debian 13 · nginx · 192.168.1.100/ng/' },
  ]);
}
