// Carry-over: coins, upgrades and airframe unlocks persist between flights.
import {AIRFRAMES,CONTRACTS,ROUTES,routeSummary} from './config-routes.js';
export function loadSave(){const d={coins:60,airframe:0,route:0,wind:0,upgrades:{wick:false,wing:false,tank:false},done:0};
 try{const s=JSON.parse(localStorage.getItem('wickwing')||'null');if(!s)return d;
  return{coins:Math.max(0,+s.coins||0),airframe:Math.min(3,Math.max(0,s.airframe|0)),
   route:((s.route|0)%24+24)%24,wind:Math.min(2,Math.max(0,s.wind|0)),
   upgrades:{wick:!!s.upgrades?.wick,wing:!!s.upgrades?.wing,tank:!!s.upgrades?.tank},
   done:Math.max(0,s.done|0)};}catch{return d;}}
export function storeSave(s){try{localStorage.setItem('wickwing',JSON.stringify(s));}catch{}}
export const UPGRADES=[{id:'wick',name:'Long wick — flame burns 18% slower',cost:50},
 {id:'wing',name:'Broad wing — gentler stalls',cost:70},
 {id:'tank',name:'Brass tank — start at 90% flame',cost:90}];
export function drawHangar(c,W,H,save){
 c.fillStyle='rgba(8,10,30,.82)';c.fillRect(0,0,W,H);
 c.fillStyle='#ffd98a';c.font='bold 44px Georgia';c.fillText('THE HANGAR',60,80);
 c.fillStyle='#fff';c.font='18px system-ui';
 c.fillText(`Coins ${save.coins} · routes finished ${save.done} · 1-4 airframe · R route · V wind · B upgrade · Enter fly`,60,116);
 AIRFRAMES.forEach((a,i)=>{const y=160+i*64;
  c.fillStyle=i===save.airframe?'rgba(255,184,77,.25)':'rgba(255,255,255,.07)';
  c.beginPath();c.roundRect(60,y,W*.52,52,10);c.fill();
  c.fillStyle=a.hue;c.font='bold 22px Georgia';c.fillText(`${i+1}  ${a.name}`,82,y+34);
  c.fillStyle='#fff';c.font='16px system-ui';c.fillText(`wing ${a.wing} · wick ${a.wick} · tank ${a.tank}`,300,y+34);});
 c.fillStyle='#ffd98a';c.font='bold 22px Georgia';c.fillText('Contracts',60,452);
 c.fillStyle='#fff';c.font='16px system-ui';
 CONTRACTS.forEach((k,i)=>c.fillText(`${k.name} — ${k.pay}c — ${k.need}`,60,486+i*30));
 c.fillStyle='#ffd98a';c.font='bold 22px Georgia';c.fillText('Upgrades (carry over)',W*.62,180);
 c.fillStyle='#fff';c.font='16px system-ui';
 UPGRADES.forEach((u,i)=>c.fillText(`${save.upgrades[u.id]?'✓':'○'} ${u.name} (${u.cost}c)`,W*.62,220+i*34));
 c.fillStyle='#ffe9b8';c.font='17px system-ui';
 c.fillText('Next route: '+routeSummary(ROUTES[save.route%24]),60,H-44);
}
export function settleFlight(save,route,f,grade){
 let pay=route.fee+f.lamps*9+Math.round(f.flame*.3);
 if(f.lamps>=5&&f.flame>=20)pay+=42;          // Widow oil contract
 if(f.lamps>=3)pay+=30;                        // Harbour dues contract
 if(route.wind===2&&f.lamps>=5)pay+=65;        // Storm bonus contract
 if(f.stalls===0)pay+=38;                      // Clean wick contract
 save.coins+=pay;save.done++;save.route=(save.route+1)%24;storeSave(save);
 return pay;}
