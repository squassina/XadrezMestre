import type { BotLevel } from '../types/chess';
import { BOT_PROFILES } from '../data/botLevels';

export interface DifficultyProfile {
  fallbackTimeMs: number;
  fallbackDepth: number;
  variety: number;
}

/** Profiles ordered from weakest to strongest. ELO values remain an approximation. */
export const DIFFICULTY_PROFILES: Record<BotLevel, DifficultyProfile> = {
  beginner:     { fallbackTimeMs: 90,  fallbackDepth: 2, variety: 0.65 },
  intermediate: { fallbackTimeMs: 220, fallbackDepth: 3, variety: 0.20 },
  advanced:     { fallbackTimeMs: 450, fallbackDepth: 5, variety: 0.04 },
  master:       { fallbackTimeMs: 800, fallbackDepth: 7, variety: 0 },
};

export function canUseOpeningBook(level: BotLevel, ply: number): boolean {
  return ply >= 0 && ply < BOT_PROFILES[level].bookPly;
}
