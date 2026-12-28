const COIN='<svg class="coin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#f2a900" stroke="#a86400" stroke-width="1.5"/><circle cx="12" cy="12" r="8" fill="#ffd93b" stroke="#fff3a8" stroke-width="1.2"/><path d="M12 6l1.7 3.800 4.100.4-3.100 2.700.9 4.100-3.600-2.100-3.600 2.100.9-4.100-3.100-2.700 4.100-.4z" fill="#e89500"/></svg>';
const $=i=>document.getElementById(i),T=THREE;
const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));document.body.prepend(ren.domElement);
const scene=new T.Scene();scene.background=new T.Color(0x8fd0ee);scene.fog=new T.Fog(0x8fd0ee,35,80);
const cam=new T.PerspectiveCamera(75,1,.1,100);cam.rotation.order='YXZ';
function size(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}onresize=size;size();
scene.add(new T.HemisphereLight(0xffffff,0x556644,1));const sun=new T.DirectionalLight(0xffffff,.5);sun.position.set(3,8,5);scene.add(sun);
const cube=new T.BoxGeometry(1,1,1),mats={};
const mat=c=>mats[c]||(mats[c]=new T.MeshLambertMaterial({color:c}));
function box(x,y,z,w,h,d,c,p=scene){const m=new T.Mesh(cube,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m}
const walls=[],meshes=[];
ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.15;scene.fog=new T.Fog(0xbfe3f5,40,95);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;sun.castShadow=true;sun.intensity=.75;sun.position.set(14,30,9);sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36});sun.shadow.bias=-.002;
const texs={};function tex(k,col){const key=k+col;if(texs[key])return texs[key];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.scale(2,2);x.fillStyle=col;x.fillRect(0,0,64,64);
 for(let i=0;i<500;i++){x.fillStyle=Math.random()<.5?'#0000001c':'#ffffff18';x.fillRect(Math.random()*64|0,Math.random()*64|0,2,k=='grass'?5:2)}
 x.strokeStyle='#0006';x.lineWidth=3;if(k=='brick')for(let r=0;r<4;r++){x.strokeRect(0,r*16,64,16);for(let i=r%2*16;i<64;i+=32)x.strokeRect(i,r*16,1,16)}
 if(k=='crate'){x.lineWidth=7;x.strokeRect(3,3,58,58);x.beginPath();x.moveTo(6,6);x.lineTo(58,58);x.stroke()}
 if(k=='stone'){x.strokeRect(0,0,64,64);x.fillStyle='#0005';for(const p of[5,57])for(const q of[5,57])x.fillRect(p,q,3,3)}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ren.capabilities.getMaxAnisotropy();return texs[key]=t}
function solid(x,y,z,w,h,d,t){const geo=new T.BoxGeometry(w,h,d),uv=geo.attributes.uv,f=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<24;i++)uv.setXY(i,uv.getX(i)*f[i/4|0][0]/1.5,uv.getY(i)*f[i/4|0][1]/1.5);
 const m=new T.Mesh(geo,new T.MeshLambertMaterial({map:t}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;scene.add(m);m.add(new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:0x1b232b,transparent:true,opacity:.45})));return m}
function wall(x,z,w,d,h,c,y=0){const kind=c==0x9a8a72?'brick':c==0xb98b4e||c==0xa97b40?'crate':'stone';meshes.push(solid(x,y+h/2,z,w,h,d,tex(kind,'#'+c.toString(16).padStart(6,'0'))));walls.push([x-w/2,x+w/2,y,y+h,z-d/2,z+d/2])}
solid(0,-.5,0,50,1,50,tex('grass','#5f9a43'));
{const c=document.createElement('canvas');c.width=2;c.height=128;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#2f6fc4');gr.addColorStop(.55,'#bfe3f5');x.fillStyle=gr;x.fillRect(0,0,2,128);scene.background=new T.CanvasTexture(c)}
for(let i=0;i<14;i++){const a=i/14*6.28;box(Math.cos(a)*38,3,Math.sin(a)*38,6,8+i%4*3,6,[0x8894a5,0xa59a8a,0x6f7f95][i%3]);box(Math.cos(a+.2)*31,16+i%3,Math.sin(a+.2)*31,5,.8,3,0xffffff)}
for(const s of[-1,1]){wall(s*25,0,1,51,4,0x8a8f99);wall(0,s*25,51,1,4,0x8a8f99);
 wall(s*10,s*10,7,1,3,0x9a8a72);wall(s*13,s*7,1,5,3,0x9a8a72);wall(-s*12,s*12,4,4,1,0xb98b4e);wall(-s*12,s*13,4,2,1,0xa97b40,1);
 wall(0,s*15,8,1,1.2,0xd9c27a);wall(s*17,0,1,8,2.5,0x5b7fa6);wall(s*5,-s*3,2,2,1,0xb98b4e)}
wall(0,0,4,4,2,0x777d88);wall(2.5,0,1,2,1,0x999fa8);
const spawns=[[-21,-21],[21,21],[-21,21],[21,-21],[0,-21],[0,21],[-21,0],[21,0]];
const GUNS=[{n:'AKM',dmg:18,head:36,cd:.13,mag:30,fov:75},{n:'AWM',dmg:50,head:100,cd:.98,mag:5,fov:75}];
const me={p:new T.Vector3(),vy:0,yaw:0,pit:0,hp:100,k:0,d:0,g:0,ammo:[30,5],rel:0,cd:0,ground:true,dead:0,safe:0};
const id=Math.random().toString(36).slice(2,10),peers={};let cli,base,name,playing=false;
const gunModel=new T.Group(),akm=new T.Group(),awm=new T.Group();gunModel.add(akm,awm);
const cyl=(p,r,l,z,y,c)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,l,10),mat(c));o.rotation.x=Math.PI/2;o.position.set(.25,y,z);p.add(o)};
const part=(p,y,z,w,hh,d,c,rx=0)=>{box(.25,y,z,w,hh,d,c,p).rotation.x=rx};
const WD=0x8b4a1f,MT=0x2b2d30,DK=0x141517,OL=0x4d5b32;
part(akm,-.22,-.45,.09,.11,.42,MT);part(akm,-.155,-.47,.06,.03,.34,DK);part(akm,-.24,-.13,.08,.12,.26,WD,.18);part(akm,-.225,-.74,.095,.09,.2,WD);part(akm,-.165,-.74,.06,.045,.2,WD);
cyl(akm,.022,.34,-.98,-.2,MT);cyl(akm,.016,.2,-.86,-.155,DK);part(akm,-.155,-1.08,.02,.09,.025,DK);part(akm,-.13,-.56,.035,.035,.05,DK);part(akm,-.35,-.34,.06,.14,.07,WD,-.35);
for(let k=0;k<4;k++)part(akm,-.3-k*.055,-.56-k*k*.012,.055,.075,.11,0x3a3c40,.14*k);
part(awm,-.23,-.45,.1,.12,.55,OL);part(awm,-.25,-.08,.09,.17,.3,OL);part(awm,-.17,-.12,.075,.05,.18,DK);part(awm,-.34,-.27,.07,.12,.09,OL,-.3);part(awm,-.23,.08,.1,.19,.04,DK);part(awm,-.225,-.82,.08,.07,.24,OL);
cyl(awm,.022,.75,-1.3,-.2,MT);cyl(awm,.034,.13,-1.71,-.2,DK);cyl(awm,.038,.34,-.48,-.075,DK);cyl(awm,.055,.11,-.7,-.075,DK);cyl(awm,.05,.08,-.29,-.075,DK);part(awm,-.125,-.4,.03,.06,.04,MT);part(awm,-.125,-.58,.03,.06,.04,MT);part(awm,-.32,-.55,.065,.09,.13,DK);
box(.33,-.19,-.3,.09,.025,.025,MT,awm);box(.37,-.21,-.3,.04,.04,.04,DK,awm);for(const s of[-.04,.04]){box(.25+s,-.33,-.92,.018,.18,.018,DK,awm).rotation.z=s*5}
for(const p of[akm,awm]){box(.27,-.33,p==akm?-.72:-.8,.11,.1,.13,0xe8b98f,p);box(.33,-.4,-.3,.13,.13,.22,0x3b4636,p)}
const muzzle=box(.25,-.2,-1.2,.14,.14,.14,0xffee55,gunModel);muzzle.visible=false;cam.add(gunModel);scene.add(cam);
function feed(t,ice,fire){if(t.startsWith('Sen → ')){const v=t.slice(6);kill(v);t=name+' → '+v;ice=skinOn();fire=fireOn()}const e=document.createElement('div');e.textContent=fire?'🔥 '+t+' 🔥':ice?'❄ '+t+' ❄':t;if(fire)e.className='alev';else if(ice)e.className='buz';$('feed').append(e);setTimeout(()=>e.remove(),4000);if((ice||fire)&&t.includes(' → '))announce(t.split(' → '),!!fire)}
function spawn(){let best=spawns[0],bd=-1;for(const s of spawns){let m=999;for(const q of Object.values(peers))m=Math.min(m,Math.hypot(q.g.position.x-s[0],q.g.position.z-s[1]));m+=Math.random()*8;if(m>bd){bd=m;best=s}}
 me.p.set(best[0],0,best[1]);me.yaw=Math.atan2(best[0],best[1]);me.pit=0;me.vy=0;me.streak=0;me.crouch=false;me.eye=1.6;$('crch').classList.remove('on');me.hp=100;me.frz=0;me.dead=0;me.safe=2;me.ammo=[30,5];me.rel=0}
function send(t,o,opt){if(cli&&cli.connected)cli.publish(base+t,JSON.stringify(Object.assign({id},o)),opt)}
function peer(i,n){let q=peers[i];if(q)return q;const g=new T.Group();let h=0;for(const c of i)h=(h*31+c.charCodeAt(0))%360;const col=new T.Color().setHSL(h/360,.7,.5).getHex();
 const add=(geo,c,x,y,z,p=g)=>{const o=new T.Mesh(geo,mat(c));o.position.set(x,y,z);p.add(o);return o},cy=(a,b,l,c,x,y,z,p)=>add(new T.CylinderGeometry(a,b,l,8),c,x,y,z,p),sph=(r,c,x,y,z,p)=>add(new T.SphereGeometry(r,10,8),c,x,y,z,p);
 const SK_=0xd9a378,PN=0x3b4434,DK_=0x1d2023,VS=0x2c3527;
 const legs=[-.16,.16].map(x=>{const l=new T.Group();l.position.set(x,.74,0);cy(.14,.11,.36,PN,0,-.17,0,l);sph(.11,DK_,0,-.35,-.02,l);cy(.11,.09,.3,PN,0,-.49,0,l);box(0,-.66,-.06,.22,.17,.38,DK_,l);g.add(l);return l});
 cy(.3,.24,.62,col,0,1.07,0).scale.z=.65;box(0,1.11,-.03,.52,.44,.42,VS,g);box(0,.76,0,.5,.12,.36,DK_,g);for(const x of[-.15,0,.15])box(x,.95,-.27,.12,.18,.08,0x59643f,g);box(0,1.12,.29,.4,.46,.22,0x514a32,g);box(0,1.38,.3,.34,.1,.2,0x6b6240,g);
 for(const x of[-.36,.36]){sph(.14,col,x,1.29,0);const u=cy(.1,.08,.36,col,x*1.02,1.13,-.1);u.rotation.x=.75;const f=cy(.075,.065,.34,SK_,x*.75,1.02,-.34);f.rotation.x=1.35;f.rotation.z=x>0?-.35:.6;sph(.08,DK_,x*.45,1.04,-.5)}
 cy(.09,.1,.12,SK_,0,1.43,0);sph(.23,SK_,0,1.62,0);add(new T.SphereGeometry(.275,12,8,0,6.29,0,1.6),0x48573a,0,1.67,0);cy(.29,.29,.04,0x3a462e,0,1.67,0);box(0,1.63,-.215,.34,.09,.05,0x11161c,g);box(0,1.5,-.17,.3,.12,.1,VS,g);
 box(.14,1.06,-.5,.1,.14,.5,DK_,g);box(.14,1.08,-.9,.05,.05,.4,0x0e0f10,g);box(.14,1.02,-.2,.08,.12,.26,0x7a4a25,g);box(.14,.92,-.45,.07,.2,.1,0x33363a,g).rotation.x=.3;
 scene.add(g);q=peers[i]={g,legs,ph:0,to:new T.Vector3(0,-9,0),yaw:0,seen:Date.now(),n:String(n||'Oyuncu').slice(0,12),k:0,d:0,dead:true};q.rk=0;q.tag=new T.Sprite(new T.SpriteMaterial({transparent:true}));q.tag.position.y=2.35;q.tag.scale.set(2,.62,1);g.add(q.tag);drawTag(q);
 q.esp=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,2,1)),new T.LineBasicMaterial({color:0xff2020,depthTest:false}));q.esp.position.y=1;q.esp.renderOrder=q.tag.renderOrder=999;q.esp.visible=false;g.add(q.esp);
 g.position.copy(q.to);feed(q.n+' katıldı');return q}
function drop(i){const q=peers[i];if(!q)return;scene.remove(q.g);feed(q.n+' ayrıldı');delete peers[i]}
function onMsg(topic,buf){let m;try{m=JSON.parse(buf)}catch(e){return}if(!m||typeof m.id!='string'||m.id==id)return;const t=topic.slice(base.length);
 if(t=='bye')return drop(m.id);
 if(t=='s'){if(![m.x,m.y,m.z,m.r].every(Number.isFinite))return;const q=peer(m.id,m.n);if(q.dead)q.g.position.set(m.x,m.y,m.z);{const n=performance.now(),d=(n-(q.at||0))/1000;if(d>.02){q.v=d<.4?[(m.x-q.to.x)/d,(m.z-q.to.z)/d]:[0,0];q.at=n;q.to.set(m.x,m.y,m.z)}}if((m.rk|0)!=q.rk){q.rk=Math.max(0,Math.min(9,m.rk|0));drawTag(q)}q.yaw=m.r;q.k=m.k|0;q.d=m.d|0;q.dead=!!m.x_;q.safe=!!m.sf;q.cr=!!m.cr;q.wp=m.wp==1?1:0;q.sk=!!m.sk;q.fs=!!m.fs;if(m.sh)fired(q);q.g.scale.y=q.cr?.7:1;ice(q,!!m.fz);q.g.visible=!q.dead;q.seen=Date.now()}
 if(t=='adm')return admin(m);if(t=='c')return say(String(m.n).slice(0,12),String(m.t).slice(0,80));
 if(t=='h'&&m.to==id){me.hd=m.hd?1:0;damage(+m.dmg||0,m.id)}
 if(t=='die'){const v=peers[m.id]?peers[m.id].n:'Biri';if(m.by==id){me.k++;if(m.hs)headshot();if(fireOn()&&peers[m.id])flames(peers[m.id].g.position.clone().setY(peers[m.id].g.position.y+.6));feed('Sen → '+v)}else {const k=peers[m.by],d=peers[m.id];if(k&&k.fs&&d)flames(d.g.position.clone().setY(d.g.position.y+.6));feed((k?k.n:'Biri')+' → '+v,!!(k&&k.sk),!!(k&&k.fs));}}}
const ray=new T.Raycaster();
function shoot(){const g=GUNS[me.g];if(me.frz>0||me.dead||me.rel>0||me.cd>0)return;if(me.ammo[me.g]<=0)return reload();if(!cheat('ammo'))me.ammo[me.g]--;me.cd=g.cd;me.safe=0;gunModel.position.z=.07;me.shot=performance.now();
 const sh=box(.3,-.18,-.45,.025,.025,.07,0xd9a520,cam);let n=0;const tm=setInterval(()=>{sh.position.x+=.035;sh.position.y+=.03-n*.005;sh.rotation.x+=.6;if(++n>16){clearInterval(tm);cam.remove(sh)}},16);
 if(cheat('aim'))aim();const sp=me.g||cheat('aim')?0:.006+bloom*.0014;ray.setFromCamera({x:(Math.random()-.5)*sp,y:(Math.random()-.5)*sp*1.6},cam);if(sp){me.yaw+=(Math.random()-.5)*.012;me.pit=Math.min(1.4,me.pit+.006)}const wh=ray.intersectObjects(meshes,false)[0];let best=wh?wh.distance:90,hit=null;
 const v=new T.Vector3();
 for(const i in peers){const q=peers[i];if(q.dead||q.safe)continue;const p=q.g.position,k=q.cr?.7:1;
  for(const [y0,y1,r,head] of [[1.38,1.95,.32,true],[0,1.38,.42,false]]){const bb=new T.Box3(new T.Vector3(p.x-r,p.y+y0*k,p.z-r),new T.Vector3(p.x+r,p.y+y1*k,p.z+r));
   if(ray.ray.intersectBox(bb,v)){const d=v.distanceTo(ray.ray.origin);if(d<best){best=d;hit={i,head}}}}}
 const end=ray.ray.at(best,new T.Vector3()),b=box(end.x,end.y,end.z,.12,.12,.12,0xffee55);setTimeout(()=>scene.remove(b),90);gun(me.g,1);
 if(!cheat('aim'))me.pit=Math.min(1.4,me.pit+(me.g?.045:.006));bloom=me.g?28:Math.min(22,bloom+6);muzzle.visible=true;setTimeout(()=>muzzle.visible=false,45);
 muzzle.position.z=me.g?-1.8:-1.2;const from=new T.Vector3(.25,-.2,muzzle.position.z).applyMatrix4(cam.matrixWorld),ln=new T.Line(new T.BufferGeometry().setFromPoints([from,end]),new T.LineBasicMaterial({color:0xffe9a0}));scene.add(ln);setTimeout(()=>{scene.remove(ln);ln.geometry.dispose()},60);
 for(let i=0;i<6;i++){const s=box(end.x+Math.random()*.4-.2,end.y+Math.random()*.4-.2,end.z+Math.random()*.4-.2,.07,.07,.07,hit?0xc0271f:0xbbbbbb);setTimeout(()=>scene.remove(s),120+i*30)}
 if(hit){if(me.g&&cfg.fire)flames(end);else if(cfg.skin)crystals(end);hitFx(end,dmg0(hit,g),hit.head,me.g&&cfg.fire);const dmg=hit.head?g.head:g.dmg,q=peers[hit.i];if(q.bot){hurtBot(hit.i,dmg);if(hit.head&&q.hp<=0)headshot()}else send('h',{to:hit.i,dmg,hd:hit.head?1:0},{qos:1});
  const m=$('hm');m.style.color=hit.head?'#ff2b2b':'#fff';m.textContent=hit.head?'✖ KAFA':'✖';clearTimeout(m.t);m.t=setTimeout(()=>m.textContent='',350)}}
function reload(){if(!me.rel&&me.ammo[me.g]<GUNS[me.g].mag)me.rel=1.5}
let joy=null,look=null,firing=false,mx=0,mz=0;
const press=(el,fn)=>$(el).addEventListener('pointerdown',e=>{e.preventDefault();fn(e)});
press('joy',e=>{if(edit)return;joy=e.pointerId;move(e)});
press('fire',e=>{if(edit)return;firing=e.pointerId;look={i:e.pointerId,x:e.clientX,y:e.clientY};shoot()});
press('jump',()=>{if(me.ground&&!(me.frz>0)){if(me.crouch)return stand();me.vy=cheat('jump')?12:7;me.ground=false}});press('rel',reload);
press('scopeb',()=>{if(me.g)me.scope=!me.scope});press('gun',e=>{const s=e.target.closest('[data-g]');if(edit||!s||+s.dataset.g==me.g)return;me.g=+s.dataset.g;me.scope=false;me.rel=0;me.cd=.3;me.sw=1});
ren.domElement.addEventListener('pointerdown',e=>{look={i:e.pointerId,x:e.clientX,y:e.clientY}});
function move(e){const r=$('joy').getBoundingClientRect();let x=(e.clientX-r.x-65)/50,y=(e.clientY-r.y-65)/50,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}mx=x;mz=y;$('knob').style.transform=`translate(${x*40}px,${y*40}px)`}
addEventListener('pointermove',e=>{if(e.pointerId===joy)move(e);else if(look&&e.pointerId===look.i){const s=(me.g&&me.scope?.0018:.005)*cfg.sens;me.yaw-=(e.clientX-look.x)*s;me.pit=Math.max(-1.4,Math.min(1.4,me.pit-(e.clientY-look.y)*s));look.x=e.clientX;look.y=e.clientY}});
function up(e){if(e.pointerId===joy){joy=null;mx=mz=0;$('knob').style.transform=''}if(e.pointerId===firing)firing=false;if(look&&e.pointerId===look.i)look=null}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
const hits=p=>walls.some(w=>p.x+.35>w[0]&&p.x-.35<w[1]&&p.y+(p===me.p&&me.crouch?1.2:1.7)>w[2]&&p.y<w[3]&&p.z+.35>w[4]&&p.z-.35<w[5]);
function step(a,v){const old=me.p[a];me.p[a]+=v;if(hits(me.p)){me.p[a]=old;return false}return true}
let last=performance.now(),net=0;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(!playing){const a=now/9000;gunModel.visible=false;cam.position.set(Math.sin(a)*23,9,Math.cos(a)*23);cam.lookAt(0,1,0);ren.render(scene,cam);return}
 gyroRead();if(!me.dead&&me.hp<100&&performance.now()-(me.hurt||0)>6000)me.hp=Math.min(100,me.hp+12*dt);me.cd-=dt;me.safe-=dt;me.frz=Math.max(0,(me.frz||0)-dt);me.p.x=Math.max(-24,Math.min(24,me.p.x));me.p.z=Math.max(-24,Math.min(24,me.p.z));
 if(me.dead){me.dead-=dt;if(me.dead<=0)spawn()}else{
  const s=me.frz>0?0:6*dt*(cheat('speed')?1.8:1)*(me.crouch?.55:1),c=Math.cos(me.yaw),n=Math.sin(me.yaw);step('x',(mx*c+mz*n)*s);step('z',(mz*c-mx*n)*s);
  me.vy-=20*dt;if(!step('y',me.vy*dt)){if(me.vy<0)me.ground=true;me.vy=0}else if(me.p.y<=0){me.p.y=0;me.vy=0;me.ground=true}else me.ground=false;
  if(me.rel>0){me.rel-=dt;if(me.rel<=0){me.rel=0;me.ammo[me.g]=GUNS[me.g].mag}}
  if(firing!==false)shoot()}
 cam.position.set(me.p.x,me.p.y+(me.dead?.4:(me.eye+=((me.crouch?1.05:1.6)-me.eye)*Math.min(1,dt*14))),me.p.z);cam.rotation.set(me.pit,me.yaw,0);
 const fov=me.g&&me.scope?28:75;$('scope').hidden=!(me.g&&me.scope&&!me.dead);if(cam.fov!=fov){cam.fov=fov;cam.updateProjectionMatrix()}
 gunModel.position.z*=.8;gunModel.visible=!(me.g&&me.scope);akm.visible=!me.g;awm.visible=!!me.g;me.sw=Math.max(0,(me.sw||0)-dt*3.5);gunModel.position.y=-me.sw*.5-(me.rel>0?.12:0);gunModel.rotation.z+=((me.rel>0?.6:0)-gunModel.rotation.z)*.15;const st=Math.floor(me.walk/3.14);if(st!=me.st){me.st=st;if(me.ground&&!me.crouch&&!me.dead)beep(70,.07,.07)}
 for(const i in peers){const q=peers[i];const ox=q.g.position.x,oz=q.g.position.z;const tv=q.to.clone();if(!q.bot&&q.v){const l=Math.min(.12,(performance.now()-q.at)/1000);tv.x+=q.v[0]*l;tv.z+=q.v[1]*l}q.g.position.lerp(tv,Math.min(1,dt*18));const sp=Math.hypot(q.g.position.x-ox,q.g.position.z-oz)/dt;q.ph+=sp*dt*4;q.legs[0].rotation.x=Math.sin(q.ph)*Math.min(.7,sp/4);q.legs[1].rotation.x=-q.legs[0].rotation.x;const es=cheat('esp');q.esp.visible=es;q.tag.material.depthTest=!es;q.g.rotation.y=q.yaw;if(q.bot)q.seen=Date.now();if(Date.now()-q.seen>8000)drop(i)}
 if(practice)bots(dt);bloom*=.88;$('x').style.setProperty('--g',(5+bloom+(mx||mz?8:0))+'px');$('x').hidden=!!(me.g&&me.scope);me.walk=(me.walk||0)+(mx||mz?dt*11:0);cam.position.y+=Math.sin(me.walk)*.045;gunModel.position.x=Math.cos(me.walk/2)*.012;net+=dt;if(net>.05){net=0;radar();send('s',{n:name,x:+me.p.x.toFixed(2),y:+me.p.y.toFixed(2),z:+me.p.z.toFixed(2),r:+me.yaw.toFixed(2),k:me.k,d:me.d,x_:me.dead?1:0,sf:me.safe>0?1:0,fz:me.frz>0?1:0,sh:performance.now()-(me.shot||-9999)<600?1:0,cr:me.crouch?1:0,wp:me.g,rk:rankOf(),sk:skinOn()?1:0,fs:fireOn()?1:0})
  const list=[{n:name,k:me.k,d:me.d},...Object.values(peers)].sort((a,b)=>b.k-a.k);
  $('hud').textContent=(!cli||cli.connected?'':'Bağlantı koptu, yeniden deneniyor… ')+list.map(p=>`${p.n} ${p.k}/${p.d}`).join('  |  ');
  $('hpf').style.width=me.hp+'%';document.querySelectorAll('[data-g]').forEach(s=>{const k=+s.dataset.g;s.className=k==me.g?'on':'';s.querySelector('em').textContent=me.ammo[k]+' / '+GUNS[k].mag});$('ice').hidden=!(me.frz>0);$('hpt').textContent=Math.ceil(me.hp);
  $('bot').textContent=me.dead?'Yeniden doğuyorsun…':(me.frz>0?'BUZLANDIN!':me.rel?'Dolduruluyor…':'')}
 ren.render(scene,cam)}
requestAnimationFrame(loop);

function damage(d,from){if(me.dead||me.safe>0||!playing)return;me.hurt=performance.now();me.hp=Math.max(0,me.hp-Math.min(100,d));$('flash').style.opacity=1;setTimeout(()=>$('flash').style.opacity=0,120);
 if(!me.hp){me.d++;me.dead=3;me.scope=false;const q=peers[from];if(q&&q.bot)q.k++;send('die',{by:from,hs:from=='admin'?0:me.hd},{qos:1});feed((q?q.n:'Biri')+' → '+name,!!(q&&q.sk),!!(q&&q.fs))}}
let ac;function beep(f,t,vol=.15){ac=ac||new AudioContext();const o=ac.createOscillator(),v=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,ac.currentTime);o.frequency.exponentialRampToValueAtTime(30,ac.currentTime+t);v.gain.setValueAtTime(vol,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(v);v.connect(ac.destination);o.start();o.stop(ac.currentTime+t)}
let practice=false,bloom=0;
function place(q){const s=spawns[Math.random()*8|0];q.g.position.set(s[0],0,s[1]);q.to.copy(q.g.position);q.way=null;q.hp=100;q.frz=0;q.vy=0;ice(q,false);q.dead=false;q.g.visible=true;q.cd=2}
function hurtBot(i,d){const q=peers[i];q.hp-=d;if(q.hp<=0){q.dead=true;q.g.visible=false;q.d++;q.wait=3;me.k++;if(fireOn())flames(q.g.position.clone().setY(q.g.position.y+.6));feed('Sen → '+q.n)}}
function bots(dt){for(const i in peers){const q=peers[i];if(!q.bot)continue;if(q.frz>0){q.frz-=dt;if(q.frz<=0)ice(q,false);if(!q.dead)continue}if(q.vy||q.to.y>0){q.vy=(q.vy||0)-20*dt;q.to.y=Math.max(0,q.to.y+q.vy*dt);if(!q.to.y)q.vy=0}if(q.dead){q.wait-=dt;if(q.wait<=0)place(q);continue}
 const p=q.to,eye=p.clone();eye.y+=1.6;const dir=new T.Vector3(me.p.x,me.p.y+1.2,me.p.z).sub(eye),dist=dir.length();ray.set(eye,dir.normalize());const w=ray.intersectObjects(meshes,false)[0];
 const see=!me.dead&&me.safe<=0&&dist<40&&(!w||w.distance>dist);let a,sp=3;
 if(see){q.way=[me.p.x,me.p.z];q.st=(q.st||0)-dt;if(q.st<=0){q.st=.6+Math.random();q.side=Math.random()<.5?-1:1}
  const f=Math.atan2(dir.x,dir.z);a=f+q.side*(dist>14?.7:dist<7?2.3:1.57);q.yaw=f+Math.PI;q.cd-=dt;
  if(q.cd<=0){q.cd=.55+Math.random()*.6;fired(q);const l=new T.Line(new T.BufferGeometry().setFromPoints([eye.clone().setY(p.y+1.1),new T.Vector3(me.p.x,me.p.y+1,me.p.z)]),new T.LineBasicMaterial({color:0xff7744}));scene.add(l);setTimeout(()=>{scene.remove(l);l.geometry.dispose()},70);
   if(Math.random()<Math.max(.2,.7-dist/60)*(me.crouch?.6:1))damage(12,i)}}
 else{if(!q.way||Math.hypot(q.way[0]-p.x,q.way[1]-p.z)<1.2)q.way=[Math.random()*44-22,Math.random()*44-22];a=Math.atan2(q.way[0]-p.x,q.way[1]-p.z)+(q.turn>0?q.side*1.5:0);q.turn=(q.turn||0)-dt;q.yaw=a+Math.PI;q.cd=Math.max(q.cd,.6)}
 const n=p.clone();n.x+=Math.sin(a)*sp*dt;n.z+=Math.cos(a)*sp*dt;if(hits(n)){q.side=-(q.side||1);q.turn=.8;q.st=.5}else p.copy(n)}}
// ayarlar ve buton yerleri
let edit=false,drag=null;const cfg=Object.assign({sens:1,gyro:false,gs:1,pos:{}},JSON.parse(localStorage.getItem('cfg')||'{}'));
const save=()=>localStorage.setItem('cfg',JSON.stringify(cfg));
function layout(){document.querySelectorAll('.b').forEach(e=>{const p=cfg.pos[e.id];e.style.left=p?p[0]+'%':'';e.style.top=p?p[1]+'%':'';e.style.right=e.style.bottom=p?'auto':''})}
layout();$('sens').value=cfg.sens;$('gs').value=cfg.gs;$('gyro').checked=cfg.gyro;
$('set').onclick=()=>$('panel').hidden=!$('panel').hidden;
$('sens').oninput=e=>{cfg.sens=+e.target.value;save()};$('gs').oninput=e=>{cfg.gs=+e.target.value;save()};$('gyro').onchange=e=>{cfg.gyro=e.target.checked;save()};
$('move').onclick=()=>{edit=true;$('panel').hidden=true;$('done').hidden=false;document.body.classList.add('edit')};
$('done').onclick=()=>{edit=false;$('done').hidden=true;document.body.classList.remove('edit');save()};
$('reset').onclick=()=>{cfg.pos={};layout();save()};$('leave').onclick=()=>location.reload();
document.querySelectorAll('.b').forEach(e=>e.addEventListener('pointerdown',v=>{if(edit){v.stopImmediatePropagation();const r=e.getBoundingClientRect();drag={e,dx:v.clientX-r.x,dy:v.clientY-r.y}}},true));
addEventListener('pointermove',v=>{if(!drag)return;const x=Math.max(0,Math.min(innerWidth-drag.e.offsetWidth,v.clientX-drag.dx)),y=Math.max(0,Math.min(innerHeight-drag.e.offsetHeight,v.clientY-drag.dy));cfg.pos[drag.e.id]=[x/innerWidth*100,y/innerHeight*100];layout()});
addEventListener('pointerup',()=>drag=null);
// jiroskop: Java'dan çağrılır
function gyroRead(){if(!window.G)return;const [y,p]=G.read().split(',').map(Number);if(!playing||!cfg.gyro||me.dead||edit)return;const s=cfg.gs*(me.g&&me.scope?.45:1);me.yaw+=y*s;me.pit=Math.max(-1.4,Math.min(1.4,me.pit+p*s))}
function gfx(){ren.setPixelRatio(Math.min(devicePixelRatio,cfg.low?1:1.6));sun.castShadow=!cfg.low;ren.shadowMap.autoUpdate=false;ren.shadowMap.needsUpdate=true;size()}gfx();$('low').checked=!!cfg.low;$('low').onchange=e=>{cfg.low=e.target.checked;save();gfx()};
// ad, oda, şifre
const hash=s=>{let a=2166136261,b=5381;for(const c of s){a=Math.imul(a^c.charCodeAt(0),16777619);b=Math.imul(b,33)^c.charCodeAt(0)}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const clean=s=>s.trim().toLocaleLowerCase('tr').replace(/[^a-z0-9çğıöşü]/g,'');
let dev=localStorage.getItem('dev');if(!dev){dev=id+Date.now().toString(36);localStorage.setItem('dev',dev)}
const msg=t=>$('msg').textContent=t,busy=b=>['ok','pr','back'].forEach(i=>$(i).disabled=b);
function begin(){$('ap').hidden=$('hb').hidden=!isAdmin();playing=true;$('menu').style.display='none';$('mbtn').hidden=true;$('mus').hidden=true;$('ui').hidden=false;spawn()}
function fail(t){cli.end(true);cli=null;for(const i in peers)drop(i);msg(t);busy(false)}
function start(mode){name=$('name').value.trim();if(clean(name).length<3)return msg('Ad en az 3 harf olmalı.');if(clean(name)=='frezzy'&&!SK)return msg('Admin şifresi gerekli.');const mine=isAdmin()?dev:localStorage.getItem('pwh');localStorage.setItem('n',name);
 if(mode=='bot'){practice=true;begin();for(let i=1;i<=(cfg.bots||3);i++){const q=peer('bot'+i,'Bot '+i);q.bot=true;place(q)}return}
 const room=clean($('room').value),pw=$('pass').value;if(!room||!pw)return msg('Oda adı ve şifre yaz.');
 base='blocksniper/v2/r/'+hash(room+'\n'+pw)+'/';const nt='blocksniper/v2/names/'+hash(clean(name));let owner=null,named=false;busy(true);msg('Bağlanıyor…');
 cli=mqtt.connect('wss://broker.hivemq.com:8884/mqtt',{clientId:'bs_'+id,reconnectPeriod:2000,connectTimeout:8000,will:{topic:base+'bye',payload:JSON.stringify({id}),qos:0}});
 const timer=setTimeout(()=>{if(!named)fail('Sunucuya bağlanılamadı. İnternetini kontrol et.')},10000);
 cli.once('connect',()=>cli.subscribe(nt,{qos:1},()=>setTimeout(()=>{named=true;clearTimeout(timer);
  if(owner&&owner!=mine&&owner!=dev&&!isAdmin())return fail(TAKEN);
  const old=localStorage.getItem('nt');if(old&&old!=nt)cli.publish(old,'',{retain:true,qos:1});cli.publish(nt,mine,{retain:true,qos:1});localStorage.setItem('nt',nt);
  cli.subscribe(base+'+',{qos:1});msg(mode=='host'?'':'Oda aranıyor…');
  if(mode=='host')begin();else setTimeout(()=>{if(Object.keys(peers).length)begin();else fail('Oda bulunamadı. Oda adını ve şifreyi kontrol et.')},3000)},1500)));
 cli.on('message',(t,b)=>{if(t==nt){owner=String(b)}else{onMsg(t,b);if(!playing&&t.endsWith('/s'))send('hi',{})}})}
$('name').value=localStorage.getItem('n')||'';let mode;const open=m=>{if(clean($('name').value).length<3)return msg('Ad en az 3 harf olmalı.');mode=m;msg('');$('main').hidden=true;$('dlg').hidden=false;$('dt').textContent=m=='host'?'Oda kur':'Odaya katıl';$('room').placeholder=m=='host'?'Oda ismi':'Oda adı';$('pass').placeholder=m=='host'?'Şifre belirle':'Oda şifresi';$('ok').textContent=m=='host'?'Odayı kur':'Katıl'};
$('mk').onclick=()=>open('host');$('go').onclick=()=>open('join');$('ok').onclick=()=>start(mode);$('back').onclick=()=>{msg('');$('dlg').hidden=true;$('main').hidden=false};$('pr').onclick=()=>{if(clean($('name').value).length<3)return msg('Ad en az 3 harf olmalı.');msg('');show('botc')};document.querySelectorAll('[data-bots]').forEach(b=>b.onclick=()=>{cfg.bots=+b.dataset.bots;save();start('bot')});$('botback').onclick=()=>show('main');

// admin: komutlar imzalı, herkes doğrular; gizli anahtar APK'da yok
const PK=new Uint8Array([102,197,131,197,84,143,156,122,162,94,28,109,78,58,51,155,217,65,51,115,1,11,31,74,113,249,144,252,139,2,84,243]);let SK=null,lastTs=0;
function unlock(p){let k=new TextEncoder().encode(p.trim());for(let i=0;i<2000;i++)k=nacl.hash(k);const kp=nacl.sign.keyPair.fromSeed(k.slice(0,32));if(kp.publicKey.some((b,i)=>b!=PK[i]))return false;SK=kp.secretKey;localStorage.setItem('apw',p.trim());return true}
function isAdmin(){return !!SK&&clean(name||'')=='frezzy'}
const bytes=(to,a,ts)=>new TextEncoder().encode([base,to,a,ts].join('|'));
function ice(q,on){if(on&&!q.ice){q.ice=new T.Mesh(cube,new T.MeshLambertMaterial({color:0x9fe4ff,transparent:true,opacity:.55}));q.ice.scale.set(1.2,2.1,1.2);q.ice.position.y=1.05;q.g.add(q.ice)}if(q.ice)q.ice.visible=on}
function admin(m){if(m.to!=id||!(m.ts>lastTs)||!Array.isArray(m.sig)||m.sig.length!=64||!nacl.sign.detached.verify(bytes(m.to,m.a,m.ts),new Uint8Array(m.sig),PK))return;lastTs=m.ts;
 if(me.dead)return;if(m.a=='ice'){me.frz=3;firing=false;feed('Admin seni buzladı')}if(m.a=='fly'){me.vy=22;me.ground=false;feed('Admin seni uçurdu')}if(m.a=='kill'){me.safe=0;damage(100,'admin')}}
function act(i,a){const q=peers[i];if(!isAdmin()||!q)return;if(q.bot){if(a=='ice'){q.frz=3;ice(q,true)}if(a=='fly')q.vy=22;if(a=='kill'&&!q.dead)hurtBot(i,999);return}const ts=Date.now();send('adm',{to:i,a,ts,sig:Array.from(nacl.sign.detached(bytes(i,a,ts),SK))},{qos:1})}
$('ap').onclick=()=>{const l=$('apl');l.hidden=!l.hidden;l.textContent='';const ids=Object.keys(peers);if(!ids.length)l.textContent='Odada başka oyuncu yok';
 for(const i of ids){const r=document.createElement('div');r.textContent=peers[i].n+' ';for(const [a,t] of [['ice','❄ Buzla'],['kill','☠ Öldür'],['fly','🚀 Uçur']]){const b=document.createElement('button');b.textContent=t;b.className=a;b.onclick=()=>{act(i,a);b.classList.add('hit');if(navigator.vibrate)navigator.vibrate(60);banner('✔ '+t+' → '+(peers[i]?peers[i].n:''));setTimeout(()=>b.classList.remove('hit'),500)};r.append(b)}l.append(r)}};
// profil: ad -> kaydet -> şifre -> menü
const show=s=>{['s1','s2','main','dlg','shop','gift','botc'].forEach(k=>$(k).hidden=k!=s);$('gb').hidden=s!='main'||!(SK&&isFz());$('rank').hidden=s!='main';if(s=='main')setTimeout(()=>{rankUi();inbox()});$('sb').hidden=$('coins').hidden=s!='main'&&s!='shop';if(!$('coins').hidden)wallet()};
const pwHash=(n,p)=>{let k=new TextEncoder().encode('bs|'+clean(n)+'|'+p);for(let i=0;i<500;i++)k=nacl.hash(k);return Array.from(k.slice(0,16),b=>b.toString(16).padStart(2,'0')).join('')};
const isFz=()=>clean($('name').value)=='frezzy';
function ready(){$('who').textContent=$('name').value.trim()+(SK&&isFz()?' (Admin)':'');$('apw').value='';msg('');show('main')}
$('sv').onclick=()=>{if(clean($('name').value).length<3)return msg('Ad en az 3 harf olmalı.');msg('');$('st').textContent=isFz()?'Admin şifresini yaz':'Şifreni yaz';$('apw').placeholder=isFz()?'Admin şifresi':'Şifren (en az 4 karakter)';$('apw').value='';show('s2')};
$('pwok').onclick=()=>{const p=$('apw').value.trim(),n=$('name').value.trim();if(isFz()){if(!unlock(p.toUpperCase()))return msg('Admin şifresi yanlış.')}else{if(p.length<4)return msg('Şifre en az 4 karakter olmalı.');SK=null;const hs=pwHash(n,p);$('pwok').disabled=true;msg('İsim kontrol ediliyor…');
 return claim(n,hs,r=>{$('pwok').disabled=false;if(r=='taken')return msg(TAKEN);if(r=='net')return msg('İsim kontrol edilemedi. İnternetini aç.');localStorage.setItem('pwh',hs);localStorage.setItem('n',n);ready()})}localStorage.setItem('n',n);ready()};
$('pwback').onclick=$('chg').onclick=()=>{msg('');show('s1')};
if($('name').value&&(isFz()?unlock(localStorage.getItem('apw')||''):localStorage.getItem('pwh')))ready();

function banner(t){const e=$('ban');e.textContent=t;e.className='';void e.offsetWidth;e.className='go'}
function kill(n){const r0=rankOf();cfg.rp=(cfg.rp||0)+(practice?5:20);save();if(rankOf()>r0)setTimeout(()=>{banner('⬆ RANK ATLADIN: '+RANKS[rankOf()][0]);beep(1200,.4)},900);const c=[5,15,20,25][Math.random()*4|0];if(!isAdmin()){cfg.coins=(cfg.coins||0)+c;save()}const p=$('plus');p.innerHTML=COIN+'+'+c;p.className='';void p.offsetWidth;p.className='go';me.streak=(me.streak||0)+1;const s=['','','İKİLİ!','ÜÇLÜ!','DURDURULAMIYOR!'];banner('☠ '+n+(me.streak>1?'  '+s[Math.min(4,me.streak)]:''));beep(880,.2)}
function say(n,t){const e=document.createElement('div');e.textContent=n+': '+t;$('clog').append(e);while($('clog').children.length>5)$('clog').firstChild.remove();setTimeout(()=>e.remove(),9000)}
let lastChat=0;function chat(t){t=t.trim().slice(0,80);if(!t||Date.now()-lastChat<800)return;lastChat=Date.now();say(name,t);send('c',{n:name,t});$('cin').value='';$('cin').blur();$('chat').hidden=true}
press('chatb',()=>{if(!edit)$('chat').hidden=!$('chat').hidden});$('csend').onclick=()=>chat($('cin').value);$('cin').onkeydown=e=>{if(e.key=='Enter')chat($('cin').value)};
document.querySelectorAll('#quick button').forEach(b=>b.onclick=()=>chat(b.textContent));
if(!cfg.v6){delete cfg.pos.gun;cfg.v6=1;save();layout()}

const TAKEN='Bu isim artık başka bir oyuncu tarafından alınmış (kendi adınsa şifren yanlış).';
function claim(n,h,done){const t='blocksniper/v2/names/'+hash(clean(n));let own=null,fin=false;const c=mqtt.connect('wss://broker.hivemq.com:8884/mqtt',{clientId:'bsr_'+id+Date.now(),connectTimeout:8000});
 const end=r=>{if(fin)return;fin=true;clearTimeout(tm);c.end(r!='ok');done(r)},tm=setTimeout(()=>end('net'),10000);c.on('message',(_,b)=>own=String(b));
 c.once('connect',()=>c.subscribe(t,{qos:1},()=>setTimeout(()=>{if(own&&own!=h&&own!=dev)return end('taken');const old=localStorage.getItem('nt');if(old&&old!=t)c.publish(old,'',{retain:true,qos:1});localStorage.setItem('nt',t);c.publish(t,h,{retain:true,qos:1},e=>end(e?'net':'ok'))},1500)))}
// yalnızca admin hileleri
const hk={};function cheat(k){return !!hk[k]&&isAdmin()}
function aim(){let best=null,bd=1e9;const eye=new T.Vector3(me.p.x,me.p.y+me.eye,me.p.z);
 for(const i in peers){const q=peers[i];if(q.dead||q.safe)continue;const d=q.g.position.clone();d.y+=q.cr?1.15:1.65;d.sub(eye);const len=d.length();ray.set(eye,d.clone().normalize());const w=ray.intersectObjects(meshes,false)[0];if((!w||w.distance>len)&&len<bd){bd=len;best=d}}
 if(!best)return;me.yaw=Math.atan2(-best.x,-best.z);me.pit=Math.atan2(best.y,Math.hypot(best.x,best.z));cam.position.copy(eye);cam.rotation.set(me.pit,me.yaw,0);cam.updateMatrixWorld()}
$('hb').onclick=()=>{if(isAdmin())$('hp2').hidden=!$('hp2').hidden;$('apl').hidden=true};
document.querySelectorAll('#hp2 button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;hk[k]=!hk[k];b.className=hk[k]?'on':'';if(navigator.vibrate)navigator.vibrate(40);banner(b.textContent+(hk[k]?' AÇIK':' KAPALI'))});
$('ap').addEventListener('click',()=>$('hp2').hidden=true);

me.eye=1.6;
function stand(){me.crouch=false;if(hits(me.p))me.crouch=true;$('crch').classList.toggle('on',me.crouch)}
press('crch',()=>{if(edit||me.dead)return;if(me.crouch)stand();else{me.crouch=true;$('crch').classList.add('on')}});

function fired(q){const n=performance.now();if(n-(q.shot||0)<500)return;q.shot=n;const d=q.g.position.distanceTo(me.p);if(playing)gun(q.wp|0,Math.max(.05,.5-d*.012))}
const mc=$('map').getContext('2d');
function radar(){const s=v=>(v+25)*4;mc.clearRect(0,0,200,200);mc.fillStyle='#0b1a12cc';mc.fillRect(0,0,200,200);mc.fillStyle='#b9c2cc';for(const w of walls)mc.fillRect(s(w[0]),s(w[4]),(w[1]-w[0])*4,(w[5]-w[4])*4);
 mc.fillStyle='#ff3b30';for(const q of Object.values(peers))if(!q.dead&&(cheat('esp')||performance.now()-(q.shot||0)<1500)){mc.beginPath();mc.arc(s(q.g.position.x),s(q.g.position.z),5,0,7);mc.fill()}
 mc.save();mc.translate(s(me.p.x),s(me.p.z));mc.rotate(-me.yaw);mc.fillStyle='#ffd23f';mc.beginPath();mc.moveTo(0,-10);mc.lineTo(7,8);mc.lineTo(-7,8);mc.fill();mc.restore()}
// dekor: variller, kum torbaları, ağaçlar, araç
for(const [x,z] of [[17,17],[-17,-17],[7,-18],[-7,18],[18,-8],[-18,8]]){const b=new T.Mesh(new T.CylinderGeometry(.55,.55,1.4,12),mat(0x3f6b52));b.position.set(x,.7,z);scene.add(b);meshes.push(b);walls.push([x-.55,x+.55,0,1.4,z-.55,z+.55]);for(const y of[-.35,.35])box(x,.7+y,z,1.14,.08,1.14,0x333333)}
for(const [x,z] of [[0,-8],[0,8]])for(let r=0;r<2;r++)wall(x,z,3-r,.8,.35,0xb5a06a,r*.35);
for(let i=0;i<20;i++){const a=i/20*6.28+.1,x=Math.cos(a)*28.5,z=Math.sin(a)*28.5;if(Math.abs(x)<26&&Math.abs(z)<26)continue;box(x,2.5,z,.6,5,.6,0x6b4a2b);for(let k=0;k<3;k++)box(x,4.5+k*1.1,z,3-k*.8,1.1,3-k*.8,0x2f6b34)}
ren.shadowMap.needsUpdate=true;

function skinOn(){return !!cfg.skin&&!me.g}
function wallet(){$('coins').innerHTML=COIN+(SK&&isFz()?'∞':Number(cfg.coins)||0)}
const gem=new T.OctahedronGeometry(.07),gems=[0x9fefff,0xffffff,0x3fb8ff].map(c=>new T.MeshBasicMaterial({color:c}));
const ringGeo=new T.RingGeometry(.25,.36,6);
function crystals(at){const g=new T.Group();g.position.copy(at);scene.add(g);
 const ring=new T.Mesh(ringGeo,new T.MeshBasicMaterial({color:0x7fe9ff,transparent:true,side:T.DoubleSide,depthTest:false}));ring.quaternion.copy(cam.quaternion);g.add(ring);
 const list=[];for(let i=0;i<14;i++){const m=new T.Mesh(gem,gems[i%3]),a=i/14*6.283;m.scale.set(1.6,4,1.6);m.userData.v=new T.Vector3(Math.cos(a)*1.8,Math.random()*2.6,Math.sin(a)*1.8);m.lookAt(m.userData.v);g.add(m);list.push(m)}
 const t0=performance.now();let last=t0;(function step(now){const k=(now-t0)/750,dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;if(k>=1){scene.remove(g);ring.material.dispose();return}
  ring.scale.setScalar(1+Math.max(0,k)*5);ring.material.opacity=1-Math.max(0,k);for(const m of list){m.position.addScaledVector(m.userData.v,dt);m.userData.v.y-=6*dt;m.rotation.z+=8*dt;if(k>.5)m.scale.multiplyScalar(.93)}requestAnimationFrame(step)})(t0);
 beep(2100,.25,.12);setTimeout(()=>beep(2800,.2,.08),60)}
let frostT;function frost(a,b){const e=$('frost');e.querySelector('b').textContent=a+'  ❄  '+b;e.className='';void e.offsetWidth;e.className='go';beep(1900,.5,.1);clearTimeout(frostT);frostT=setTimeout(()=>e.className='',2600)}
// kostüm: el dışındaki AKM parçalarını buz rengine boyar, kristal ekler
const ice_={0x8b4a1f:0x5fd0ff,0x2b2d30:0xe6faff,0x141517:0x1a6fb5,0x3a3c40:0x9fe8ff},spikes=new T.Group();akm.add(spikes);
for(let i=0;i<7;i++){const m=new T.Mesh(gem,gems[i%3]);m.position.set(.25+(i%2?.04:-.04),-.14-(i%3)*.03,-.3-i*.1);m.scale.set(.5,1.3,.5);spikes.add(m)}
const phong={},shine=(c,e,ei)=>phong[c+'_'+e]||(phong[c+'_'+e]=new T.MeshPhongMaterial({color:c,emissive:e,emissiveIntensity:ei,shininess:90,specular:0x99aabb}));
// kostüm 2: Ejder Alevi AWM
const fire_={0x4d5b32:0xb3201a,0x2b2d30:0x2a1a18,0x141517:0xff8a00},dragon=new T.Group(),embers=new T.Group();awm.add(dragon,embers);
{const red=shine(0x8f1410,0x551000,.5),gold=shine(0xffb21a,0x7a3a00,.6),eye=new T.MeshBasicMaterial({color:0xfff27a}),horn=new T.ConeGeometry(.022,.15,6);
 const add=(geo,m,x,y,z,sx=1,sy=1,sz=1,rx=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(.25+x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,0,rz);dragon.add(o)};
 add(cube,red,0,-.165,-1.66,.12,.08,.18);add(cube,red,0,-.175,-1.8,.085,.05,.12);add(cube,red,0,-.265,-1.7,.085,.028,.18,-.22);add(cube,gold,0,-.12,-1.66,.05,.02,.14);
 for(const s of[-1,1]){add(cube,eye,s*.063,-.15,-1.7,.012,.024,.035);add(horn,gold,s*.055,-.09,-1.57,1,1,1,.95,-s*.35);
  for(let i=0;i<4;i++)add(cube,gold,s*.035,-.215,-1.66-i*.045,.012,.03,.012);
  for(let i=0;i<5;i++)add(horn,i%2?gold:red,s*.075,-.21+i*.008,-.22-i*.14,.8,.9-i*.06,.8,1.25,-s*1.15)}
 for(let i=0;i<9;i++)add(cube,gold,0,-.23,-.93-i*.075,.052,.052,.022)}
const flameM=[0xff3b0a,0xff8a00,0xffd23f].map(c=>new T.MeshBasicMaterial({color:c}));
for(let i=0;i<22;i++){const m=new T.Mesh(gem,flameM[i%3]);embers.add(m)}
function fireOn(){return !!cfg.fire&&!!me.g}
(function burnGun(t){requestAnimationFrame(burnGun);if(!embers.visible)return;embers.children.forEach((m,i)=>{const k=(t/1100+i/22)%1,a=t/260+i*1.9;m.position.set(.25+Math.cos(a)*(.07+k*.05),-.2+Math.sin(a)*.06+k*.1,-.15-i*.075);m.scale.setScalar(.34*(1-k))})})(0);
function flames(at){const g=new T.Group();g.position.copy(at);g.scale.setScalar(1+Math.min(1.2,at.distanceTo(cam.position)/30));scene.add(g);
 const ring=new T.Mesh(ringGeo,new T.MeshBasicMaterial({color:0xff7a10,transparent:true,side:T.DoubleSide,depthTest:false}));ring.quaternion.copy(cam.quaternion);g.add(ring);
 const list=[];for(let i=0;i<46;i++){const m=new T.Mesh(gem,flameM[i%3]),a=Math.random()*6.283,r=Math.random()*1.2;m.userData.v=new T.Vector3(Math.cos(a)*r,1+Math.random()*3,Math.sin(a)*r);m.scale.setScalar(2.5+Math.random()*3);g.add(m);list.push(m)}
 const t0=performance.now();let last=t0;(function step(now){const k=(now-t0)/1200,dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;if(k>=1){scene.remove(g);ring.material.dispose();return}
  ring.scale.setScalar(1+Math.max(0,k)*4);ring.material.opacity=1-Math.max(0,k);for(const m of list){m.position.addScaledVector(m.userData.v,dt);m.rotation.y+=6*dt;m.scale.multiplyScalar(.97)}requestAnimationFrame(step)})(t0);
 beep(320,.45,.2);setTimeout(()=>beep(180,.4,.14),70)}
function paint(){for(const G of[akm,awm])G.children.forEach(o=>{if(!o.isMesh)return;o.userData.base=o.userData.base||o.material;const hex=o.userData.base.color.getHex(),c=G==akm&&cfg.skin&&ice_[hex],f=G==awm&&cfg.fire&&fire_[hex];o.material=c?shine(c,0x1a7fd0,.35):f?shine(f,0x7a1c00,.45):shine(hex,0,0)});spikes.visible=snow.visible=!!cfg.skin;dragon.visible=embers.visible=!!cfg.fire}
for(let i=0;i<10;i++){const m=new T.Mesh(gem,gems[i%3]);m.position.set(.25+(i%2?.055:-.055),-.2+(i%4)*.03,-.25-i*.085);m.scale.set(.45,1.5,.45);m.rotation.z=i%2?-.8:.8;spikes.add(m)}
const snow=new T.Group();akm.add(snow);for(let i=0;i<12;i++){const m=new T.Mesh(gem,gems[i%3]);m.scale.setScalar(.13);snow.add(m)}
(function glow(t){requestAnimationFrame(glow);if(!snow.visible||!playing)return;snow.children.forEach((m,i)=>{const a=t/400+i*.52;m.position.set(.25+Math.cos(a)*.11,-.2+Math.sin(a)*.11,-.2-((t/900+i/12)%1)*.9)});for(const k in phong)if(phong[k].emissiveIntensity)phong[k].emissiveIntensity=.35+.25*Math.sin(t/220)})(0);
const SHOP=[{t:'Buz Evreni AKM',d:'Kristal vuruş efekti ve buz ölüm duyurusu',price:5000,own:'owned',on:'skin',c:['#fff','#5fd0ff','#1a6fb5']},
 {t:'Ejder Alevi AWM',d:'Ejder başlı namlu, alev efekti ve ateş duyurusu',price:7000,own:'owned2',on:'fire',c:['#ffd23f','#ff6a00','#8f1410']}];
let shopI=0;const icePath=$('shop').querySelector('path').getAttribute('d'),iceTips=$('shop').querySelectorAll('path')[1];
function shopUi(){const it=SHOP[shopI],own=cfg[it.own]||(SK&&isFz()),el=$('shop');el.querySelector('b').textContent=it.t;el.querySelector('svg').setAttribute('viewBox',shopI?'0 0 92 30':'0 0 80 30');el.querySelector('span').textContent=it.d;
 el.querySelectorAll('stop').forEach((s,i)=>s.setAttribute('stop-color',it.c[i]));
 el.querySelector('path').setAttribute('d',shopI?'M2 12h14l3 3h8v-3h-3V6h22v6h-5v2h14v1h17l-3-5 6 2 6-1 3 4-5 1 4 4-8-1-4-2H53l-2 4H38l-1 6h-8v-6h-5l-4 7h-6l2-7-12 3z':icePath);iceTips.style.display=shopI?'none':'';
 $('buy').textContent=!own?'Satın al — '+it.price+' coin':cfg[it.on]?'Kostümü çıkar':'Kullan';$('shnext').textContent=shopI?'◀ Buz AKM':'Alev AWM ▶';wallet()}
$('sb').onclick=()=>{msg('');show('shop');shopUi()};$('shback').onclick=()=>show('main');$('shnext').onclick=()=>{msg('');shopI^=1;shopUi()};
$('buy').onclick=()=>{const it=SHOP[shopI];if(!(cfg[it.own]||(SK&&isFz()))){if((cfg.coins||0)<it.price)return msg('Yetersiz coin: '+(it.price-(cfg.coins||0))+' coin daha lazım.');cfg.coins-=it.price;cfg[it.own]=true;cfg[it.on]=true}else cfg[it.on]=!cfg[it.on];msg('');save();paint();shopUi()};
paint();show(['s1','s2','main','dlg'].find(k=>!$(k).hidden)||'s1');

function hideShop(h){$('sb').hidden=$('coins').hidden=$('rank').hidden=h;if(h||$('main').hidden)$('gb').hidden=true;else $('gb').hidden=!(SK&&isFz())}
['mk','go'].forEach(i=>$(i).addEventListener('click',()=>{if(!$('dlg').hidden)hideShop(true)}));$('back').addEventListener('click',()=>hideShop(false));

{const warm=gems.map(m=>new T.Mesh(gem,m));warm.forEach(m=>scene.add(m));ren.compile(scene,cam);warm.forEach(m=>scene.remove(m))}

// silah sesleri: gürültü patlaması + alçak darbe + yankı
const hsnd=new Audio('headshot.wav');let noise,bus;
function burst(t,dur,f0,f1,vol,type='lowpass'){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();s.buffer=noise;f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(v);v.connect(bus);s.start(t,Math.random()*.5,dur)}
function thump(t,f0,dur,vol){const o=ac.createOscillator(),v=ac.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(35,t+dur);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(v);v.connect(bus);o.start(t);o.stop(t+dur)}
function gun(w,vol){ac=ac||new AudioContext();if(!noise){noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;bus=ac.createDynamicsCompressor();bus.connect(ac.destination)}
 const t=ac.currentTime;burst(t,.03,7000,2500,1.4*vol,'highpass');
 if(w){burst(t,.5,5000,200,1.5*vol);thump(t,120,.45,1.3*vol);burst(t+.16,.8,1400,120,.55*vol);burst(t+.42,.7,800,100,.25*vol);if(vol==1){burst(t+.55,.05,3500,2000,.35,'bandpass');burst(t+.75,.06,2500,1500,.4,'bandpass')}}
 else{burst(t,.14,4500,500,1.1*vol);thump(t,170,.1,.9*vol);burst(t+.07,.22,1500,250,.3*vol)}}

function headshot(){hsnd.currentTime=0;hsnd.play().catch(()=>{})}

// rank
const RANKS=[['Bronz III',0,'#c98552'],['Bronz II',60,'#c98552'],['Bronz I',160,'#c98552'],['Altın III',340,'#ffd23f'],['Altın II',650,'#ffd23f'],['Altın I',1100,'#ffd23f'],['Obsidiyen III',1800,'#b58cff'],['Obsidiyen II',2800,'#b58cff'],['Obsidiyen I',4200,'#b58cff'],['Efsanevi',6500,'#ff5ad1']];
function rankOf(){let r=0;RANKS.forEach((x,i)=>{if((cfg.rp||0)>=x[1])r=i});return r}
function rankUi(){const r=rankOf(),n=RANKS[r+1],p=cfg.rp||0;$('rank').innerHTML='<b style="color:'+RANKS[r][2]+'">◆ '+RANKS[r][0]+'</b><i><u style="width:'+(n?(p-RANKS[r][1])/(n[1]-RANKS[r][1])*100:100)+'%"></u></i>'+(n?Number(p)+' / '+n[1]+' RP':'En yüksek rank')}
function drawTag(q){const c=document.createElement('canvas');c.width=256;c.height=80;const x=c.getContext('2d'),r=RANKS[q.rk||0];x.textAlign='center';x.lineWidth=5;x.strokeStyle='#000';for(const [t,f,col,y] of[[r[0],'bold 22px sans-serif',r[2],26],[q.n,'bold 30px sans-serif','#fff',62]]){x.font=f;x.fillStyle=col;x.strokeText(t,128,y);x.fillText(t,128,y)}
 const m=q.tag.material;if(m.map)m.map.dispose();m.map=new T.CanvasTexture(c);m.needsUpdate=true}
// admin coin hediyesi: imzalı, alıcı menüyü açınca gelir
const BROKER='wss://broker.hivemq.com:8884/mqtt',giftTopic=n=>'blocksniper/v2/gift/'+hash(clean(n))+'/',giftBytes=(n,a,ts)=>new TextEncoder().encode(['gift',clean(n),a,ts].join('|'));
let boxBusy=false;
function inbox(){const n=$('name').value;if(boxBusy||!clean(n))return;boxBusy=true;const t=giftTopic(n),c=mqtt.connect(BROKER,{clientId:'bsg_'+id+Date.now(),reconnectPeriod:0});
 c.on('connect',()=>c.subscribe(t+'+',{qos:1}));c.on('message',(tp,b)=>{try{const m=JSON.parse(b),got=cfg.got||(cfg.got=[]);if(got.includes(m.ts)||!(m.a>0)||!nacl.sign.detached.verify(giftBytes(n,m.a,m.ts),new Uint8Array(m.sig),PK))return;got.push(m.ts);cfg.coins=(cfg.coins||0)+m.a;save();c.publish(tp,'',{retain:true,qos:1});wallet();msg('🎁 Frezzy sana '+m.a+' coin gönderdi!')}catch(e){}});
 setTimeout(()=>{c.end();boxBusy=false},5000)}
$('gb').onclick=()=>{msg('');show('gift')};$('gback').onclick=()=>show('main');
$('gsend').onclick=()=>{const n=$('gname').value.trim(),a=Math.floor(+$('gamt').value);if(!SK||!isFz())return;if(clean(n).length<3||!(a>0&&a<=1e6))return msg('İsim ve geçerli bir miktar yaz.');msg('Gönderiliyor…');$('gsend').disabled=true;
 const c=mqtt.connect(BROKER,{clientId:'bsa_'+id+Date.now(),reconnectPeriod:0}),end=t=>{clearTimeout(tm);c.end();$('gsend').disabled=false;msg(t)},tm=setTimeout(()=>end('Gönderilemedi. İnterneti kontrol et.'),9000);
 c.on('connect',()=>{const ts=Date.now();c.publish(giftTopic(n)+ts,JSON.stringify({a,ts,sig:Array.from(nacl.sign.detached(giftBytes(n,a,ts),SK))}),{retain:true,qos:1},e=>end(e?'Gönderilemedi.':a+' coin '+n+' adlı oyuncuya gönderildi.'))})};
paint();if(!$('main').hidden)show('main');

// vuruş işareti ve hasar sayısı
function dmg0(hit,g){return hit.head?g.head:g.dmg}
function hitFx(at,d,head,fire){const x=$('hk');x.className='';void x.offsetWidth;x.className=head?'go head':'go';
 const v=at.clone().project(cam),n=document.createElement('div');n.className='dn'+(head?' head':'')+(fire?' fire':'');n.textContent=d;n.style.left=(v.x+1)*50+'%';n.style.top=(1-v.y)*50+'%';$('ui').append(n);setTimeout(()=>n.remove(),800);
 if(fire){const b=$('burn');b.className='';void b.offsetWidth;b.className='go'}}
// animasyonlu ölüm duyurusu
let annT;function announce([a,b],fire){const e=$('frost');e.querySelector('small').textContent=fire?'🔥 EJDER ALEVİ 🔥':'❄ BUZ EVRENİ ❄';e.querySelector('b').textContent=a+(fire?'  🔥  ':'  ❄  ')+b;
 e.querySelectorAll('i').forEach(i=>i.remove());for(let i=0;i<16;i++){const p=document.createElement('i');p.textContent=fire?'🔥':'❄';p.style.left=Math.random()*100+'%';p.style.animationDelay=Math.random()*.7+'s';e.append(p)}
 e.className='';void e.offsetWidth;e.className=fire?'go fire':'go';beep(fire?300:1900,.5,.12);clearTimeout(annT);annT=setTimeout(()=>e.className='',2800)}
// ayarlar: nişangah
function xhair(){const s=$('x').style;s.setProperty('--c',cfg.xc||'#fff');s.setProperty('--l',(cfg.xl||8)+'px')}
document.querySelectorAll('[data-xc]').forEach(b=>{b.style.background=b.dataset.xc;b.onclick=()=>{cfg.xc=b.dataset.xc;save();xhair()}});
$('xl').value=cfg.xl||8;$('xl').oninput=e=>{cfg.xl=+e.target.value;save();xhair()};xhair();
$('pclose').onclick=()=>$('panel').hidden=true;
// müzik: YouTube resmi oynatıcısı (görünür olmalı), mp3 linki sadece ses
const PLAYER='https://teror400.github.io/blocksniper/muzik.html';
const song=new Audio();song.loop=true;
const ytId=u=>(u.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})(?![\w-])/)||[])[1];
function stopSong(){song.pause();song.removeAttribute('src');$('yt').hidden=true;$('ytf').src='about:blank'}
function playSong(u){u=u.trim();const v=ytId(u),say_=t=>$('mmsg').textContent=t;stopSong();
 if(v){$('ytf').src=PLAYER+'?v='+v;$('yt').hidden=false;say_('YouTube oynatıcısı açıldı.')}
 else if(/^https:\/\/\S+\.(mp3|m4a|ogg|wav)(\?\S*)?$/i.test(u)){song.src=u;song.play().then(()=>say_('Şarkı çalıyor.')).catch(()=>say_('Bu link çalınamadı.'))}
 else return say_('YouTube linki veya https ile başlayan mp3 linki yapıştır.');
 cfg.song=u;save()}
$('murl').value=cfg.song||'';
['mbtn','mopen'].forEach(i=>$(i).onclick=()=>{$('mus').hidden=false;$('panel').hidden=true});
$('mclose').onclick=()=>$('mus').hidden=true;$('mplay').onclick=()=>playSong($('murl').value);$('mstop').onclick=()=>{stopSong();$('mmsg').textContent='Durduruldu.'};$('ytx').onclick=stopSong;
{let d=null;$('ytbar').addEventListener('pointerdown',e=>{const r=$('yt').getBoundingClientRect();d=[e.clientX-r.x,e.clientY-r.y]});
 addEventListener('pointermove',e=>{if(!d)return;$('yt').style.left=Math.max(0,Math.min(innerWidth-204,e.clientX-d[0]))+'px';$('yt').style.top=Math.max(0,Math.min(innerHeight-228,e.clientY-d[1]))+'px'});addEventListener('pointerup',()=>d=null)}
