import {startCombat} from './combat.js';
export function enterNode(state,nodeId){
 const [act,row,col]=nodeId.split('-').map(Number);state.act=act;state.row=row;state.node=col;state.floors++;
 const node=state.map[act][row][col];
 if(node.type==='rest')state.screen='rest';
 else if(node.type==='event'||node.type==='shop')state.screen='event';
 else if(node.type==='treasure'){state.player.gold+=35;state.screen='map'}
 else startCombat(state,node.type==='boss'?'boss':node.type);
 return state.screen;
}
export function advanceActIfNeeded(state){
 if(state.row!==6)return false;
 if(state.act<2){state.act++;state.row=-1;state.node=-1;state.screen='map';return true}
 state.screen='win';return true;
}
export function afterReward(state){state.screen='map';advanceActIfNeeded(state);return state.screen}
