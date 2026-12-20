// WICKWING — dive to feed your flame, climb to spend it.
// 24 routes x 4 airframes x 3 winds = 288 flights, 5 lamps each.
import {AIRFRAMES,WINDS,ROUTES} from './config-routes.js';
import {newFlight,stepFlight,landingGrade} from './flame-physics.js';
import {drawSky,drawIslands,drawRing,drawRunway} from './render-world.js';
import {drawAircraft} from './render-aircraft.js';
import {drawHud,drawTitle} from './hud-instruments.js';
import {loadSave,storeSave,drawHangar,settleFlight,UPGRADES} from './hangar-contracts.js';
import {startAudio,engineNote,chime,readInput} from './audio-input.js';

const cv=document.getElementById('sky'),c=cv.getContext('2d');
let W=1280,H=720;function fit(){W=cv.width=innerWidth;H=cv.height=innerHeight-34;}addEventListener('resize',fit);fit();
const save=loadSave();let mode='title',route=ROUTES[save.route%24],f=null,keys={},msg='',msgT=0,paid=0;
function begin(){route=ROUTES[save.route%24];
 f=newFlight(AIRFRAMES[save.airframe],save.upgrades);
 if(save.upgrades.tank)f.flame=90;mode='fly';startAudio();}
function lampPos(i){const L=route.lampsAt[i];const ahead=(L.t*5200-f.dist);
 return{x:W/2+L.side-f.x*.5,y:H*.40-(L.alt-f.alt)*.22,ahead,r:Math.max(15,Math.min(92,120-ahead*.04))};}
function tryLight(){if(mode!=='fly'||!f||f.lamps>=5)return;const p=lampPos(f.lamps);
 if(Math.abs(p.ahead)<320&&Math.abs(p.x-W/2)<230&&Math.abs(p.y-H*.52)<230){
  f.lamps++;f.flame=Math.min(100,f.flame+14);chime();msg=`Lamp ${f.lamps} of 5 lit — the isle wakes below`;msgT=2.6;}
 else{msg='Not in the ring — centre the lamp-ring, then Space';msgT=2;}}
function land(){if(mode!=='fly'||!f)return;if(f.lamps<3){msg='Light at least 3 lamps before landing';msgT=2.4;return;}
 f.landed=true;paid=settleFlight(save,route,f,landingGrade(f));mode='landed';}
addEventListener('keydown',e=>{keys[e.code]=true;
 if(e.code==='Enter'&&(mode==='title'||mode==='hangar'||mode==='landed'))begin();
 if(e.code==='KeyH')mode=mode==='hangar'?'title':'hangar';
 if(e.code==='Space'){e.preventDefault();tryLight();}
 if(e.code==='KeyL')land();
 if(e.code==='KeyP'&&(mode==='fly'||mode==='pause'))mode=mode==='pause'?'fly':'pause';
 if(mode==='hangar'){const n=parseInt(e.key);if(n>=1&&n<=4){save.airframe=n-1;storeSave(save);}
  if(e.code==='KeyR'){save.route=(save.route+1)%24;storeSave(save);}
  if(e.code==='KeyV'){save.wind=((save.wind??route.wind)+1)%3;storeSave(save);}
  if(e.code==='KeyB'){const u=UPGRADES.find(u=>!save.upgrades[u.id]&&save.coins>=u.cost);
   if(u){save.coins-=u.cost;save.upgrades[u.id]=true;storeSave(save);}}}});
addEventListener('keyup',e=>keys[e.code]=false);
let mx=0,my=0;addEventListener('mousemove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;});
addEventListener('mousedown',()=>{startAudio();if(mode==='fly')tryLight();else if(mode==='title')begin();});

function scene(dt){
 drawSky(c,W,H,f?f.t:0);
 const ff=f||{t:8,dist:900,alt:760,x:0};
 drawIslands(c,W,H,ff,f?f.lamps:2);
 if(mode==='fly'||mode==='pause'||mode==='landed'){
  // upcoming rings, far to near
  for(let i=4;i>=(f?f.lamps:0);i--){const p=lampPos(i);if(p.ahead>-200&&p.ahead<3400)
   drawRing(c,p.x,p.y,p.r,false,`LAMP ${i+1}`);}
  if(f&&f.lamps>=5)drawRunway(c,W,H,f);
  drawAircraft(c,W/2,H*.56,1.15,f?f.bank:0,f?f.pitch:-.4,f?f.flame:78,
   AIRFRAMES[save.airframe].hue,f?f.t:8);
  if(f)drawHud(c,W,H,f,route,save.coins);
 }
 if(mode==='title'){if(!f){f=newFlight(AIRFRAMES[save.airframe],save.upgrades);f.lamps=2;}
  drawAircraft(c,W/2,H*.62,1.3,.25,-.45,84,AIRFRAMES[save.airframe].hue,8);drawTitle(c,W,H);}
 if(mode==='hangar')drawHangar(c,W,H,save);
 if(mode==='landed'){c.fillStyle='rgba(8,10,30,.72)';c.fillRect(0,0,W,H);c.textAlign='center';
  c.fillStyle='#ffd98a';c.font='bold 58px Georgia';c.fillText('LANDED — '+landingGrade(f),W/2,H*.4);
  c.fillStyle='#fff';c.font='24px system-ui';
  c.fillText(`${f.lamps} lamps lit · flame ${Math.round(f.flame)}% · paid ${paid} coins · Enter for the next route`,W/2,H*.4+56);
  c.textAlign='left';}
 if(msgT>0){c.fillStyle='rgba(10,14,38,.8)';const w=c.measureText(msg).width+180;
  c.beginPath();c.roundRect(W/2-w/2,H-118,w,44,12);c.fill();
  c.fillStyle='#ffe9b8';c.font='bold 19px system-ui';c.textAlign='center';c.fillText(msg,W/2,H-90);c.textAlign='left';}
}
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(mode==='fly'&&f){const inp=readInput(keys);
  if(Math.abs(my)>.12)inp.pitch+=-(my-Math.sign(my)*.12)*1.4;
  if(Math.abs(mx)>.12)inp.bank+=(mx-Math.sign(mx)*.12)*1.6;
  inp.pitch=Math.max(-1,Math.min(1,inp.pitch));inp.bank=Math.max(-1,Math.min(1,inp.bank));
  stepFlight(f,inp,WINDS[save.wind??route.wind],dt);engineNote(f.speed,f.flame);
  if(f.lamps<5&&lampPos(f.lamps).ahead<-420){f.dist=route.lampsAt[f.lamps].t*5200-900;
   msg='Lamp missed — circling back for another approach';msgT=2.4;}
  if(msgT>0)msgT-=dt;}
 scene(dt);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
