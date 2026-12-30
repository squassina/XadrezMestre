import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });

describe('backend remoto', () => {
  it('usa VITE_API_URL também para o coach, sem barra final', async () => {
    vi.stubEnv('VITE_API_URL', 'https://api.example.com/');
    vi.resetModules();
    const { API_BASE_URL } = await import('./remoteEngine');
    expect(API_BASE_URL).toBe('https://api.example.com');
  });

  it('não chama de gafe um lance quase tão bom quanto o melhor', async () => {
    const { remoteQualityLabel } = await import('./remoteEngine');
    expect(remoteQualityLabel('brilliant')).toBe('Excelente');
    expect(remoteQualityLabel('blunder')).toBe('Gafe (Capivara)');
  });
});
