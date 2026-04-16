/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GameType = '围棋' | '象棋' | '五子棋';

export interface Player {
  id: string; // Student ID
  name: string;
  department: string;
  phone: string;
  game: GameType;
  score: number;
  sos: number; // Sum of Opponents' Scores (对手分)
  cumulativeScore: number; // 累进分
  playedAgainst: string[]; // List of IDs
  byeCount: number;
}

export interface Match {
  id: string;
  table: number;
  blackId: string;
  whiteId: string;
  result: '1-0' | '0-1' | '0.5-0.5' | null; // Black wins, White wins, Draw
}

export interface Round {
  roundNumber: number;
  matches: Match[];
  byePlayerId: string | null;
}

export interface TournamentState {
  players: Player[];
  rounds: Round[];
  currentGame: GameType;
}
