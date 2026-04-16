/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { INITIAL_PLAYERS, generateNextRound, updatePlayerStats } from './lib/tournament';
import { Player, Match, Round, GameType, TournamentState } from './types';
import { Trophy, Users, Table as TableIcon, ChevronRight, Download, RotateCcw, Save, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import confetti from 'canvas-confetti';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const GAMES: GameType[] = ['围棋', '象棋', '五子棋'];

function PlayerManagement({ 
  players, 
  onAdd, 
  onEdit, 
  onDelete,
  isLocked 
}: { 
  players: Player[], 
  onAdd: (name: string, id: string, dept: string) => void,
  onEdit: (id: string, name: string, dept: string) => void,
  onDelete: (id: string) => void,
  isLocked: boolean
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newId, setNewId] = useState('');
  const [newDept, setNewDept] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="bg-white border border-[#141414] rounded-xl overflow-hidden shadow-sm">
      <div className="border-b border-[#141414] p-4 flex justify-between items-center bg-[#141414] text-white">
        <div className="flex items-center gap-2">
          <Users size={18} />
          <h2 className="font-serif italic text-lg">选手管理</h2>
        </div>
        {!isLocked && (
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="text-xs bg-white text-[#141414] px-2 py-1 rounded font-bold"
          >
            {isAdding ? '取消' : '添加选手'}
          </button>
        )}
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-b border-[#141414]/10 bg-[#F5F5F0]"
          >
            <div className="p-4 space-y-3">
              <input 
                placeholder="姓名" 
                className="w-full p-2 border border-[#141414] rounded text-sm"
                value={newName}
                onChange={e => setNewName(e.target.value)}
              />
              <input 
                placeholder="编号/学号" 
                className="w-full p-2 border border-[#141414] rounded text-sm"
                value={newId}
                onChange={e => setNewId(e.target.value)}
              />
              <input 
                placeholder="班级/部门" 
                className="w-full p-2 border border-[#141414] rounded text-sm"
                value={newDept}
                onChange={e => setNewDept(e.target.value)}
              />
              <button 
                onClick={() => {
                  onAdd(newName, newId, newDept);
                  setNewName(''); setNewId(''); setNewDept(''); setIsAdding(false);
                }}
                className="w-full bg-[#141414] text-white p-2 rounded text-sm font-bold"
              >
                确认添加
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-h-[300px] overflow-y-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-white border-b border-[#141414] z-10">
            <tr className="opacity-50 font-mono">
              <th className="p-2 text-left">编号</th>
              <th className="p-2 text-left">姓名</th>
              <th className="p-2 text-right">操作</th>
            </tr>
          </thead>
          <tbody>
            {players.map(p => (
              <tr key={p.id} className="border-b border-[#141414]/5">
                <td className="p-2 font-mono">{p.id.split('_')[0]}</td>
                <td className="p-2">
                  {editingId === p.id ? (
                    <input 
                      className="border border-[#141414] rounded px-1 w-20"
                      value={p.name}
                      onChange={e => onEdit(p.id, e.target.value, p.department)}
                      onBlur={() => setEditingId(null)}
                      autoFocus
                    />
                  ) : (
                    <span onClick={() => setEditingId(p.id)} className="cursor-pointer hover:underline">
                      {p.name}
                    </span>
                  )}
                </td>
                <td className="p-2 text-right space-x-2">
                  {!isLocked && (
                    <button onClick={() => onDelete(p.id)} className="text-red-500 hover:font-bold">删除</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function App() {
  const [activeGame, setActiveGame] = useState<GameType>('象棋');
  const [states, setStates] = useState<Record<GameType, TournamentState>>(() => {
    const saved = localStorage.getItem('chess_tournament_states');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load states', e);
      }
    }
    
    return {
      '围棋': { players: INITIAL_PLAYERS.filter(p => p.game === '围棋'), rounds: [], currentGame: '围棋' },
      '象棋': { players: INITIAL_PLAYERS.filter(p => p.game === '象棋'), rounds: [], currentGame: '象棋' },
      '五子棋': { players: INITIAL_PLAYERS.filter(p => p.game === '五子棋'), rounds: [], currentGame: '五子棋' },
    };
  });

  useEffect(() => {
    localStorage.setItem('chess_tournament_states', JSON.stringify(states));
  }, [states]);

  const currentState = states[activeGame];

  const handleStartTournament = () => {
    const firstRound = generateNextRound(currentState.players, 1, []);
    setStates(prev => ({
      ...prev,
      [activeGame]: {
        ...prev[activeGame],
        rounds: [firstRound]
      }
    }));
  };

  const handleUpdateResult = (matchId: string, result: Match['result']) => {
    setStates(prev => {
      const state = prev[activeGame];
      const lastRound = state.rounds[state.rounds.length - 1];
      const newMatches = lastRound.matches.map(m => 
        m.id === matchId ? { ...m, result } : m
      );
      
      const newRounds = [...state.rounds];
      newRounds[newRounds.length - 1] = { ...lastRound, matches: newMatches };
      
      const updatedPlayers = updatePlayerStats(state.players, newRounds);
      
      return {
        ...prev,
        [activeGame]: {
          ...state,
          rounds: newRounds,
          players: updatedPlayers
        }
      };
    });
  };

  const handleUndoRound = () => {
    if (currentState.rounds.length === 0) return;
    if (!confirm('确定要撤销当前轮次并回到上一轮状态吗？当前轮的对阵安排和结果将被删除。')) return;
    
    setStates(prev => {
      const state = prev[activeGame];
      if (state.rounds.length === 0) return prev;
      
      const newRounds = state.rounds.slice(0, -1);
      const updatedPlayers = updatePlayerStats(state.players, newRounds);
      
      return {
        ...prev,
        [activeGame]: {
          ...state,
          rounds: newRounds,
          players: updatedPlayers
        }
      };
    });
  };

  const handleAddPlayer = (name: string, id: string, dept: string) => {
    if (!name || !id) return;
    if (currentState.players.some(p => p.id === id)) {
      alert('该编号已存在！');
      return;
    }

    const newPlayer: Player = {
      id,
      name,
      department: dept,
      phone: '',
      game: activeGame,
      score: 0,
      sos: 0,
      cumulativeScore: 0,
      playedAgainst: [],
      byeCount: 0
    };

    setStates(prev => ({
      ...prev,
      [activeGame]: {
        ...prev[activeGame],
        players: [...prev[activeGame].players, newPlayer]
      }
    }));
  };

  const handleEditPlayer = (id: string, newName: string, newDept: string) => {
    setStates(prev => ({
      ...prev,
      [activeGame]: {
        ...prev[activeGame],
        players: prev[activeGame].players.map(p => 
          p.id === id ? { ...p, name: newName, department: newDept } : p
        )
      }
    }));
  };

  const handleDeletePlayer = (id: string) => {
    if (currentState.rounds.length > 0) {
      alert('比赛已经开始，无法删除选手。您可以尝试修改选手信息。');
      return;
    }
    if (!confirm('确定要删除该选手吗？')) return;
    
    setStates(prev => ({
      ...prev,
      [activeGame]: {
        ...prev[activeGame],
        players: prev[activeGame].players.filter(p => p.id !== id)
      }
    }));
  };

  const handleNextRound = () => {
    const lastRound = currentState.rounds[currentState.rounds.length - 1];
    const allFinished = lastRound.matches.every(m => m.result !== null);
    
    if (!allFinished) {
      alert('请先完成当前轮次的所有对局结果录入！');
      return;
    }

    const nextRoundNumber = currentState.rounds.length + 1;
    const nextRound = generateNextRound(currentState.players, nextRoundNumber, currentState.rounds);
    
    setStates(prev => ({
      ...prev,
      [activeGame]: {
        ...prev[activeGame],
        rounds: [...prev[activeGame].rounds, nextRound]
      }
    }));
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleReset = () => {
    const option = confirm('【点击确定】：仅清空积分（保留当前选手名单，从第一轮重新开始）\n【点击取消】：彻底恢复初始（清空所有名单并恢复到系统默认选手）');
    
    if (option) {
      setStates(prev => {
        const state = prev[activeGame];
        const resetPlayers = state.players.map(p => ({
          ...p,
          score: 0, sos: 0, cumulativeScore: 0,
          playedAgainst: [], byeCount: 0
        }));

        return {
          ...prev, [activeGame]: { ...state, players: resetPlayers, rounds: [] }
        };
      });
    } else {
      if (!confirm('警告：这将彻底清空您手动添加的选手名单并恢复初始默认状态，确定吗？')) return;
      setStates(prev => ({
        ...prev,
        [activeGame]: {
          players: INITIAL_PLAYERS.filter(p => p.game === activeGame).map(p => ({
            ...p, score: 0, sos: 0, cumulativeScore: 0, playedAgainst: [], byeCount: 0
          })),
          rounds: [],
          currentGame: activeGame
        }
      }));
    }
  };

  const exportData = () => {
    const players = [...currentState.players].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.sos !== a.sos) return b.sos - a.sos;
      return b.cumulativeScore - a.cumulativeScore;
    });

    let text = `【${activeGame}】当前排名与对战表\n\n`;
    text += `--- 积分排名 ---\n`;
    players.forEach((p, i) => {
      text += `${i + 1}. ${p.name} (编号:${p.id.split('_')[0]}) - 积分: ${p.score}, 对手分: ${p.sos}\n`;
    });

    if (currentState.rounds.length > 0) {
      const lastRound = currentState.rounds[currentState.rounds.length - 1];
      text += `\n--- 第 ${lastRound.roundNumber} 轮对战表 ---\n`;
      lastRound.matches.forEach(m => {
        const black = currentState.players.find(p => p.id === m.blackId);
        const white = currentState.players.find(p => p.id === m.whiteId);
        text += `台次 ${m.table}: ${black?.name} vs ${white?.name} [结果: ${m.result || '未出'}]\n`;
      });
      if (lastRound.byePlayerId) {
        const bye = currentState.players.find(p => p.id === lastRound.byePlayerId);
        text += `轮空: ${bye?.name}\n`;
      }
    }

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeGame}_比赛数据_第${currentState.rounds.length}轮.txt`;
    a.click();
  };

  const sortedPlayers = useMemo(() => {
    return [...currentState.players].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.sos !== a.sos) return b.sos - a.sos;
      return b.cumulativeScore - a.cumulativeScore;
    });
  }, [currentState.players]);

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Header */}
      <header className="border-b border-[#141414] p-6 flex flex-col md:flex-row justify-between items-center gap-4 bg-white">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase italic font-serif">
            棋友杯 <span className="text-sm not-italic font-sans opacity-60 ml-2">Tournament Manager</span>
          </h1>
          <p className="text-xs opacity-50 uppercase tracking-widest mt-1">Northeast Electric Power University Chess Association</p>
        </div>
        
        <div className="flex gap-2 bg-[#E4E3E0] p-1 rounded-lg">
          {GAMES.map(game => (
            <button
              key={game}
              onClick={() => setActiveGame(game)}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-all",
                activeGame === game 
                  ? "bg-[#141414] text-white shadow-lg" 
                  : "hover:bg-white/50"
              )}
            >
              {game}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Pairings */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#141414] rounded-xl overflow-hidden shadow-sm">
            <div className="border-b border-[#141414] p-4 flex justify-between items-center bg-[#141414] text-white">
              <div className="flex items-center gap-2">
                <TableIcon size={18} />
                <h2 className="font-serif italic text-lg">
                  {currentState.rounds.length > 0 
                    ? `第 ${currentState.rounds.length} 轮对战表` 
                    : "对战表"}
                </h2>
              </div>
              <div className="flex gap-2">
                {currentState.rounds.length === 0 ? (
                  <button 
                    onClick={handleStartTournament}
                    className="bg-white text-[#141414] px-4 py-1 rounded text-sm font-bold hover:bg-[#E4E3E0] transition-colors flex items-center gap-1"
                  >
                    开始比赛 <ChevronRight size={14} />
                  </button>
                ) : (
                  <button 
                    onClick={handleNextRound}
                    className="bg-white text-[#141414] px-4 py-1 rounded text-sm font-bold hover:bg-[#E4E3E0] transition-colors flex items-center gap-1"
                  >
                    下一轮 <ChevronRight size={14} />
                  </button>
                )}
                
                {currentState.rounds.length > 0 && (
                  <button 
                    onClick={handleUndoRound}
                    className="bg-blue-600 text-white px-3 py-1 rounded text-[10px] font-bold hover:bg-blue-700 transition-colors flex items-center gap-1"
                    title="撤销当前轮并回退"
                  >
                    <RotateCcw size={12} />
                    撤销本轮(回到上一轮)
                  </button>
                )}

                <button 
                  onClick={handleReset}
                  className="bg-red-600 text-white px-3 py-1 rounded text-[10px] font-bold hover:bg-red-700 transition-colors flex items-center gap-1"
                  title="完全重置该项目状态"
                >
                  <RotateCcw size={12} className="rotate-180" />
                  完全重置
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              {currentState.rounds.length > 0 ? (
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#C6EFCE] border-b border-[#141414] text-[#006100] font-bold">
                      <th className="p-3 text-center border-r border-[#141414]/20">台次</th>
                      <th className="p-3 text-center border-r border-[#141414]/20">编号</th>
                      <th className="p-3 text-center border-r border-[#141414]/20">积分</th>
                      <th className="p-3 text-center border-r border-[#141414]/20">黑方</th>
                      <th className="p-3 text-center border-r border-[#141414]/20">结果</th>
                      <th className="p-3 text-center border-r border-[#141414]/20">白方</th>
                      <th className="p-3 text-center border-r border-[#141414]/20">积分</th>
                      <th className="p-3 text-center">编号</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentState.rounds[currentState.rounds.length - 1].matches.map((match, idx) => {
                      const black = currentState.players.find(p => p.id === match.blackId)!;
                      const white = currentState.players.find(p => p.id === match.whiteId)!;
                      return (
                        <tr key={match.id} className="border-b border-[#141414]/10 hover:bg-[#F5F5F0] transition-colors group">
                          <td className="p-3 text-center font-mono border-r border-[#141414]/10">{match.table}</td>
                          <td className="p-3 text-center font-mono opacity-50 border-r border-[#141414]/10">{black.id.split('_')[0]}</td>
                          <td className="p-3 text-center font-bold border-r border-[#141414]/10">{black.score}</td>
                          <td className="p-3 text-center font-medium border-r border-[#141414]/10">{black.name}</td>
                          <td className="p-3 border-r border-[#141414]/10">
                            <div className="flex justify-center gap-1">
                              {['1-0', '0.5-0.5', '0-1'].map((res) => (
                                <button
                                  key={res}
                                  onClick={() => handleUpdateResult(match.id, res as Match['result'])}
                                  className={cn(
                                    "px-2 py-1 text-[10px] font-bold border border-[#141414] rounded transition-all",
                                    match.result === res 
                                      ? "bg-[#141414] text-white" 
                                      : "bg-white hover:bg-[#E4E3E0]"
                                  )}
                                >
                                  {res}
                                </button>
                              ))}
                            </div>
                          </td>
                          <td className="p-3 text-center font-medium border-r border-[#141414]/10">{white.name}</td>
                          <td className="p-3 text-center font-bold border-r border-[#141414]/10">{white.score}</td>
                          <td className="p-3 text-center font-mono opacity-50">{white.id.split('_')[0]}</td>
                        </tr>
                      );
                    })}
                    {currentState.rounds[currentState.rounds.length - 1].byePlayerId && (
                      <tr className="bg-yellow-50/50">
                        <td className="p-3 font-mono">-</td>
                        <td colSpan={6} className="p-3 text-center italic opacity-60">
                          轮空: {currentState.players.find(p => p.id === currentState.rounds[currentState.rounds.length - 1].byePlayerId)?.name} (+2分)
                        </td>
                        <td className="p-3 font-mono">-</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              ) : (
                <div className="p-20 text-center space-y-4">
                  <div className="inline-block p-4 rounded-full bg-[#F5F5F0] text-[#141414]/20">
                    <Users size={48} />
                  </div>
                  <p className="text-sm opacity-40">点击“开始比赛”生成第一轮对战表</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex justify-end">
            <button 
              onClick={exportData}
              className="flex items-center gap-2 px-6 py-3 bg-[#141414] text-white rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-lg"
            >
              <Download size={18} /> 导出当前轮次数据
            </button>
          </div>
        </div>

        {/* Right Column: Rankings & Management */}
        <div className="lg:col-span-4 space-y-6">
          {/* Player Management */}
          <PlayerManagement 
            players={currentState.players} 
            onAdd={handleAddPlayer} 
            onEdit={handleEditPlayer} 
            onDelete={handleDeletePlayer}
            isLocked={currentState.rounds.length > 0}
          />

          <div className="bg-white border border-[#141414] rounded-xl overflow-hidden shadow-sm">
            <div className="border-b border-[#141414] p-4 flex items-center gap-2 bg-[#E4E3E0]">
              <Trophy size={18} />
              <h2 className="font-serif italic text-lg">实时积分排名</h2>
            </div>
            
            <div className="max-h-[600px] overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-white border-b border-[#141414] z-10">
                  <tr className="text-[10px] uppercase tracking-tighter font-mono opacity-60">
                    <th className="p-3 text-left">排名</th>
                    <th className="p-3 text-left">选手</th>
                    <th className="p-3 text-right">积分</th>
                    <th className="p-3 text-right">对手分</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedPlayers.map((player, idx) => (
                    <tr key={player.id} className="border-b border-[#141414]/5 hover:bg-[#F5F5F0] transition-colors">
                      <td className="p-3 font-mono">
                        {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1}
                      </td>
                      <td className="p-3">
                        <div className="font-medium">{player.name}</div>
                        <div className="text-[10px] opacity-40 uppercase">{player.department}</div>
                      </td>
                      <td className="p-3 text-right font-bold">{player.score}</td>
                      <td className="p-3 text-right font-mono opacity-50">{player.sos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#141414] text-white p-6 rounded-xl space-y-4">
            <h3 className="font-serif italic text-lg border-b border-white/20 pb-2 flex items-center gap-2">
              <Save size={18} /> 比赛说明
            </h3>
            <ul className="text-xs space-y-2 opacity-80 list-disc list-inside">
              <li>胜局计 2 分，平局计 1 分，负局计 0 分。</li>
              <li>采用积分编排制（瑞士制），每轮结束后重新排位。</li>
              <li>排名依据：积分 {'>'} 对手分 {'>'} 累进分。</li>
              <li>轮空选手自动获得 2 分。</li>
              <li>录入结果后，点击“下一轮”生成新的对阵。</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-[#141414] p-8 text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] opacity-30">
          © 2026 Northeast Electric Power University Chess Association
        </p>
      </footer>
    </div>
  );
}
