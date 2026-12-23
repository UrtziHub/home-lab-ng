import { Component, signal } from '@angular/core';
import { environment } from '../../environments/environment';

interface DeployEnv {
  id: 'prod' | 'dev';
  label: string;
  branch: string;
  path: string;
}

@Component({
  selector: 'app-deploy',
  template: `
    <section class="card deploy-card">
      <h1>Despliegue</h1>
      <p>
        Lanza un despliegue desde la rama correspondiente. Introduce las credenciales del panel
        (usuario <code>deploy</code>); la contraseña solo vive en memoria mientras usas esta página.
      </p>

      <div class="deploy-creds">
        <label>
          Usuario
          <input
            type="text"
            [value]="user()"
            (input)="user.set($any($event.target).value)"
            autocomplete="username"
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            [value]="password()"
            (input)="password.set($any($event.target).value)"
            autocomplete="current-password"
          />
        </label>
      </div>

      <div class="actions">
        @for (e of envs; track e.id) {
          <button
            class="btn"
            [class.secondary]="e.id === 'dev'"
            [disabled]="running() !== null"
            (click)="deploy(e)"
          >
            {{ running() === e.id ? 'Desplegando ' + e.label + '...' : 'Desplegar ' + e.label + ' (' + e.branch + ')' }}
          </button>
        }
      </div>

      <p class="hint">
        Entorno de esta página: <strong>{{ env.name }}</strong> · API <code>{{ env.apiUrl }}</code>
      </p>
      <div class="deploy-links">
        <a href="/ng/" target="_blank" rel="noopener">Abrir PRO /ng/</a>
        <a href="/ng-dev/" target="_blank" rel="noopener">Abrir DEV /ng-dev/</a>
      </div>

      @if (status() !== null) {
        <pre class="deploy-log" [class.error]="failed()">{{ status() }}</pre>
      }
    </section>
  `,
})
export class Deploy {
  protected readonly env = environment;
  protected readonly envs: DeployEnv[] = [
    { id: 'prod', label: 'PRO', branch: 'main', path: '/ng/' },
    { id: 'dev', label: 'DEV', branch: 'dev', path: '/ng-dev/' },
  ];

  protected readonly user = signal('deploy');
  protected readonly password = signal('');
  protected readonly running = signal<'prod' | 'dev' | null>(null);
  protected readonly status = signal<string | null>(null);
  protected readonly failed = signal(false);

  protected async deploy(e: DeployEnv) {
    if (!this.user() || !this.password()) {
      this.failed.set(true);
      this.status.set('Introduce usuario y contraseña del panel.');
      return;
    }
    if (!confirm(`¿Desplegar ${e.label} desde la rama ${e.branch}?`)) {
      return;
    }

    this.running.set(e.id);
    this.failed.set(false);
    this.status.set('Ejecutando despliegue ' + e.label + '...');

    try {
      const auth = btoa(`${this.user()}:${this.password()}`);
      const r = await fetch(`/deploy-api/deploy?env=${e.id}`, {
        method: 'POST',
        headers: {
          Authorization: 'Basic ' + auth,
          'X-Deploy-Action': '1',
        },
      });
      const text = await r.text();
      this.failed.set(!r.ok);
      this.status.set('[' + r.status + '] ' + text);
    } catch (err) {
      this.failed.set(true);
      this.status.set('Error: ' + err);
    } finally {
      this.running.set(null);
    }
  }
}
