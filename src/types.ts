/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: number;
  url: string;
  coverUrl: string;
}

export type GameStatus = 'IDLE' | 'PLAYING' | 'GAMEOVER';

export interface Point {
  x: number;
  y: number;
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  score: number;
  date: number;
}
