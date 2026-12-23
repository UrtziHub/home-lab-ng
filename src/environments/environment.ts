import type { AppEnvironment } from './environment.types';

// Entorno por defecto (desarrollo local).
// En producción se sustituye por environment.prod.ts vía fileReplacements.
export const environment: AppEnvironment = {
  production: false,
  name: 'DEV',
  apiUrl: '/api-dev',
};
