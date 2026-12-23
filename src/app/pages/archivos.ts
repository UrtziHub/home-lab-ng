import { Component, OnInit, signal } from '@angular/core';

interface FileItem {
  name: string;
  size: number;
  mtime: number;
  kind: 'image' | 'audio' | 'video' | 'other';
  url: string;
}

@Component({
  selector: 'app-archivos',
  template: `
    <section class="card deploy-card">
      <h1>Archivos</h1>
      <p>
        Imágenes, audio y vídeo de la carpeta compartida <code>/srv/media</code>
        (accesible también por red mediante Samba).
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
        <label class="btn file-btn">
          Seleccionar archivos
          <input type="file" multiple accept="image/*,audio/*,video/*,.pdf,.txt,.zip" (change)="onSelect($event)" hidden />
        </label>
        <button class="btn" [disabled]="!selected().length || uploading()" (click)="upload()">
          {{ uploading() ? 'Subiendo...' : 'Subir (' + selected().length + ')' }}
        </button>
        <button class="btn secondary" (click)="load()" [disabled]="loading()">Actualizar</button>
      </div>

      @if (selected().length) {
        <p class="hint">
          Seleccionados:
          @for (f of selected(); track f.name) {
            <span>{{ f.name }} ({{ formatSize(f.size) }}) </span>
          }
        </p>
      }
      @if (message()) {
        <p class="hint">{{ message() }}</p>
      }

      <h2>Archivos ({{ files().length }})</h2>
      @if (loading()) {
        <p>Cargando...</p>
      } @else if (!files().length) {
        <p>No hay archivos todavía.</p>
      } @else {
        <div class="media-grid">
          @for (f of files(); track f.name) {
            <article class="media-item">
              @if (f.kind === 'image') {
                <a [href]="f.url" target="_blank" rel="noopener">
                  <img [src]="f.url" [alt]="f.name" loading="lazy" />
                </a>
              } @else if (f.kind === 'audio') {
                <audio controls preload="metadata" [src]="f.url"></audio>
              } @else if (f.kind === 'video') {
                <video controls preload="metadata" [src]="f.url"></video>
              } @else {
                <div class="file-placeholder">{{ f.name }}</div>
              }
              <div class="media-meta">
                <span class="media-name" [title]="f.name">{{ f.name }}</span>
                <span>{{ formatSize(f.size) }}</span>
              </div>
              <div class="media-actions">
                <a [href]="f.url" target="_blank" rel="noopener">Abrir</a>
                <a [href]="f.url" download>Descargar</a>
                <button class="link-btn" (click)="remove(f)">Borrar</button>
              </div>
            </article>
          }
        </div>
      }
    </section>
  `,
})
export class Archivos implements OnInit {
  protected readonly files = signal<FileItem[]>([]);
  protected readonly selected = signal<File[]>([]);
  protected readonly user = signal('deploy');
  protected readonly password = signal('');
  protected readonly loading = signal(false);
  protected readonly uploading = signal(false);
  protected readonly message = signal('');

  ngOnInit() {
    this.load();
  }

  protected async load() {
    this.loading.set(true);
    try {
      const r = await fetch('/files-api/list', { cache: 'no-store' });
      if (!r.ok) {
        throw new Error('HTTP ' + r.status);
      }
      const data = await r.json();
      this.files.set(data.files ?? []);
    } catch (err) {
      this.message.set('Error al cargar la lista: ' + err);
    } finally {
      this.loading.set(false);
    }
  }

  protected onSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selected.set(Array.from(input.files ?? []));
  }

  protected async upload() {
    if (!this.user() || !this.password()) {
      this.message.set('Introduce usuario y contraseña para subir o borrar archivos.');
      return;
    }
    const list = this.selected();
    if (!list.length) {
      return;
    }
    this.uploading.set(true);
    let ok = 0;
    try {
      for (const f of list) {
        this.message.set('Subiendo ' + f.name + ' (' + this.formatSize(f.size) + ')...');
        const r = await fetch('/files-api/upload?name=' + encodeURIComponent(f.name), {
          method: 'POST',
          headers: {
            Authorization: 'Basic ' + btoa(`${this.user()}:${this.password()}`),
            'X-Deploy-Action': '1',
            'Content-Type': f.type || 'application/octet-stream',
          },
          body: f,
        });
        if (!r.ok) {
          const text = await r.text();
          throw new Error('[' + r.status + '] ' + text);
        }
        ok++;
      }
      this.message.set('Subidos ' + ok + ' archivo(s).');
      this.selected.set([]);
      await this.load();
    } catch (err) {
      this.message.set('Error al subir: ' + err);
    } finally {
      this.uploading.set(false);
    }
  }

  protected async remove(f: FileItem) {
    if (!this.user() || !this.password()) {
      this.message.set('Introduce usuario y contraseña para borrar archivos.');
      return;
    }
    if (!confirm('¿Borrar ' + f.name + '?')) {
      return;
    }
    try {
      const r = await fetch('/files-api/delete?name=' + encodeURIComponent(f.name), {
        method: 'POST',
        headers: {
          Authorization: 'Basic ' + btoa(`${this.user()}:${this.password()}`),
          'X-Deploy-Action': '1',
        },
      });
      if (!r.ok) {
        const text = await r.text();
        throw new Error('[' + r.status + '] ' + text);
      }
      this.message.set('Borrado: ' + f.name);
      await this.load();
    } catch (err) {
      this.message.set('Error al borrar: ' + err);
    }
  }

  protected formatSize(bytes: number): string {
    if (bytes < 1024) {
      return bytes + ' B';
    }
    if (bytes < 1024 * 1024) {
      return (bytes / 1024).toFixed(1) + ' KB';
    }
    if (bytes < 1024 * 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
  }
}
