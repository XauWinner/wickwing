// Core law: altitude is fuel. Diving feeds the flame; climbing spends it.
export function newFlight(airframe,upgrades){return{x:0,alt:760,speed:118,heading:42,pitch:0,bank:0,
 flame:72,t:0,dist:0,lamps:0,stalls:0,landed:false,airframe,upgrades};}
export function stepFlight(f,input,wind,dt){
 const dive=Math.max(0,-f.pitch), climb=Math.max(0,f.pitch);
 f.pitch+=((input.pitch||0)-f.pitch)*Math.min(1,dt*3.2);
 f.bank+=((input.bank||0)-f.bank)*Math.min(1,dt*3);
 f.heading=(f.heading+f.bank*22*dt+360)%360;
 const throttle=input.throttle||0;
 f.speed+=(throttle*26+dive*95-climb*62-(f.speed-112)*.55)*dt;
 f.speed=Math.max(52,Math.min(238,f.speed));
 const lift=f.airframe.wing*(f.upgrades.wing?1.18:1)*(f.speed-78)*.55;
 f.alt+=(f.pitch*190+lift-58)*dt;
 // THE FLAME: dive feeds, climb spends, idle burns slowly.
 const burn=(climb*13+0.7)*(f.upgrades.wick?0.82:1);
 f.flame+=(dive*34*f.airframe.wick-burn)*dt;
 f.flame=Math.max(0,Math.min(100,f.flame));
 if(f.flame<=0){f.pitch=Math.min(f.pitch,-.45);if(f.speed<70)f.stalls++;}
 f.x+=wind.push*dt+f.bank*60*dt; f.dist+=f.speed*dt; f.t+=dt;
 if(f.alt<90){f.alt=90;f.pitch=Math.abs(f.pitch)*.4;}
 if(f.alt>1650)f.alt=1650;
 return f;}
export function flameState(f){return f.flame>55?'BRIGHT':f.flame>25?'LOW':f.flame>0?'GUTTERING':'OUT — DIVE!';}
export function landingGrade(f){const s=f.lamps*20+Math.round(f.flame*.4)-f.stalls*8;
 return s>=115?'S — Keeper of the Reach':s>=90?'A — Lamplighter':s>=65?'B — Wickhand':'C — Ashes';}
