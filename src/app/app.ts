import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <span class="brand">mi-app-angular</span>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
        <a routerLink="/contador" routerLinkActive="active">Contador</a>
        <a routerLink="/acerca" routerLinkActive="active">Acerca de</a>
      </nav>
    </header>
    <main class="content">
      <router-outlet />
    </main>
  `,
})
export class App {}
