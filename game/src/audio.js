/* Procedural audio (FUGITIVE_AUDIO): original WebAudio music, ambience
   and effects; no samples/files/network. Context unlocks on gesture. */
window.FUGITIVE_AUDIO=(()=>{
let ctx,master,music,amb,sfxBus,noiseBuf,wind,water,city,portalOsc,portalGain;
let muted=false,volume=.8,tension=0,nextBar=0,bar=0,side=1;
let scene={mode:"menu",level:0,water:false,crowd:0};const{max,min,random,pow}=Math;
const roots=[196,174.6,220,164.8,185,207.7,146.8,155.6,174.6,130.8],scale=[0,3,5,7,10,12,15];
const now=()=>ctx?ctx.currentTime:0,ramp=(p,v,t=.25)=>{if(ctx)p.setTargetAtTime(v,now(),t);};
function unlock(){try{if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
ctx=new AC();master=ctx.createGain();master.gain.value=muted?0:volume;
master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
const bus=v=>{const g=ctx.createGain();g.gain.value=v;g.connect(master);return g;};
music=bus(.5);amb=bus(.55);sfxBus=bus(.9);
noiseBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;
wind=loop("bandpass",420,.018);water=loop("bandpass",1150,0);city=loop("lowpass",360,.012);
portalOsc=ctx.createOscillator();portalOsc.frequency.value=98;
const sh=ctx.createOscillator(),sg=ctx.createGain();sh.type="triangle";sh.frequency.value=392;sg.gain.value=.18;
portalGain=ctx.createGain();portalGain.gain.value=0;
portalOsc.connect(portalGain);sh.connect(sg).connect(portalGain);portalGain.connect(amb);
portalOsc.start();sh.start();nextBar=now()+.1;setInterval(schedule,240);}
if(ctx.state==="suspended")ctx.resume();return true;}catch(e){return false;}}
function loop(type,freq,gain){const src=ctx.createBufferSource();src.buffer=noiseBuf;src.loop=true;
const f=ctx.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=.6;
const g=ctx.createGain();g.gain.value=gain;src.connect(f).connect(g).connect(amb);src.start();return{g};}
function tone(freq,dur,o={}){if(!ctx||muted)return;const t=now()+(o.at||0),osc=ctx.createOscillator(),g=ctx.createGain();
osc.type=o.type||"sine";osc.frequency.setValueAtTime(freq,t);
if(o.slide)osc.frequency.exponentialRampToValueAtTime(max(35,freq+o.slide),t+dur);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.gain||.05,t+(o.attack||.008));
g.gain.exponentialRampToValueAtTime(.0001,t+dur);osc.connect(g).connect(o.dest||sfxBus);
osc.start(t);osc.stop(t+dur+.05);}
function burst(dur,freq,gain,type="bandpass",slide=0){if(!ctx||muted)return;const t=now(),src=ctx.createBufferSource();
src.buffer=noiseBuf;src.playbackRate.value=.8+random()*.4;
const f=ctx.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(freq,t);
if(slide)f.frequency.exponentialRampToValueAtTime(max(60,freq+slide),t+dur);
const g=ctx.createGain();g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
src.connect(f).connect(g).connect(sfxBus);src.start(t,random());src.stop(t+dur+.05);}
function schedule(){if(!ctx)return;if(muted||ctx.state!=="running"){nextBar=now();return;}
while(nextBar<now()+.7){const at=max(0,nextBar-now()),root=roots[scene.level]||196;
const base=root*pow(2,[0,-4,3,-2][bar%4]/12),menu=["menu","map","help"].includes(scene.mode);
for(const semi of[0,3,7])tone(base*pow(2,semi/12),4.4,{type:"triangle",gain:menu?.026:.018,at,dest:music,attack:1.1});
tone(base/2,4.2,{gain:.035,at,dest:music,attack:.4});
for(let i=0;i<(menu?3:2);i++){if(random()<.28)continue;
const semi=scale[(bar*2+i*3+scene.level)%scale.length]+12;
tone(base*pow(2,semi/12),1.5,{gain:.026,at:at+.7+i*1.35,dest:music,attack:.02});}
if(tension>.25)for(let i=0;i<4;i++)tone(base*2,.16,{type:"triangle",gain:.012+tension*.02,at:at+i,dest:music});
if(bar%4===3)tone(base*4,2.2,{gain:.012,at:at+2.6,dest:music});
bar++;nextBar+=4;}}
function setScene(next){scene={...scene,...next};if(!ctx)return;
ramp(wind.g.gain,scene.mode==="menu"?.012:.02,1.2);ramp(water.g.gain,scene.water?.035:0,1.2);
ramp(city.g.gain,.006+min(.02,(scene.crowd||0)*.0008),1.2);}
function update(s){tension=max(0,min(1,s.tension||0));if(!ctx)return;
ramp(portalGain.gain,max(0,min(1,s.portalNear||0))*(s.portalOpen?.055:.025),.35);
portalOsc.frequency.setTargetAtTime(s.portalOpen?130.8:98,now(),.4);
ramp(music.gain,.42+tension*.25,.5);}
const sfx={click:()=>tone(660,.08,{type:"triangle",gain:.045}),
dialog:()=>tone(520+random()*90,.09,{type:"triangle",gain:.028}),
objective:()=>{tone(784,.18,{gain:.06});tone(1046,.28,{gain:.055,at:.11});},
portal:()=>{tone(392,.9,{gain:.07,slide:520});burst(.7,900,.035,"bandpass",1400);},
alarm:()=>{tone(880,.24,{type:"square",gain:.035,slide:-220});tone(659,.3,{type:"square",gain:.028,at:.13,slide:-160});},
suspicious:()=>tone(587,.16,{type:"triangle",gain:.035,slide:120}),
caught:()=>tone(220,.45,{type:"sawtooth",gain:.05,slide:-120}),
veil:()=>{tone(1180,.32,{gain:.04,slide:-560});burst(.28,2400,.018,"highpass",-1200);},
whoosh:()=>burst(.22,650,.075,"bandpass",1500),
chirp:()=>{tone(1320,.09,{gain:.05,slide:240});tone(1560,.11,{gain:.045,at:.1,slide:180});},
bark:()=>{burst(.12,850,.07,"bandpass",-350);tone(740,.13,{type:"triangle",gain:.045,slide:-260});},
victory:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.55,{type:"triangle",gain:.055,at:i*.14}))};
function step(surface,speed,crouch){if(!ctx||muted||speed<.4)return;side*=-1;
const v=(crouch?.012:.022)*min(1.5,speed/5);
if(surface==="water")burst(.16,950,v*1.5,"bandpass",-450);
else if(surface==="stone"){burst(.07,1500+side*180,v,"highpass");tone(105,.06,{gain:v*.5});}
else if(surface==="wood")tone(150+side*18,.09,{type:"triangle",gain:v});
else burst(.1,520,v*.8,"lowpass");}
return{unlock,setScene,update,step,sfx,
setMuted(v){muted=!!v;if(master)ramp(master.gain,muted?0:volume,.08);if(!muted)unlock();},
setVolume(v){volume=max(0,min(1,v));if(master&&!muted)ramp(master.gain,volume,.08);},
get state(){return ctx?ctx.state:"locked";},get muted(){return muted;},get volume(){return volume;}};
})();
