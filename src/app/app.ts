import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="env-strip" [class.dev]="!env.production" [class.prod]="env.production">
      <span>ENTORNO {{ env.name }}</span>
      <span>API: {{ env.apiUrl }}</span>
    </div>
    <header class="topbar">
      <span class="brand">
        mi-app-angular
        <span class="env-badge" [class.dev]="!env.production" [class.prod]="env.production">{{ env.name }}</span>
      </span>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
        <a routerLink="/contador" routerLinkActive="active">Contador</a>
        <a routerLink="/archivos" routerLinkActive="active">Archivos</a>
        <a routerLink="/acerca" routerLinkActive="active">Acerca de</a>
        <a routerLink="/despliegue" routerLinkActive="active">Despliegue</a>
      </nav>
    </header>
    <main class="content">
      <router-outlet />
    </main>
  `,
})
export class App {
  protected readonly env = environment;
}
