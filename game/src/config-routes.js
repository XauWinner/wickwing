// WICKWING route table: 24 routes x 4 airframes x 3 winds = 288 flights, 5 lamps each.
export const AIRFRAMES=[
 {name:'Moth',wing:1,wick:1,tank:1,hue:'#ffb84d'},
 {name:'Kestrel',wing:1.15,wick:.9,tank:1.1,hue:'#7ee0ff'},
 {name:'Albatross',wing:1.3,wick:.8,tank:1.25,hue:'#c9b8ff'},
 {name:'Phoenix',wing:1.1,wick:1.45,tank:1.4,hue:'#ff7a59'}];
export const WINDS=[{name:'Calm',push:0},{name:'Crosswind',push:14},{name:'Storm edge',push:30}];
const ISLES=['Ember','Vesper','Lowtide','Cinder','Marrow','Sable','Heron','Tallow','Widow','Brine','Orchard','Gloam','Pale','Rook','Salt','Umber','Fable','Nightjar','Copper','Willow','Ashen','Meridian','Lumen','Final'];
export const ROUTES=ISLES.map((n,i)=>({id:i+1,name:n+' Reach',lamps:5,fee:18+i*3,wind:i%3,
  lampsAt:[.14,.32,.5,.68,.86].map((t,j)=>({t,alt:420+((i*137+j*211)%620),side:((i+j)%3-1)*260}))}));
export const CONTRACTS=[
 {name:'Widow oil',pay:42,need:'light 5 lamps before flame 20%'},
 {name:'Harbour dues',pay:30,need:'land with 3+ lamps lit'},
 {name:'Storm bonus',pay:65,need:'finish a Storm edge route'},
 {name:'Clean wick',pay:38,need:'no stall on the route'}];
export function routeSummary(r){return `${r.name} · 5 lamps · ${WINDS[r.wind].name} · fee ${r.fee}c`;}
