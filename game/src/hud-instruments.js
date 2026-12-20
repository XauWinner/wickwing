// HUD: altitude, speed, heading always; flame dial is the heart.
import {flameState} from './flame-physics.js';
function panel(c,x,y,w,h){c.fillStyle='rgba(10,14,38,.72)';c.strokeStyle='rgba(255,217,138,.65)';c.lineWidth=1.5;
 c.beginPath();c.roundRect(x,y,w,h,12);c.fill();c.stroke();}
export function drawHud(c,W,H,f,route,coins){
 panel(c,18,16,300,118);
 c.fillStyle='#ffd98a';c.font='bold 21px Georgia';c.fillText('WICKWING',34,46);
 c.fillStyle='#fff';c.font='16px system-ui';
 c.fillText(`ALT  ${Math.round(f.alt)} ft`,34,76);
 c.fillText(`SPD  ${Math.round(f.speed)} kt`,150,76);
 c.fillText(`HDG  ${String(Math.round(f.heading)%360).padStart(3,'0')}°`,34,102);
 c.fillText(`LAMPS ${'●'.repeat(f.lamps)}${'○'.repeat(5-f.lamps)}`,150,102);
 // flame dial
 panel(c,W-218,16,200,118);
 c.fillStyle='#ffd98a';c.font='bold 15px system-ui';c.fillText('FLAME',W-200,42);
 const fg=c.createLinearGradient(W-200,0,W-40,0);fg.addColorStop(0,'#ff5a3c');fg.addColorStop(.6,'#ffb84d');fg.addColorStop(1,'#fff0b8');
 c.fillStyle='rgba(255,255,255,.15)';c.fillRect(W-200,54,160,20);
 c.fillStyle=fg;c.fillRect(W-200,54,160*f.flame/100,20);
 c.fillStyle='#fff';c.font='bold 17px system-ui';c.fillText(`${Math.round(f.flame)}%  ${flameState(f)}`,W-200,102);
 c.font='13px system-ui';c.fillStyle='#cdd6ff';c.fillText('dive feeds · climb spends',W-200,122);
 // compass strip
 panel(c,W/2-190,14,380,44);
 c.fillStyle='#fff';c.font='bold 16px system-ui';c.textAlign='center';
 const pts=['N','NE','E','SE','S','SW','W','NW'];
 for(let i=-4;i<=4;i++){const h=((Math.round(f.heading/45)+i)%8+8)%8;
  c.globalAlpha=i===0?1:.45;c.fillText(pts[h],W/2+i*44,42);}
 c.globalAlpha=1;c.fillStyle='#ffb84d';c.fillText('▼',W/2,26);c.textAlign='left';
 // route strip bottom
 panel(c,18,H-58,640,42);c.fillStyle='#ffe9b8';c.font='15px system-ui';
 c.fillText(`${route.name} · ${f.airframe.name} · coins ${coins} · fly the ring, Space to light the lamp`,34,H-31);
 // artificial horizon mini
 panel(c,W-128,H-128,110,110);
 c.save();c.beginPath();c.arc(W-73,H-73,42,0,7);c.clip();
 c.translate(W-73,H-73);c.rotate(-f.bank*.4);
 c.fillStyle='#3b6ea5';c.fillRect(-50,-50+f.pitch*36,100,50);
 c.fillStyle='#7a4a2b';c.fillRect(-50,f.pitch*36,100,50);c.restore();
 c.strokeStyle='#ffd98a';c.beginPath();c.arc(W-73,H-73,42,0,7);c.stroke();
 c.fillStyle='#fff';c.fillRect(W-93,H-75,40,3);
}
export function drawTitle(c,W,H){
 c.fillStyle='rgba(8,10,30,.45)';c.fillRect(0,0,W,H);
 c.textAlign='center';c.fillStyle='#ffd98a';c.font='bold 92px Georgia';c.fillText('WICKWING',W/2,H*.34);
 c.fillStyle='#fff';c.font='27px Georgia';c.fillText('dive to feed your flame, climb to spend it',W/2,H*.34+52);
 c.font='19px system-ui';c.fillStyle='#ffe9b8';
 c.fillText('24 routes × 4 airframes × 3 winds = 288 flights · 5 lamps each',W/2,H*.34+92);
 c.fillText('Light every lamp-ring, then land on the lit runway.  Enter to fly · H hangar',W/2,H*.34+126);
 c.textAlign='left';
}
