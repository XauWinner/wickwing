// Dusk archipelago: layered isles, lit windows, sea reflection, lamp-rings ahead.
function rng(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;};}
export function drawSky(c,W,H,t){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#10173d');g.addColorStop(.45,'#3b2a63');
 g.addColorStop(.72,'#b4526b');g.addColorStop(.88,'#ff9a5c');g.addColorStop(1,'#ffd29a');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 const r=rng(77);c.fillStyle='#fff8e0';
 for(let i=0;i<150;i++){const x=r()*W,y=r()*H*.45;c.globalAlpha=.35+r()*.65;c.fillRect(x,y,2,2);}
 c.globalAlpha=1;
 // moon with halo
 const mg=c.createRadialGradient(W*.82,H*.16,8,W*.82,H*.16,120);
 mg.addColorStop(0,'rgba(255,244,200,.95)');mg.addColorStop(.25,'rgba(255,220,160,.35)');mg.addColorStop(1,'rgba(255,220,160,0)');
 c.fillStyle=mg;c.beginPath();c.arc(W*.82,H*.16,120,0,7);c.fill();
 c.fillStyle='#fff3cf';c.beginPath();c.arc(W*.82,H*.16,34,0,7);c.fill();
 c.fillStyle='#e8d5a8';c.beginPath();c.arc(W*.82-12,H*.16-8,7,0,7);c.arc(W*.82+10,H*.16+12,5,0,7);c.fill();
 // clouds
 c.fillStyle='rgba(255,180,150,.28)';
 for(let i=0;i<9;i++){const x=((i*271+t*9)%(W+300))-150,y=60+i*34;
  c.beginPath();c.ellipse(x,y,110,16,0,0,7);c.ellipse(x+60,y+8,80,13,0,0,7);c.fill();}
}
export function drawIslands(c,W,H,f,lit){
 const horizon=H*.78;
 // sea
 const sg=c.createLinearGradient(0,horizon,0,H);sg.addColorStop(0,'#e8836b');sg.addColorStop(.3,'#5a3a6e');sg.addColorStop(1,'#141a38');
 c.fillStyle=sg;c.fillRect(0,horizon,W,H-horizon);
 c.strokeStyle='rgba(255,210,150,.5)';c.lineWidth=2;
 for(let i=0;i<26;i++){const y=horizon+8+i*6,x=(i*197+f.t*30)%W;c.beginPath();c.moveTo(x,y);c.lineTo(x+40+((i*37)%60),y);c.stroke();}
 // three island layers, parallax by distance
 const layers=[{s:.45,col:'#4a3566',base:horizon+6,n:7},{s:.7,col:'#2e2450',base:horizon+26,n:6},{s:1,col:'#191233',base:H+10,n:5}];
 layers.forEach((L,li)=>{const r=rng(100+li*31);
  for(let i=0;i<L.n;i++){const w=(180+r()*260)*L.s,h=(60+r()*130)*L.s;
   const x=((i*(W/L.n)+r()*120-f.dist*L.s*.6)%(W+420)+(W+420))%(W+420)-210;
   c.fillStyle=L.col;c.beginPath();c.moveTo(x-w/2,L.base);
   c.quadraticCurveTo(x-w*.18,L.base-h,x,L.base-h*.92);
   c.quadraticCurveTo(x+w*.25,L.base-h*.7,x+w/2,L.base);c.closePath();c.fill();
   // lit windows + lighthouse on near layer
   if(li>0){for(let k=0;k<14;k++){const wx=x-w/3+r()*w*.66,wy=L.base-h*.25-r()*h*.45;
     c.fillStyle=r()>.35?'#ffd98a':'#8fd8ff';c.globalAlpha=.75;c.fillRect(wx,wy,4,5);c.globalAlpha=1;}}
   if(li===2&&i===2){c.fillStyle='#0f0b26';c.fillRect(x-7,L.base-h-52,14,54);
    const beam=c.createLinearGradient(x,L.base-h-48,x+330,L.base-h-10);
    beam.addColorStop(0,'rgba(255,230,160,.75)');beam.addColorStop(1,'rgba(255,230,160,0)');
    c.fillStyle=beam;c.beginPath();c.moveTo(x,L.base-h-50);c.lineTo(x+340,L.base-h-78);c.lineTo(x+340,L.base-h+6);c.closePath();c.fill();
    c.fillStyle='#ffe9a8';c.beginPath();c.arc(x,L.base-h-48,8,0,7);c.fill();}
  }});
}
export function drawRing(c,x,y,r,lit,label){
 c.save();c.shadowColor=lit?'#ffd98a':'#7ee0ff';c.shadowBlur=26;
 c.strokeStyle=lit?'#ffd98a':'#9fe8ff';c.lineWidth=Math.max(3,r*.09);
 c.beginPath();c.arc(x,y,r,0,7);c.stroke();
 c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;c.beginPath();c.arc(x,y,r*.86,0,7);c.stroke();
 // lamp at ring crown
 c.fillStyle='#ffb84d';c.beginPath();c.arc(x,y-r,Math.max(5,r*.14),0,7);c.fill();
 c.fillStyle='#fff0b8';c.beginPath();c.arc(x,y-r,Math.max(2,r*.06),0,7);c.fill();
 c.restore();
 c.fillStyle='#fff';c.font=`bold ${Math.max(13,r*.32)}px system-ui`;c.textAlign='center';
 c.fillText(label,x,y+r+24);c.textAlign='left';
}
export function drawRunway(c,W,H,f){
 const y=H*.86,x=W*.5-f.x*.2;
 c.fillStyle='#1c1838';c.beginPath();c.moveTo(x-46,y-120);c.lineTo(x+46,y-120);c.lineTo(x+190,H);c.lineTo(x-190,H);c.closePath();c.fill();
 c.fillStyle='#ffd98a';for(let i=0;i<7;i++){const t=i/6,yy=y-112+t*150,w=3+t*9;c.fillRect(x-w/2,yy,w,10+t*16);}
 for(const s of[-1,1])for(let i=0;i<8;i++){const t=i/7;c.fillStyle='#ffb84d';
  c.beginPath();c.arc(x+s*(50+t*135),y-118+t*160,3+t*5,0,7);c.fill();}
 c.fillStyle='#fff';c.font='bold 17px system-ui';c.textAlign='center';c.fillText('LIT RUNWAY AHEAD — press L to land',x+230,y-138);c.textAlign='left';
}
