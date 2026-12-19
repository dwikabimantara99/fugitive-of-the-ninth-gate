/* Characters: GLB hero/wardens/crowd/NPCs/Moth + fallback mannequin. */
(function(){
"use strict";
var{PI,sin,cos,abs,max,exp,hypot}=Math;
var counter=0,_e=null,_q=null,
cl=function(v,a,b){return v<a?a:v>b?b:v;},lp=function(a,b,t){return a+(b-a)*t;},
dp=function(a,b,l,dt){return lp(a,b,1-exp(-l*dt));},
sm=function(a,b,v){var t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t);},
wr=function(a){while(a>PI)a-=6.2832;while(a<-PI)a+=6.2832;return a;},
wb=function(t,s){return sin(t*.9+s)*.6+sin(t*1.73+s*2.1)*.4;},
ASSET={hero:"kael",npc:"warden",lod:"warden"},
HEIGHT={kael:1.8,corin:1.88,guard:1.9,elite:1.95,child:1.24,ansel:1.77,chancellor:1.85,moth:.5};
function mat(T,c,r,e,ei){return new T.MeshStandardMaterial({color:c,
roughness:r==null?.85:r,metalness:.02,emissive:e||0,emissiveIntensity:ei||0});}
function ms(T,g,m,x,y,z){var o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);
o.castShadow=o.receiveShadow=true;return o;}
function st0(s){return{seed:s,lt:null,sp:0,cr:0,cyc:s%1,it:s,py:null,yv:0,ac:0,
dash:0,dT:0,scan:0,sg:0,stt:0,br:s,cx:.15,cv:0,cz:0,lag:0,
cm:.94+(s%7)*.02,am:.93+(s%5)*.035};}
function mk(T,opt){opt=opt||{};counter++;
var key=(opt.helmet||opt.lamp)?"guard":(opt.role==="civilian"||opt.role==="crowd")?
(opt.female?"civilianf":"civilian"):ASSET[opt.role]||opt.role;
var A=window.FUGITIVE_ASSETS;
if(key&&A&&A[key]&&window.FUGITIVE_GLB){
var model=window.FUGITIVE_GLB.buildModel(A[key],opt.height||HEIGHT[key]||1.68);
model.root.traverse(function(o){if(!o.isMesh||!o.material||!o.material.color)return;
var n=o.material.name||"";
if(opt.role==="hero")o.material.color.setRGB(...(/coat/i.test(n)?[.55,.52,.49]:[.72,.68,.64]));
else if(key==="guard"&&/Steel/.test(n)){o.material.color.multiplyScalar(.45);o.material.roughness=.85;o.material.metalness=.15;}
else if(key==="guard"&&/Skin/.test(n))o.material.color.multiplyScalar(.7);
if(opt.role==="civilian"||opt.role==="crowd")o.castShadow=false;});
var bones={};(model.bones||[]).forEach(function(b){bones[b.name]=b;});
for(var k in model.actions){var a=model.actions[k];
a.enabled=true;a.setEffectiveWeight(k==="Idle"?1:0);a.play();}
model.root.userData={role:opt.role||key,model:model,bones:bones,st:st0(counter*1.618)};
var blob=new T.Mesh(new T.CircleGeometry(.42,20),new T.MeshBasicMaterial(
{color:0x000000,transparent:true,opacity:.34,depthWrite:false}));
blob.rotation.x=-PI/2;blob.position.y=.02;blob.renderOrder=2;
model.root.add(blob);return model.root;}
/* Fallback mannequin. */
var isHero=opt.role==="hero",isWarden=!!(opt.helmet||opt.lamp),
role=isHero?"hero":isWarden?"warden":"crowd",cloak=opt.cloak==null?0x4361ee:opt.cloak,
B=function(w,h,d,m,x,y,z){return ms(T,new T.BoxGeometry(w,h,d),m,x,y,z);},
M=function(c,r,e,ei){return mat(T,c,r,e,ei);},
cloakM=M(cloak,.88),cloakD=M(cloak,.95),legsM=M(0x333338,.9),
skinM=M(opt.skin==null?0xe0ac82:opt.skin,.62),
fig=new T.Group(),rig=new T.Group();fig.add(rig);
var base=isHero?.88:isWarden?.98:.84;rig.scale.set(base*.96,base,base*.92);
function limb(sx,hip){var p=new T.Group();p.position.set(sx*(hip?.13:.34),hip?1.02:1.72,0);
p.add(B(hip?.17:.14,hip?.92:.8,hip?.19:.16,hip?legsM:cloakM,hip?0:sx*.03,hip?-.46:-.4,0));
if(hip)p.add(B(.13,.1,.33,legsM,0,-.95,.07));
var f=new T.Group();f.position.y=hip?-.48:-.42;p.add(f);
p.userData[hip?"shin":"fore"]=f;rig.add(p);return p;}
var legL=limb(-1,1),legR=limb(1,1),armL=limb(-1,0),armR=limb(1,0),tails=[];
armL.rotation.z=-.2;armR.rotation.z=.2;
var chest=B(.44,.66,.27,cloakM,0,1.45,0);
rig.add(B(.34,.2,.23,cloakD,0,1.06,0),chest);
[-1,1].forEach(function(sx){var p=new T.Group();p.position.set(sx*.16,1.14,-.16);
p.add(B(.2,.92,.04,cloakD,0,-.46,-.06));rig.add(p);tails.push(p);});
if(opt.lamp)armR.userData.fore.add(B(.23,.36,.23,M(0xffd98a,.3,0xffb703,1.6),.03,-.58,.08));
var head=new T.Group();head.position.set(0,1.94,0);rig.add(head);
var skull=ms(T,new T.SphereGeometry(.13,14,11),skinM,0,.16,0);
skull.scale.set(.88,1.12,.94);head.add(skull,
B(.3,.16,.3,opt.helmet?M(0xc9a24d,.4):cloakD,0,.3,-.02));
fig.userData={role:role,st:st0(counter*2.7),parts:{armL:armL,armR:armR,legL:legL,legR:legR,
rig:rig,head:head,chest:chest,tails:tails}};
return fig;}
/* Shared gait state. */
function gt(u,fig,speed,t,crouch,opt){opt=opt||{};
var dt=u.lt==null?.016:cl(t-u.lt,0,.05);u.lt=t;
var prev=u.sp;u.sp=dp(u.sp,max(0,speed||0),9,dt);
u.ac=dp(u.ac,dt>0?cl((u.sp-prev)/dt,-14,14):0,8,dt);
u.cr=dp(u.cr,crouch?1:0,7,dt);
if(u.py==null)u.py=fig.rotation.y;
u.yv=dp(u.yv,dt>0?wr(fig.rotation.y-u.py)/dt:0,8,dt);
u.py=fig.rotation.y;u.lag=dp(u.lag,cl(-u.yv*.07,-.22,.22),6,dt);
if(u.dT>0)u.dT=max(0,u.dT-dt);
var dTgt=opt.dash!=null?cl(opt.dash,0,1):(u.dT>0||fig.userData.dash)?1:0;
u.dash=dp(u.dash,dTgt,dTgt>u.dash?16:6,dt);
var sp=u.sp,cr=u.cr,dash=u.dash,mv=sm(.1,.85,sp),rw=sm(2.3,3.7,sp+dash*3);
u.cyc=(u.cyc+dt*((cl(.6+.27*sp,.75,2.9)*(1-cr*.18)*u.cm+dash*.62)*mv+.002))%1;u.it+=dt;
var ph=u.cyc*6.2832,alert=opt.alert!=null?cl(opt.alert,0,1):
/guard|elite|corin|warden/.test(fig.userData.role||"")?.45:.12;
u.stt-=dt;
if(u.stt<=0){u.stt=.7+((u.seed*37+u.it*13)%1)*1.1;
u.sg=wb(u.it*.7,u.seed)*((1-mv)*(.3+alert*.35)+mv*alert*.22);}
u.scan=dp(u.scan,u.sg,7,dt);
u.br+=dt*6.2832*(.2+sp*.045+alert*.1);
u.cv+=(((.08+sp*.035+dash*.55-u.ac*.025)-u.cx)*42-u.cv*7.5)*dt;
u.cx+=u.cv*dt;u.cz=dp(u.cz,sin(ph)*.06*mv,10,dt);
return{t:t,sp:sp,cr:cr,dash:dash,mv:mv,rw:rw,ph:ph,s:sin(ph),c:cos(ph),
amp:mv*u.am,br:sin(u.br),
lean:.02+sp*.015+rw*.05+cr*.1+cl(u.ac*.02,-.08,.14)+dash*.46,
bank:cl(-u.yv*sp*.02,-.16,.16),lead:cl(u.yv*.14,-.4,.4)+(opt.look||0),
boost:cl((sp-2.6)*.06,0,.3)+cr*cl((sp-1)*.1,0,.22)+dash*.26,
sy:u.scan,scp:alert*.1-mv*.03+wb(t*.5,u.seed+4)*.03*(1-mv),
cx:u.cx,cz:u.cz,lag:u.lag};}
function dl(T,o,x,y,z){if(!o)return;if(!_e){_e=new T.Euler();_q=new T.Quaternion();}
_e.set(x||0,y||0,z||0);_q.setFromEuler(_e);o.quaternion.multiply(_q);}
function sr(o,x,y,z){if(o)o.rotation.set(x||0,y||0,z||0);}
/* Pose solver: procedural gait over phase-locked clips. Limit: no
   foot-IK/terrain planting; cadence matching limits skating, feet
   can still slide on slopes and sharp turns. */
function ps(T,P,G,F,rest){
var s=G.s,c=G.c,amp=G.amp,cr=G.cr,dash=G.dash,
put=function(o,x,y,z){if(!o)return;
if(rest&&rest[o.name])o.quaternion.copy(rest[o.name]);
if(F||rest)dl(T,o,x,y,z);else sr(o,x,y,z);};
put(P.hp,G.lean*.3,s*(F?.07:.045)*amp+G.lag,c*(F?.045:.03)*amp+G.bank*.7);
if(P.hp&&P.hy!=null){P.hp.position.y=P.hy+((1-abs(c))*(.012+.02*G.rw)-.012)*amp
+G.br*.006*(1-G.mv)-cr*.2-dash*.05;P.hp.position.x=s*.025*amp;}
put(P.spn,G.lean*.35,-s*.035*amp,-G.bank*.3-c*.015*amp);
put(P.to,G.lean*(F?.55:.5)+G.br*.016,-s*(.05+.06*G.rw)*amp,-c*(F?.035:.025)*amp-G.bank*.5);
if(P.to&&F===0){var cs=1+G.br*.013;P.to.scale.set(cs,1,cs);}
put(P.nk,-G.lean*.3+G.scp*.4,G.sy*.4+G.lead*.4,-G.bank*.3);
put(P.hd,-G.lean*.45+G.scp*.6-dash*.2,G.sy*.6+G.lead*.6,-c*.025*amp-G.bank*.4);
var armAmp=(F?.34+.3*G.rw:.3+.24*G.rw)*amp*(1-cr*.3),
swing=(F?.42+.31*G.rw+G.boost:.52+.3*G.rw+G.boost*.5)*amp*(1-cr*.3),
flex=(F?.12+.5*G.rw:.38+.42*G.rw)+dash*(F?.5:.42);
for(var i=0;i<2;i++){var sg=i?-1:1,pin=i&&P.pin?.3:1;
put(P.arm[i],lp(-sg*s*armAmp*pin-cr*(F?.35:0)-(i&&P.pin&&F?.45:0),F?1.05:1.02+i*.22,dash),
0,-sg*(P.spl||0)+s*.04*amp);
put(P.fo[i],lp(F?-.38-(.5+.05*sg)*G.rw*amp*pin-(.5+sg*.5*s)*.25*amp-cr*.3:
-(.12+.05*sg+.27*G.rw)*(.5+sg*.5*s)*amp*pin-.06*(1-G.mv)*(1-i),F?-.12:.28+i*.02,dash),0,0);
put(P.sh&&P.sh[i],0,-sg*s*.05*amp,sg*(.05+G.br*.02)-s*.04*amp);
put(P.lg[i],sg*s*swing-cr*(F?.72:0),0,0);
put(P.sn[i],max(0,-sg*c)*flex*amp+cr*(F?1.02:0),0,0);
put(P.ft&&P.ft[i],(.3*max(0,sg*s)-.16*max(0,-sg*s))*amp-cr*(F?.38:.2),0,0);
put(P.ct&&P.ct[i],G.cx,sg*G.cz,sg*.03+s*.04*amp);}}
function skin(T,fig,G){var u=fig.userData,st=u.st,act=u.model.actions,B=u.bones,
sneakW=sm(.15,1.2,G.sp),
w={Idle:(1-G.cr)*(1-G.mv),Walk:(1-G.cr)*G.mv*(1-G.rw),Run:(1-G.cr)*G.mv*G.rw,
CrouchIdle:G.cr*(1-sneakW),Sneak:G.cr*sneakW};
for(var k in w){var a=act[k];if(!a)continue;
a.enabled=true;a.setEffectiveWeight(lp(w[k],k==="Run"?1:0,G.dash));
var d=a.getClip().duration;a.time=k==="Idle"||k==="CrouchIdle"?st.it%d:st.cyc*d;}
if(u.model.mixer)u.model.mixer.update(0);
if(B.Hips){if(u.hipY==null)u.hipY=B.Hips.position.y;
var hy=u.hipY/.903;
B.Hips.position.set(G.s*.02*G.amp+wb(G.t*.4,st.seed)*.012*(1-G.mv),
(w.Idle*.903+w.Walk*.89+w.Run*.893+w.CrouchIdle*.711+w.Sneak*.89)*hy
-G.cr*G.mv*.13*hy-G.dash*.05+(1-abs(G.c))*.008*G.rw*G.amp,
w.CrouchIdle*-.126*hy);}
var pr=function(n){return[B[n+".L"],B[n+".R"]];};
ps(T,{hp:B.Hips,hy:B.Hips?B.Hips.position.y:null,spn:B.Spine,to:B.Chest,nk:B.Neck,hd:B.Head,arm:pr("UpperArm"),
fo:pr("Forearm"),sh:pr("Shoulder"),lg:pr("Thigh"),sn:pr("Shin"),
ft:pr("Foot"),ct:pr("Coat"),pin:/guard|elite|corin/.test(u.role)},G,0,null);}
function seg(T,fig,G){var u=fig.userData,pp=u.model.parts;
if(!u.pose){var rest={};for(var k in pp)rest[k]=pp[k].quaternion.clone();
var pr=function(n){return[pp[n+"L"],pp[n+"R"]];};
u.pose={rest:rest,P:{hp:pp.Hips,hy:pp.Hips?pp.Hips.position.y:.9,to:pp.Torso,
nk:pp.Neck,hd:pp.Head,arm:pr("Arm"),fo:pr("Forearm"),lg:pr("Thigh"),
sn:pr("Shin"),ft:pr("Foot"),ct:[pp.CoatSkirt,null],pin:true}};}
ps(T,u.pose.P,G,1,u.pose.rest);}
function fall(T,fig,G){var p=fig.userData.parts;
ps(T,{hd:p.head,arm:[p.armL,p.armR],fo:[p.armL.userData.fore,p.armR.userData.fore],
lg:[p.legL,p.legR],sn:[p.legL.userData.shin,p.legR.userData.shin],spl:.2},G,1,null);
p.rig.position.y=(1-abs(G.c))*(.018+.024*G.rw)*G.amp+G.br*.008*(1-G.mv)-G.cr*.34-G.dash*.04;
p.rig.position.x=G.s*.03*G.amp;
p.rig.rotation.set(G.lean*.8,G.s*.09*G.amp+G.lag,G.c*.04*G.amp+G.bank*.8);
var cs=1+G.br*.018;p.chest.scale.set(cs,1,cs);
p.tails.forEach(function(tail,i){tail.rotation.x=G.cx+sin(G.ph+i*.7)*.08*(.3+G.amp);
tail.rotation.z=(i-.5)*.1+G.cz;});}
/* Moth quadruped: parts re-pivoted once (geometry in model space). */
var PIVOT={Body:[0,.34,0],HeadEars:[0,.48,.26],Eyes:[0,.48,.26],LegsPaws:[0,.19,0],
TailLeft:[.05,.4,-.2],TailRight:[-.05,.4,-.2],EarBell:[.11,.6,.26]};
function mst(root){root.rotation.order="YXZ";if(root.userData.__moth)return root.userData.__moth;
var P={};root.traverse(function(o){if(PIVOT[o.name]&&!P[o.name])P[o.name]=o;});
for(var k in P){var o=P[k],pv=PIVOT[k];o.position.set(pv[0],pv[1],pv[2]);
o.children.forEach(function(ch){ch.position.set(-pv[0],-pv[1],-pv[2]);});}
return root.userData.__moth={P:P,lt:null,sp:0,cyc:0,yaw:null,yv:0,px:null,pz:null,
gy:null,sit:0,scan:0,sg:0,stt:0,br:0,tx:0,tv:0,seed:counter*2.39};}
function moth(T,m,opt){opt=opt||{};var u=mst(m),P=u.P,
t=opt.t!=null?opt.t:(u.lt||0)+.016,dt=u.lt==null?.016:cl(t-u.lt,0,.05);u.lt=t;
var x=opt.x!=null?opt.x:m.position.x,z=opt.z!=null?opt.z:m.position.z;
if(opt.groundY!=null)u.gy=opt.groundY;
if(u.gy==null)u.gy=m.position.y;
var spT=opt.speed!=null?opt.speed:(u.px==null||dt<=0?0:hypot(x-u.px,z-u.pz)/dt);
u.px=x;u.pz=z;u.sp=dp(u.sp,max(0,spT),8,dt);
var yawT=opt.yaw!=null?opt.yaw:m.rotation.y;
if(u.yaw==null)u.yaw=yawT;
var dy=wr(yawT-u.yaw);u.yaw+=dy*(1-exp(-8*dt));
u.yv=dp(u.yv,dt>0?dy/dt:0,8,dt);
var mode=opt.mode||"auto";
u.sit=dp(u.sit,mode==="sit"||(mode==="auto"&&u.sp<.12)?1:0,5,dt);
var mv=sm(.08,.5,u.sp)*(1-u.sit),bw=mode==="bound"?1:mode==="trot"?0:sm(1.5,2.6,u.sp);
u.cyc=(u.cyc+dt*lp(2.3,1.55,bw)*mv)%1;
var ph=u.cyc*6.2832,s=sin(ph),c=cos(ph);
u.br+=dt*6.2832*(.24+u.sp*.06);var br=sin(u.br);
u.stt-=dt;
if(u.stt<=0){u.stt=.8+((u.seed+u.br)%1)*1.4;u.sg=wb(t*.6,u.seed)*(.12+.5*u.sit);}
u.scan=dp(u.scan,u.sg,10,dt);
u.tv+=(((.25+u.sp*.16+bw*.45*mv)-u.tx)*36-u.tv*6.5)*dt;u.tx+=u.tv*dt;
var hop=bw*max(0,s)*.17*mv+(1-bw)*abs(s)*.018*mv,
pitch=lp(c*.055,-s*.34,bw)*mv-u.sit*.55,
roll=s*.07*(1-bw*.5)*mv+cl(-u.yv*u.sp*.03,-.14,.14);
m.position.set(x,u.gy+hop-u.sit*.05,z);m.rotation.set(pitch,u.yaw,roll);
var sq=1+bw*mv*(s>0?.07:-.09)+br*.015*u.sit;
if(P.Body)P.Body.scale.set(sq>1?.97:1.03,sq,1);
sr(P.LegsPaws,-pitch*.55+lp(-c*.09,s*.16,bw)*mv,0,-roll*.7);
var hP=-pitch*.72+u.sit*.34+br*.02,hY=u.scan+cl(u.yv*.12,-.35,.35);
sr(P.HeadEars,hP,hY,wb(t*.8,u.seed+2)*.04*u.sit);
sr(P.Eyes,hP,hY,0);
sr(P.EarBell,hP+sin(ph*2+1)*.16*mv+br*.05*u.sit,hY,sin(t*4.2)*.1*(.3+mv));
var wag=sin(t*(2+u.sit*3)+u.seed)*(.08+.22*u.sit)+s*.1*mv;
sr(P.TailLeft,u.tx,wag+u.sit*.55,0);sr(P.TailRight,u.tx,-wag-u.sit*.55,0);
return m;}
function anim(T,fig,speed,t,crouch,opt){
if(!fig||!fig.userData)return;var u=fig.userData;
if(u.role==="moth"){moth(T,fig,{speed:speed,t:t,groundY:opt&&opt.groundY,
yaw:opt&&opt.yaw,mode:opt&&opt.mode});return;}
if(!u.st)u.st=st0(counter++);
var G=gt(u.st,fig,speed,t,crouch,opt);
if(u.model&&u.model.actions&&Object.keys(u.model.actions).length)skin(T,fig,G);
else if(u.model&&u.model.parts)seg(T,fig,G);
else if(u.parts)fall(T,fig,G);}
function sdash(fig,sec){if(fig&&fig.userData){
if(!fig.userData.st)fig.userData.st=st0(counter++);
fig.userData.st.dT=max(0,sec||.32);}}
window.CHARACTERS={makeFigure:mk,animate:anim,animateMoth:moth,setDash:sdash};
if(typeof module!=="undefined"&&module.exports)module.exports=window.CHARACTERS;
})();
