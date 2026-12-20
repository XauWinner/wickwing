// Tiny synth: engine hum pitched by speed, lamp chime, landing thud. No assets.
let ctx=null,osc=null,gain=null;
export function startAudio(){if(ctx)return;try{ctx=new AudioContext();
 osc=ctx.createOscillator();gain=ctx.createGain();osc.type='sawtooth';osc.frequency.value=82;
 gain.gain.value=.015;const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=420;
 osc.connect(f);f.connect(gain);gain.connect(ctx.destination);osc.start();}catch{}}
export function engineNote(speed,flame){if(osc)osc.frequency.value=55+speed*.45+flame*.2;}
export function chime(){if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();
 o.type='sine';o.frequency.value=1320;g.gain.setValueAtTime(.12,ctx.currentTime);
 g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.7);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.72);}
export function readInput(keys){
 return{pitch:(keys.ArrowUp||keys.KeyW?0:0)+((keys.ArrowUp?1:0)-(keys.ArrowDown?1:0)),
  bank:(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),
  throttle:(keys.KeyW?1:0)-(keys.KeyS?1:0)};}
