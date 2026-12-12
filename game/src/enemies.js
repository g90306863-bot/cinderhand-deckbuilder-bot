export const ENEMIES={
Cinderling:{name:'Cinderling',glyph:'♨',hp:24,color:'#f1844a',intents:['attack','attack','defend','buff']},
SootWisp:{name:'Soot Wisp',glyph:'◉',hp:20,color:'#74d4c7',intents:['debuff','attack','attack','buff']},
KilnGuard:{name:'Kiln Guard',glyph:'♜',hp:38,color:'#d88b57',intents:['defend','attack','buff','attack']},
AshHound:{name:'Ash Hound',glyph:'𐂂',hp:30,color:'#e4a05f',intents:['attack','attack','debuff','attack']},
EmberKnight:{name:'Ember Knight',glyph:'♞',hp:54,color:'#fc8750',intents:['attack','defend','attack','buff']},
ThePyre:{name:'The First Pyre',glyph:'♛',hp:150,color:'#ff9c55',intents:['attack','defend','buff','debuff','attack']}}
export function makeEnemy(key){const e=ENEMIES[key]||ENEMIES.Cinderling;return {key,...e,maxHp:e.hp,hp:e.hp,block:0,burn:0,vulnerable:0,weak:0,strength:0,intentIndex:0,intent:'attack'}}
export function intentText(e){return ({attack:`⚔ Attack ${Math.max(4,7+e.strength)}`,defend:`⬟ Brace +7`,buff:'✦ Kindle +1 Str',debuff:'⌁ Wither'})[e.intent]||'⚔ Attack 7'}
