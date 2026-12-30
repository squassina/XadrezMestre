import { afterEach, describe, expect, it, vi } from 'vitest';
import { EnginePool } from './engine';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('sem Stockfish instalado', () => {
  const rejections: unknown[] = [];
  const track = (e: unknown) => rejections.push(e);
  afterEach(() => { process.off('unhandledRejection', track); vi.restoreAllMocks(); });

  it('responde com erro, várias vezes, sem rejeição não tratada', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    process.on('unhandledRejection', track);
    const pool = new EnginePool({ path: '/nao/existe/stockfish' });
    await expect(pool.ready()).rejects.toThrow(/ENOENT/);
    await expect(pool.search({ fen: START })).rejects.toThrow(/ENOENT/);
    await expect(pool.search({ fen: START })).rejects.toThrow(/ENOENT/);
    await new Promise((r) => setTimeout(r, 50));
    expect(rejections).toEqual([]);
    pool.close();
  });
});
