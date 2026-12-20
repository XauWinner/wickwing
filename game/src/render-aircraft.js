// Chase view: brass-and-canvas lamplighter plane, flame trail = the fuel gauge you can see.
export function drawAircraft(c,x,y,scale,bank,pitch,flame,hue,t){
 c.save();c.translate(x,y);c.rotate(bank*.38);c.scale(scale,scale);
 // flame trail behind tail, length = flame
 const fl=30+flame*1.5+Math.sin(t*22)*8;
 const fg=c.createLinearGradient(0,58,0,58+fl);
 fg.addColorStop(0,'rgba(255,240,190,.95)');fg.addColorStop(.35,'rgba(255,150,60,.8)');fg.addColorStop(1,'rgba(255,80,40,0)');
 c.fillStyle=fg;c.beginPath();c.moveTo(-13,54);c.quadraticCurveTo(0,58+fl,13,54);c.quadraticCurveTo(0,72,-13,54);c.fill();
 // wings
 c.fillStyle='#7a4a2b';c.beginPath();c.moveTo(-150,26);c.quadraticCurveTo(-70,-6,-18,8);c.lineTo(-14,34);c.quadraticCurveTo(-80,44,-150,40);c.closePath();c.fill();
 c.beginPath();c.moveTo(150,26);c.quadraticCurveTo(70,-6,18,8);c.lineTo(14,34);c.quadraticCurveTo(80,44,150,40);c.closePath();c.fill();
 c.fillStyle=hue;c.fillRect(-150,24,132,7);c.fillRect(18,24,132,7);
 // wingtip lamps
 for(const s of[-1,1]){c.shadowColor='#ffd98a';c.shadowBlur=22;c.fillStyle='#fff0b8';
  c.beginPath();c.arc(s*148,30,8,0,7);c.fill();c.shadowBlur=0;}
 // fuselage
 const bg=c.createLinearGradient(-24,0,24,0);bg.addColorStop(0,'#5a3a24');bg.addColorStop(.5,'#c98a4b');bg.addColorStop(1,'#5a3a24');
 c.fillStyle=bg;c.beginPath();c.ellipse(0,8,25,62,0,0,7);c.fill();
 c.fillStyle='#8a5a30';c.beginPath();c.ellipse(0,52,17,20,0,0,7);c.fill();
 // tail fin
 c.fillStyle=hue;c.beginPath();c.moveTo(-6,44);c.lineTo(0,6);c.lineTo(7,44);c.closePath();c.fill();
 c.fillStyle='#6e4526';c.fillRect(-52,52,104,11);
 // cockpit glass + pilot silhouette + lit instruments glow
 c.fillStyle='#bfeaff';c.beginPath();c.ellipse(0,-24,16,24,0,0,7);c.fill();
 c.fillStyle='#2a1c3a';c.beginPath();c.arc(0,-30,9,0,7);c.fill();c.fillRect(-9,-22,18,18);
 c.fillStyle='rgba(255,220,140,.9)';c.beginPath();c.ellipse(0,-8,11,6,0,0,7);c.fill();
 // spinning prop arc at nose
 c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=5;
 c.beginPath();c.ellipse(0,-56,44,10,0,0,7);c.stroke();
 c.restore();
 // speed streaks in a dive — the mechanic shown, not just told
 if(pitch<-.2){c.strokeStyle='rgba(255,233,184,.65)';c.lineWidth=3;
  for(let i=0;i<14;i++){const sx=x-260+((i*97)%520),sy=y-90+((i*61+t*260)%230);
   c.beginPath();c.moveTo(sx,sy);c.lineTo(sx-14,sy+52);c.stroke();}}
 // pitch cue
 if(pitch<-.25){c.fillStyle='#ffd98a';c.font='bold 19px system-ui';c.textAlign='center';
  c.fillText('▼ DIVING — FLAME FEEDING',x,y+150*scale);c.textAlign='left';}
 if(pitch>.25){c.fillStyle='#9fe8ff';c.font='bold 19px system-ui';c.textAlign='center';
  c.fillText('▲ CLIMBING — FLAME SPENDING',x,y+150*scale);c.textAlign='left';}
}
