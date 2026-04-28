/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Song } from './types';

export const DUMMY_SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'SynthWave AI',
    duration: 180,
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_afbd09a565.mp3', // Retro loop
    coverUrl: 'https://picsum.photos/seed/neon1/300/300'
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Glitch Core',
    duration: 210,
    url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_3106511a37.mp3', // Sci-fi loop
    coverUrl: 'https://picsum.photos/seed/neon2/300/300'
  },
  {
    id: '3',
    title: 'Data Rain',
    artist: 'Lofi Grid',
    duration: 155,
    url: 'https://cdn.pixabay.com/audio/2021/11/25/audio_91b32e01df.mp3', // Soft ambient
    coverUrl: 'https://picsum.photos/seed/neon3/300/300'
  }
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const MIN_SPEED = 60;
export const SPEED_INCREMENT = 2;
