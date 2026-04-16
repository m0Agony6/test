/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Player, Match, Round, GameType } from '../types';

// Initial player data parsed from the provided documents
export const INITIAL_PLAYERS: Player[] = [
  // Go (围棋) - 6 players
  { id: '202530301051', name: '陈奕龙', department: '自动255', phone: '15721813526', game: '围棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530305012', name: '李嘉木', department: '机器人251', phone: '13069153002', game: '围棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530607073', name: '王彦涛', department: '输电252', phone: '13856352292', game: '围棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430704022', name: '聂中鸢', department: '国网输电2', phone: '17573368715', game: '围棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301052', name: '孙晨皓', department: '自动255', phone: '15822720813', game: '围棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202230704012', name: '蒙嘉豪', department: '智信221', phone: '13977410533', game: '围棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },

  // Xiangqi (象棋) - 23 players
  { id: '202530301051_XQ', name: '韩为', department: '自动255', phone: '13948800265', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301052_XQ', name: '王偲懿', department: '自动255', phone: '13504780411', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301053_XQ', name: '王妍博', department: '自动255', phone: '15604460910', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330213020_XQ', name: '陈冠彤', department: '电自2316', phone: '13782141719', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202230402022_XQ', name: '潘泽锴', department: '能化222', phone: '18376814059', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202230907012_XQ', name: '康煜麟', department: '电自2215', phone: '15175981019', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430301082_XQ', name: '蒲丹扬', department: '自卓241', phone: '13836215968', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301052_XQ2', name: '王楠', department: '自动255', phone: '15043321932', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301053_XQ2', name: '闫启航', department: '自动255', phone: '15688999596', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301053_XQ3', name: '张皓翔', department: '自动255', phone: '13844046543', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301053_XQ4', name: '张纯溢', department: '自动255', phone: '13843209187', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530101101_XQ', name: '陈杰', department: '电自2510', phone: '15690996682', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301092_XQ', name: '马健铭', department: '自动259', phone: '15886007001', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330303023_XQ', name: '谢俊达', department: '智能232', phone: '17084347666', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430104022_XQ', name: '王科榆', department: '电自242', phone: '15170223906', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330501011_XQ', name: '董嘉鹏', department: '工商231', phone: '15506061503', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330502030_XQ', name: '李安禾', department: '会计233', phone: '15943286448', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202230104081_XQ', name: '房鹏远', department: '电自228', phone: '18743281971', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301044_XQ', name: '赵柏安', department: '自动254', phone: '18946534466', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202500323_XQ', name: '张春生', department: '电研257', phone: '19560727529', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202300070_XQ', name: '卢明志', department: '电研232', phone: '131669940668', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330201033_XQ', name: '魏江涛', department: '热动233', phone: '15344174209', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202300044_XQ', name: '赵旭', department: '电研231', phone: '18963232962', game: '象棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },

  // Gomoku (五子棋) - 53 players
  { id: '202530101101', name: '葛珈良', department: '电自2510', phone: '18733204876', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430301080', name: '宋依霏', department: '自卓241', phone: '13766534566', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202400079', name: '樊川岳', department: '电研242', phone: '15028901629', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301040', name: '孙艺函', department: '自动254', phone: '13514486176', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301050', name: '孙佳琦', department: '自动255', phone: '15500136266', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301040_2', name: '王诗婷', department: '自动254', phone: '13278232257', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301050_2', name: '敖梓鑫', department: '自动255', phone: '18643835391', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202500021', name: '郭晓童', department: '电研251', phone: '18331903136', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330702040', name: '李春锦', department: '计卓231', phone: '13323360970', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330402020', name: '邓奕轩', department: '电自2316', phone: '13086195218', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430305020', name: '李倍萱', department: '电自2421', phone: '13196245280', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530704010', name: '闫春璇', department: '智信251', phone: '15568487795', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430305011', name: '钟慧慧', department: '电自2421', phone: '19350168946', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202400117', name: '李培源', department: '电研243', phone: '19069725095', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530701010', name: '贾冬昕', department: '通信251', phone: '13844619109', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330204010', name: '赵婕', department: '电自2316', phone: '13844657580', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430301052', name: '姜忠良', department: '自动245', phone: '13196249662', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301033', name: '于书航', department: '自动253', phone: '13199220033', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430301090', name: '何贞颉', department: '自卓241', phone: '19843293898', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430704010_2', name: '关舒月', department: '智信241', phone: '13624022510', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430704020', name: '赵英贺', department: '智信242', phone: '13943876136', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330104053', name: '王炳苏', department: '电自235', phone: '18611785321', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301051_2', name: '段铭轩', department: '自动255', phone: '13841761980', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301050_3', name: '李禹霏', department: '自动255', phone: '15944217935', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530101102', name: '李明灿', department: '电自2510', phone: '15688983653', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430704040', name: '王媛媛', department: '智信244', phone: '19931976211', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301050_4', name: '刘鑫玉', department: '自动255', phone: '18543221104', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202230402024', name: '朱燚康', department: '能化222', phone: '16696976392', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202230402020_2', name: '安一鸣', department: '能化222', phone: '17382576979', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301050_5', name: '刘馨泽', department: '自动255', phone: '13843299562', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330102010', name: '赵思雨', department: '电信231', phone: '15144262161', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330102012', name: '连丰谷', department: '电信231', phone: '15662927803', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330702043', name: '王熙瑞', department: '计机234', phone: '13062882254', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330104040', name: '胡曼琳', department: '电自234', phone: '15133807320', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330402020_3', name: '侯兴旺', department: '能化232', phone: '18103637015', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430201070', name: '李雨珊', department: '电自2421', phone: '19843295003', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430704040_2', name: '罗怡舟', department: '智信244', phone: '19843295376', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202430704040_3', name: '刘与曾', department: '智信244', phone: '19805535631', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202530301052_2', name: '努尔伊斯拉', department: '自动255', phone: '19309962577', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330204020', name: '季艳红', department: '电自2316', phone: '15144211635', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202230501012', name: '陆逍', department: '电自2215', phone: '15050689569', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202400341', name: '赵智', department: '电研248', phone: '15153048040', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330502021', name: '刘润', department: '会计232', phone: '15568283746', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330604012', name: '薛登刚', department: '排水231', phone: '13037923131', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330504020', name: '刘千依', department: '管理232', phone: '13992063439', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202400074', name: '王建淇', department: '电研242', phone: '15526661208', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202400097', name: '桂玉芝', department: '电研243', phone: '13180758695', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330104063', name: '于清泉', department: '电自236', phone: '15243214110', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '2202500064', name: '邵锋霞', department: '电研252', phone: '15144215157', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330506021', name: '李欣蔚', department: '经贸232', phone: '15754408606', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330504020_2', name: '李博', department: '管理232', phone: '15568234162', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330504020_3', name: '苟榕媛', department: '管理232', phone: '18208808094', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
  { id: '202330504020_4', name: '李慧珍', department: '管理232', phone: '15978160126', game: '五子棋', score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0 },
];

/**
 * Swiss Pairing Algorithm
 */
export function generateNextRound(players: Player[], roundNumber: number, previousRounds: Round[]): Round {
  // 1. Sort players by score, then SOS, then cumulative score
  const sortedPlayers = [...players].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.sos !== a.sos) return b.sos - a.sos;
    return b.cumulativeScore - a.cumulativeScore;
  });

  const matches: Match[] = [];
  const pairedIds = new Set<string>();
  let byePlayerId: string | null = null;

  // 2. Handle Bye if odd number of players
  if (sortedPlayers.length % 2 !== 0) {
    // Find a player who hasn't had a bye yet, starting from the bottom
    for (let i = sortedPlayers.length - 1; i >= 0; i--) {
      if (sortedPlayers[i].byeCount === 0) {
        byePlayerId = sortedPlayers[i].id;
        pairedIds.add(byePlayerId);
        break;
      }
    }
  }

  // 3. Pairing logic
  let table = 1;
  for (let i = 0; i < sortedPlayers.length; i++) {
    const p1 = sortedPlayers[i];
    if (pairedIds.has(p1.id)) continue;

    // Try to find the best opponent for p1
    let foundOpponent = false;
    for (let j = i + 1; j < sortedPlayers.length; j++) {
      const p2 = sortedPlayers[j];
      if (pairedIds.has(p2.id)) continue;

      // Check if they've played before
      if (!p1.playedAgainst.includes(p2.id)) {
        matches.push({
          id: `r${roundNumber}-t${table}`,
          table,
          blackId: p1.id,
          whiteId: p2.id,
          result: null,
        });
        pairedIds.add(p1.id);
        pairedIds.add(p2.id);
        table++;
        foundOpponent = true;
        break;
      }
    }

    // If no opponent found who hasn't played before, just pair with the next available
    if (!foundOpponent) {
      for (let j = i + 1; j < sortedPlayers.length; j++) {
        const p2 = sortedPlayers[j];
        if (pairedIds.has(p2.id)) continue;
        
        matches.push({
          id: `r${roundNumber}-t${table}`,
          table,
          blackId: p1.id,
          whiteId: p2.id,
          result: null,
        });
        pairedIds.add(p1.id);
        pairedIds.add(p2.id);
        table++;
        foundOpponent = true;
        break;
      }
    }
  }

  return {
    roundNumber,
    matches,
    byePlayerId,
  };
}

/**
 * Update player stats based on match results
 */
export function updatePlayerStats(players: Player[], rounds: Round[]): Player[] {
  const newPlayers = players.map(p => ({
    ...p,
    score: 0,
    sos: 0,
    cumulativeScore: 0,
    playedAgainst: [],
    byeCount: 0,
  }));

  const playerMap = new Map(newPlayers.map(p => [p.id, p]));

  rounds.forEach(round => {
    // Handle matches
    round.matches.forEach(match => {
      const black = playerMap.get(match.blackId);
      const white = playerMap.get(match.whiteId);
      if (!black || !white) return;

      black.playedAgainst.push(white.id);
      white.playedAgainst.push(black.id);

      if (match.result === '1-0') {
        black.score += 2;
      } else if (match.result === '0-1') {
        white.score += 2;
      } else if (match.result === '0.5-0.5') {
        black.score += 1;
        white.score += 1;
      }
      
      // Cumulative score is sum of scores after each round
      black.cumulativeScore += black.score;
      white.cumulativeScore += white.score;
    });

    // Handle bye
    if (round.byePlayerId) {
      const p = playerMap.get(round.byePlayerId);
      if (p) {
        p.score += 2;
        p.byeCount += 1;
        p.cumulativeScore += p.score;
      }
    }
  });

  // Calculate SOS (Sum of Opponents' Scores)
  newPlayers.forEach(p => {
    p.sos = p.playedAgainst.reduce((sum, oppId) => {
      const opp = playerMap.get(oppId);
      return sum + (opp?.score || 0);
    }, 0);
  });

  return newPlayers;
}
