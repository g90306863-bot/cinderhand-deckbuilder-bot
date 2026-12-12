import assert from 'node:assert/strict';
import {makeRng,shuffle} from '../game/src/rng.js';
import {CARDS,STARTER,rewardCards,cardByName} from '../game/src/cards.js';
import {generateMap,reachable} from '../game/src/mapgen.js';
import {newRun} from '../game/src/state.js';
import {startCombat,playCard,endTurn} from '../game/src/combat.js';
import {afterReward,enterNode} from '../game/src/progression.js';
const a=makeRng(1),b=makeRng(1);assert.deepEqual([a(),a(),a()],[b(),b(),b()]);
assert.equal(CARDS.length,26);assert.equal(STARTER.length,10);assert.equal(cardByName('Cinder Jab').cost,1);
assert.equal(rewardCards(makeRng(7)).length,3);
const map=generateMap(makeRng(2));assert.equal(map.length,3);assert.equal(map[0].length,7);assert.equal(map[2][6][0].type,'boss');assert.equal(reachable(map,[0,-1,-1]).length,1);
const s=newRun(4);startCombat(s);assert.equal(s.hand.length,5);assert.equal(s.player.energy,3);assert.ok(s.enemies.length>=1);const hp=s.enemies[0].hp;const at=s.hand.findIndex(x=>x==='Cinder Jab');if(at>=0){playCard(s,at,0);assert.ok(s.enemies[0].hp<hp)}endTurn(s);assert.ok(s.turn>=1);
const rewardRun=newRun(9);startCombat(rewardRun);rewardRun.enemies[0].hp=1;const kill=rewardRun.hand.findIndex(x=>x==='Cinder Jab');assert.notEqual(kill,-1);playCard(rewardRun,kill,0);assert.equal(rewardRun.screen,'reward');assert.equal(rewardCards(rewardRun.rngFn).length,3);
const actRun=newRun(10);actRun.act=0;actRun.row=6;afterReward(actRun);assert.equal(actRun.screen,'map');assert.equal(actRun.act,1);assert.equal(actRun.row,-1);assert.equal(reachable(actRun.map,[actRun.act,actRun.row,actRun.node]).length,1);
actRun.act=1;actRun.row=6;afterReward(actRun);assert.equal(actRun.screen,'map');assert.equal(actRun.act,2);assert.equal(actRun.row,-1);
actRun.act=2;actRun.row=6;afterReward(actRun);assert.equal(actRun.screen,'win');
const routeRun=newRun(11);for(const [row,type,screen] of [[0,'battle','combat'],[1,'rest','rest'],[2,'event','event'],[5,'treasure','map']]){const target=routeRun.map[0][row][0];target.type=type;const gold=routeRun.player.gold;assert.equal(enterNode(routeRun,target.id),screen);if(type==='treasure'){assert.equal(routeRun.player.gold,gold+35);assert.equal(reachable(routeRun.map,[0,5,0]).length,1)}else if(type==='battle'){assert.ok(routeRun.enemies.length>0)}else{afterReward(routeRun);assert.equal(routeRun.screen,'map')}}
console.log('smoke: core logic ok');
