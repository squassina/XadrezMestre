import { describe, expect, it } from 'vitest';
import { canUseOpeningBook, DIFFICULTY_PROFILES } from './difficulty';
import { BOT_ENGINE } from './remoteEngine';
import { BOT_PROFILES } from '../data/botLevels';

const levels = ['beginner', 'intermediate', 'advanced', 'master'] as const;

describe('difficulty profiles', () => {
  it('increases fallback time and depth with each displayed level', () => {
    for (let i = 1; i < levels.length; i++) {
      expect(DIFFICULTY_PROFILES[levels[i]].fallbackDepth)
        .toBeGreaterThan(DIFFICULTY_PROFILES[levels[i - 1]].fallbackDepth);
      expect(DIFFICULTY_PROFILES[levels[i]].fallbackTimeMs)
        .toBeGreaterThan(DIFFICULTY_PROFILES[levels[i - 1]].fallbackTimeMs);
    }
  });

  it('takes engine strength from the single source of truth', () => {
    for (const level of levels) {
      expect(BOT_ENGINE[level]).toMatchObject({
        ...BOT_PROFILES[level].engine,
        fallbackTimeMs: DIFFICULTY_PROFILES[level].fallbackTimeMs,
        fallbackDepth: DIFFICULTY_PROFILES[level].fallbackDepth,
        variety: DIFFICULTY_PROFILES[level].variety,
      });
    }
  });

  it('gives stronger bots more rating and thinking time', () => {
    for (let i = 1; i < levels.length; i++) {
      expect(BOT_PROFILES[levels[i]].elo).toBeGreaterThan(BOT_PROFILES[levels[i - 1]].elo);
      expect(BOT_ENGINE[levels[i]].movetime).toBeGreaterThan(BOT_ENGINE[levels[i - 1]].movetime);
    }
  });

  it('limits search depth only for the two weakest bots', () => {
    expect(BOT_ENGINE.beginner.depth).toBe(1);
    expect(BOT_ENGINE.intermediate.depth).toBe(2);
    expect(BOT_ENGINE.advanced.depth).toBeUndefined();
    expect(BOT_ENGINE.master.depth).toBeUndefined();
  });

  it('stops using opening theory after the limit of each level', () => {
    const limits = { beginner: 4, intermediate: 10, advanced: 20, master: 30 };
    for (const level of levels) {
      expect(canUseOpeningBook(level, limits[level] - 1)).toBe(true);
      expect(canUseOpeningBook(level, limits[level])).toBe(false);
    }
  });
});
