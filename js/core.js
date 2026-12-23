// NorthPod device: lock screen, home pages, swipe, jiggle rearrange, app launching, banners, timer.
(()=>{
'use strict';
const N=window.NPOD,$=id=>document.getElementById(id);
const pod=$('pod'),screen=$('screen'),view=$('view'),frame=$('frame'),strip=$('strip'),pagesEl=$('pages');
const ls=N.ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},
 json(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},setj(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const h=N.h=(tag,props={},...kids)=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(v==null)continue;if(k==='class')el.className=v;else if(k==='text')el.textContent=v;else if(k==='html')el.innerHTML=v;else if(k.startsWith('on'))el[k]=v;else if(k==='style')el.style.cssText=v;else el.setAttribute(k,v)}el.append(...kids.filter(x=>x!=null&&x!==false));return el};
N.nav=(title,left,right)=>h('div',{class:'nav'},left||h('span'),h('span',{text:title,class:'nt'}),right||h('span'));
N.icon=(id,cls='mini')=>h('span',{class:cls,html:N.ICON[id]()});

// ---------- settings ----------
const DEF_SET={wall:'night',lock:true,h24:false,pass:true,notifs:true};
N.S=Object.assign({},DEF_SET,ls.json('npod.settings',{}));
N.saveS=()=>{ls.setj('npod.settings',N.S);applyWall()};
N.vol=()=>{const r=ls.get('npod.vol',null),v=+r;return r===null||isNaN(v)?12:Math.max(0,Math.min(16,v))};
N.volF=()=>N.vol()/12;
N.muted=()=>ls.get('npod.mute','0')==='1';
N.setMuted=m=>{ls.set('npod.mute',m?'1':'0');if(m)N.stopSound&&N.stopSound()};
function applyWall(){$('wall').dataset.w=N.S.wall;$('snow').style.display=N.S.wall==='fire'||N.S.wall==='candy'?'none':''}
applyWall();
N.fmtTime=(d,opts={})=>d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit',hour12:!N.S.h24,...opts});

// ---------- audio for device sounds ----------
let AC=null;N.audio=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state!=='running')AC.resume().catch(()=>{});return AC};
N.chime=(kind='alert')=>{if(N.muted()||N.vol()===0)return;const ac=N.audio();if(!ac)return;const t=ac.currentTime,notes=kind==='alarm'?[1319,1568,1319,1568,1319,1568,2093]:kind==='msg'?[1175,1568]:[988,1319];
 notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;const s=t+i*(kind==='alarm'?.18:.12);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.18*N.volF()+.0002,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+.5);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+.55)})};

// ---------- apps + layout ----------
N.APPS={krampus:{name:'Krampus Run',game:'games/krampus.html'},elfhop:{name:'Elf Hop',game:'games/elfhop.html'},sugar:{name:'Sugarplum Slice',game:'games/sugarplum.html'},wrap:{name:'Wrapper Toss',game:'games/wrapper.html'},rocket:{name:'Rocket Reindeer',game:'games/rocket.html'},nicelist:{name:'Nice List',game:'games/nicelist.html',land:true},
 elfie:{name:'Elfie'},camera:{name:'Camera'},phone:{name:'Phone'},contacts:{name:'Contacts'},reminders:{name:'Reminders'},findmy:{name:'Find My'},scores:{name:'Scores'},count:{name:'Takeoff'},photos:{name:'Photos'},weather:{name:'Weather'},clock:{name:'Clock'},calc:{name:'Calculator'},notes:{name:'Notes'},snowtube:{name:'SnowTube'},settings:{name:'Settings'},
 chat:{name:'Elf Chat'},web:{name:'Sleigh Web'},jingles:{name:'Jingles'},mail:{name:'Santa Mail'}};
const DOCK=['phone','chat','mail','web'];
const DEF_LAYOUT=[['elfie','camera','photos','findmy','krampus','elfhop','sugar','wrap','rocket','nicelist','scores','count'],['weather','clock','calc','notes','reminders','contacts','jingles','snowtube','settings']];
function loadLayout(){let L=ls.json('npod.layout2',null);const want=Object.keys(N.APPS).filter(k=>!DOCK.includes(k));
 if(!Array.isArray(L)||L.length!==2||!L.every(Array.isArray))L=DEF_LAYOUT.map(a=>a.slice());
 const seen=new Set();L=L.map(p=>p.filter(id=>want.includes(id)&&!seen.has(id)&&seen.add(id)));
 for(const id of want)if(!seen.has(id)){(L[1].length<20?L[1]:L[0]).push(id)}
 return L}
let layout=loadLayout();
N.resetLayout=()=>{layout=DEF_LAYOUT.map(a=>a.slice());ls.del('npod.layout2');drawHome()};
N.badgeCount=id=>{if(id==='chat'){const m=N.msgStore();return Object.values(m).filter(c=>c.unread).length}if(id==='mail')return N.mailUnread();if(id==='elfie')return N.elfieUnseen?N.elfieUnseen():0;if(id==='phone')return N.phoneBadge?N.phoneBadge():0;return 0};

// ---------- home rendering ----------
let page=1,jiggle=false;
function appBtn(id,inDock){const a=N.APPS[id],b=h('button',{class:'app','data-app':id,'aria-label':a.name}),n=N.badgeCount(id);
 b.append(h('span',{class:'iw'},h('span',{class:'icon',html:N.ICON[id]()}),n?h('span',{class:'badge',text:String(n)}):null),h('span',{class:'lbl',text:a.name}));
 b.addEventListener('click',e=>{if(suppress||jiggle){e.preventDefault();return}openApp(id,b)});
 b.addEventListener('pointerdown',e=>iconDown(e,id,b,inDock));
 b.addEventListener('contextmenu',e=>e.preventDefault());return b}
function drawHome(){$('grid1').replaceChildren(...layout[0].map(id=>appBtn(id)));$('grid2').replaceChildren(...layout[1].map(id=>appBtn(id)));$('dock').replaceChildren(...DOCK.map(id=>appBtn(id,true)))}
N.drawHome=drawHome;
function setPage(p,instant){page=Math.max(0,Math.min(2,p));strip.style.transition=instant?'none':'transform .3s ease';strip.style.transform=`translateX(${-page*100/3}%)`;
 [...$('dots').children].forEach((d,i)=>{d.classList.toggle('on',i===page);d.setAttribute('aria-current',i===page?'page':'false')});
 [0,1,2].forEach(i=>strip.children[i].inert=i!==page);
 if(page===0)runSearch()}
$('dots').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setPage(+b.dataset.p)});

// ---------- swipe between pages ----------
let sw=null,suppress=false;
pagesEl.addEventListener('pointerdown',e=>{if(drag)return;if(jiggle&&e.target.closest('.app'))return;if(e.target.closest('input'))return;sw={x:e.clientX,y:e.clientY,id:e.pointerId,dx:0,moved:false}});
addEventListener('pointermove',e=>{
 if(lp&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>8){clearTimeout(lp.t);lp=null}
 if(drag){dragMove(e);return}
 if(!sw||e.pointerId!==sw.id)return;sw.dx=e.clientX-sw.x;
 if(!sw.moved&&Math.abs(sw.dx)>10&&Math.abs(sw.dx)>Math.abs(e.clientY-sw.y)){sw.moved=true;strip.style.transition='none'}
 if(sw.moved){const w=pagesEl.clientWidth;let off=-page*w+sw.dx;if(off>0)off*=.35;if(off<-2*w)off=-2*w+(off+2*w)*.35;strip.style.transform=`translateX(${off}px)`}});
addEventListener('pointerup',e=>{if(lp){clearTimeout(lp.t);lp=null}if(drag){dragEnd(e);return}if(!sw)return;const s=sw;sw=null;
 if(s.moved){suppress=true;setTimeout(()=>suppress=false,60);const w=pagesEl.clientWidth;let p=page;if(s.dx<-w*.18)p++;else if(s.dx>w*.18)p--;setPage(p)}});
addEventListener('pointercancel',()=>{if(sw&&sw.moved)setPage(page);sw=null;if(lp){clearTimeout(lp.t);lp=null}});

// ---------- jiggle mode + drag to rearrange ----------
let lp=null,drag=null;
function setJiggle(on){jiggle=on;$('home').classList.toggle('jiggle',on);if(!on){ls.setj('npod.layout2',layout)}}
N.setJiggle=setJiggle;
$('done').onclick=()=>setJiggle(false);
function iconDown(e,id,b,inDock){if(e.button>0)return;
 if(jiggle&&!inDock){e.preventDefault();startDrag(e,id,b);return}
 lp={x:e.clientX,y:e.clientY,t:setTimeout(()=>{lp=null;sw=null;setJiggle(true);suppress=true;setTimeout(()=>suppress=false,400)},550)}}
function startDrag(e,id,b){const sr=screen.getBoundingClientRect(),ir=b.querySelector('.iw').getBoundingClientRect(),sc=sr.width/screen.offsetWidth;
 const gh=b.querySelector('.iw').cloneNode(true);gh.classList.add('ghost');gh.style.animation='none';screen.append(gh);
 drag={id,gh,from:layout[0].includes(id)?0:1,ox:(e.clientX-ir.left)/sc,oy:(e.clientY-ir.top)/sc,sc,edgeT:0,edgeDir:0};b.classList.add('dragging');dragMove(e)}
function dragMove(e){const d=drag,sr=screen.getBoundingClientRect(),x=(e.clientX-sr.left)/d.sc,y=(e.clientY-sr.top)/d.sc;d.gh.style.left=(x-d.ox)+'px';d.gh.style.top=(y-d.oy)+'px';
 const W=screen.offsetWidth,edge=W*.07,dir=x<edge?-1:x>W-edge?1:0,cur=page-1;
 if(dir&&((dir<0&&cur===1)||(dir>0&&cur===0))){if(d.edgeDir!==dir){d.edgeDir=dir;clearTimeout(d.edgeT);d.edgeT=setTimeout(()=>{const P=page-1;const from=layout[P].indexOf(d.id);if(from<0)return;layout[P].splice(from,1);layout[P+dir].push(d.id);redrawKeep();setPage(page+dir);d.edgeDir=0},550)}}
 else{d.edgeDir=0;clearTimeout(d.edgeT)}
 d.gh.style.display='none';const el=document.elementFromPoint(e.clientX,e.clientY);d.gh.style.display='';
 const t=el&&el.closest('.grid .app');if(!t||t.dataset.app===d.id)return;const P=page-1;if(P<0)return;const to=layout[P].indexOf(t.dataset.app),from=layout[P].indexOf(d.id);if(to<0||from<0)return;
 layout[P].splice(from,1);layout[P].splice(to,0,d.id);redrawKeep()}
function redrawKeep(){drawHome();const b=document.querySelector(`.grid .app[data-app="${drag.id}"]`);b&&b.classList.add('dragging')}
function dragEnd(){const d=drag;drag=null;clearTimeout(d.edgeT);d.gh.remove();ls.setj('npod.layout2',layout);drawHome()}
N.layout=()=>layout;

// ---------- search page ----------
function runSearch(){const q=$('sq').value.trim().toLowerCase(),out=$('sres');out.replaceChildren();$('shint').textContent=q?'':'Search apps and notes';if(!q)return;
 const res=[];for(const[id,a]of Object.entries(N.APPS))if(a.name.toLowerCase().includes(q))res.push([id,a.name,'App',()=>openApp(id)]);
 for(const n of N.notesStore())if(n.text.toLowerCase().includes(q)){const first=n.text.split('\n')[0]||'Untitled';res.push(['notes',first,'Note',()=>openApp('notes',null,{note:n.id})])}
 for(const[id,name,kind,fn]of res.slice(0,12))out.append(h('li',{},h('button',{onclick:fn},N.icon(id),h('span',{class:'ell'},name,h('small',{text:kind})))));
 if(!res.length)$('shint').textContent='No results'}
$('sq').addEventListener('input',runSearch);

// ---------- device fit + clock ----------
function fit(){const vw=innerWidth,vh=innerHeight,bare=vw<520||vh<540;pod.classList.toggle('bare',bare);const land=pod.classList.contains('land');
 const u=bare?Math.min(vw/360,vh/780):land?Math.min(vw*.96/804,vh*.96/384):Math.min(vw*.96/384,vh*.96/804);document.documentElement.style.setProperty('--u',u+'px')}
addEventListener('resize',fit);fit();
function tick(){const n=new Date(),t=N.fmtTime(n);$('clk').textContent=t.replace(/\s?[AP]M/i,'');$('lockT').textContent=t.replace(/\s?[AP]M/i,'');$('lockD').textContent=n.toLocaleDateString([],{weekday:'long',month:'long',day:'numeric'});
 const d=N.daysLeft();$('lockHint').textContent='If found, please return to S. Claus, North Pole. '+(d===0?'Merry Christmas!':d+' day'+(d>1?'s':'')+' until Christmas.');
 const tm=N.timer;if(tm.end){const s=Math.max(0,Math.ceil((tm.end-Date.now())/1000));$('sbTimer').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('sbTimer').classList.add('on')}else $('sbTimer').classList.remove('on')}

// ---------- banner notifications ----------
let bnT=0,bnFn=null;
// A banner that opens an app when tapped would close a running game, so it waits (held) until the player leaves the game.
let onScreen=null,held=null,heldT=0; // onScreen: the last banner shown; held: the newest one waiting
N.banner=(id,title,text,fn)=>{if(fn&&gameOpen()){held=[id,title,text,fn];return}
 if(fn)held=null; // this one is newer than a held one
 onScreen=[id,title,text,fn];$('bnIcon').innerHTML=N.ICON[id]();$('bnT').textContent=title;$('bnX').textContent=text;bnFn=fn;$('banner').classList.add('on');clearTimeout(bnT);bnT=setTimeout(()=>$('banner').classList.remove('on'),4500)};
$('banner').onclick=()=>{$('banner').classList.remove('on');if(bnFn){if(cur)goHome(true);setTimeout(bnFn,cur?500:0)}};
// a game opens while such a banner is showing: take it away at once (no slide, it could still be tapped) and hold it
function holdBanner(){const b=$('banner');if(!bnFn||!b.classList.contains('on'))return;held=onScreen;bnFn=null;clearTimeout(bnT);b.style.transition='none';b.classList.remove('on');b.offsetHeight;b.style.transition=''}
// show the held banner once the closing animation is over; it keeps waiting if another game is open or the phone is locked
function showHeldSoon(){clearTimeout(heldT);heldT=setTimeout(()=>{if(held&&!gameOpen()&&$('lock').classList.contains('gone'))N.banner(...held)},700)}

// ---------- global timer (Clock app) ----------
N.timer={end:null,dur:0,left:0};
setInterval(()=>{tick();const tm=N.timer;if(tm.end&&Date.now()>=tm.end){tm.end=null;tm.left=0;N.chime('alarm');N.banner('clock','Timer','Time\'s up! Ho ho ho.',()=>openApp('clock',null,{tab:2}));N.onTimer&&N.onTimer()}},250);
tick();

// ---------- lock screen ----------
let passed=false,afterUnlock=null;
function tryUnlock(then){afterUnlock=then||null;if(N.S.pass&&!passed){showPass();return}unlock()}
function unlock(){if($('lock').classList.contains('gone'))return;hidePass();if(afterUnlock){const f=afterUnlock;afterUnlock=null;setTimeout(f,380)}$('lock').classList.add('gone');screen.classList.remove('torch');N.startNotifs();showHeldSoon();$('sbLeft').textContent='';$('home').classList.remove('hid');$('home').classList.add('away');requestAnimationFrame(()=>requestAnimationFrame(()=>$('home').classList.remove('away')));setTimeout(()=>{if(!cur){const f=document.querySelector('.grid .app');f&&f.focus({preventScroll:true})}},400)}
N.unlock=unlock;
// passcode (Santa's riddle)
const CODE='1226',HINTS=['Santa\'s note says: "My one day off each year."','The day after Christmas. Month, then day.','It\'s 1, 2, 2, 6.'];let entry='',fails=0,hintI=0;
function pdots(){[...$('pdots').children].forEach((d,i)=>d.classList.toggle('on',i<entry.length))}
function showPass(){entry='';pdots();$('ptitle').textContent='Enter Passcode';$('phint').textContent='';$('pass').classList.add('on');setTimeout(()=>{const k=$('pkeys').querySelector('button');k&&k.focus({preventScroll:true})},60)}
function hidePass(){$('pass').classList.remove('on')}
function pkey(k){if(k==='del'){entry=entry.slice(0,-1);pdots();return}if(entry.length>=4)return;entry+=k;pdots();
 if(entry.length===4)setTimeout(()=>{if(entry===CODE){passed=true;$('ptitle').textContent='Welcome back, Santa!';setTimeout(unlock,350)}else{fails++;$('pdots').animate([{transform:'translateX(0)'},{transform:'translateX(-12px)'},{transform:'translateX(12px)'},{transform:'translateX(0)'}],{duration:300});entry='';pdots();$('ptitle').textContent='Wrong Passcode';if(fails>=2&&!$('phint').textContent){$('phint').textContent=HINTS[0];hintI=1}}},150)}
$('pkeys').replaceChildren(...['1','2','3','4','5','6','7','8','9','','0','del'].map(k=>{if(!k)return h('span');const b=h('button',{text:k==='del'?'Delete':k,'aria-label':k==='del'?'Delete digit':k,class:k==='del'?'del':''});b.onclick=()=>pkey(k);return b}));
$('pHint').onclick=()=>{$('phint').textContent=HINTS[Math.min(hintI,HINTS.length-1)];hintI++};
$('pCancel').onclick=()=>hidePass();
function intro(){if(ls.get('npod.santa.found','')){return}$('intro').classList.add('on');$('introOk').focus({preventScroll:true})}
$('introOk').onclick=()=>{ls.set('npod.santa.found','1');$('intro').classList.remove('on')};
// swipe up to unlock (lock screen) and to go home (home bar)
let up=null;
$('lock').addEventListener('pointerdown',e=>{if(e.target.closest('button,.pass,.intro'))return;up={y:e.clientY,id:e.pointerId}});
$('homebar').addEventListener('pointerdown',e=>{up={y:e.clientY,id:e.pointerId,bar:true};e.preventDefault()});
addEventListener('pointerup',e=>{if(!up||e.pointerId!==up.id)return;const dy=e.clientY-up.y,wasBar=up.bar;up=null;const locked=!$('lock').classList.contains('gone');
 if(dy<-40||(wasBar&&Math.abs(dy)<8)){if(locked){if(!$('pass').classList.contains('on')&&!$('intro').classList.contains('on'))tryUnlock()}else if(wasBar)goHome()}});
$('unlockHint').onclick=()=>tryUnlock();
$('flash').onclick=()=>{const on=!screen.classList.contains('torch');screen.classList.toggle('torch',on);$('flash').setAttribute('aria-pressed',String(on))};
$('cam').onclick=()=>tryUnlock(()=>openApp('camera'));
const ago=t=>{const m=Math.floor((Date.now()-t)/60000);return m<1?'now':m<60?m+'m ago':Math.floor(m/60)+'h ago'};
function lockNote(){const box=$('lockNotes');box.replaceChildren();let list=N.notifs().slice(-3).reverse();
 if(!list.length){const m=N.msgStore();list=Object.entries(m).filter(([,v])=>v.unread).slice(0,2).map(([k,v])=>{const last=v.log.filter(x=>x[0]==='them').pop();return{app:'chat',title:N.CONTACTS[k].name,text:last?last[1]:'',arg:{thread:k},t:0}})}
 for(const n of list)box.append(h('button',{class:'note-card on',onclick:()=>tryUnlock(()=>openApp(n.app,null,n.arg))},h('span',{class:'bi',html:N.ICON[n.app]()}),h('span',{class:'grow'},h('b',{},n.title,n.t?h('small',{text:ago(n.t),style:'float:right;font-weight:400;opacity:.8;font-size:calc(var(--u)*12)'}):null),h('span',{class:'ell2',text:n.text}))))}
N.lockNote=lockNote;
function lockDevice(){passed=false;hidePass();screen.classList.remove('torch');$('lock').classList.remove('gone');$('home').classList.add('hid');lockNote();intro();$('sbLeft').textContent='North Pole'}

// ---------- notifications ----------
N.notifs=()=>ls.json('npod.notifs',[]);
N.clearNotifs=app=>{if(held&&held[0]===app)held=null;const l=N.notifs().filter(n=>n.app!==app);ls.setj('npod.notifs',l)};
N.pushNotif=n=>{n.t=Date.now();const l=N.notifs();l.push(n);ls.setj('npod.notifs',l.slice(-20));N.chime('msg');
 if(!$('lock').classList.contains('gone')){lockNote();return}
 N.banner(n.app,n.title,n.text,()=>openApp(n.app,null,n.arg));if(!cur&&!drag&&!jiggle)drawHome()};
function incoming(){if(N.S.notifs===false)return;let i=+ls.get('npod.notif.i','0')||0;let ev=N.INCOMING[i];
 if(!ev){const ids=Object.keys(N.CONTACTS),c=ids[Math.floor(Math.random()*ids.length)],can=N.CONTACTS[c].canned;ev=['text',c,can[Math.floor(Math.random()*can.length)]]}
 ls.set('npod.notif.i',String(i+1));
 if(ev[0]==='text'){const c=ev[1],m=N.msgStore();m[c].log.push(['them',ev[2]]);
  if(cur==='chat'&&N.liveThread&&N.liveThread.id===c){N.saveMsgs(m);N.liveThread.add(ev[2]);N.chime('msg');return}
  m[c].unread=true;N.saveMsgs(m);N.pushNotif({app:'chat',title:N.CONTACTS[c].name,text:ev[2],arg:{thread:c}})}
 else if(ev[0]==='mail'){const m=N.deliverMail(ev[1]);if(m)N.pushNotif({app:'mail',title:m.from,text:m.subj,arg:{mail:ev[1]}});else incoming()}
 else if(ev[0]==='call'){const inGame=cur&&N.APPS[cur]&&N.APPS[cur].game;if(!$('lock').classList.contains('gone')||inGame||N.inCall&&N.inCall()||!N.incomingCall||!N.incomingCall(ev[1]))N.missedCall&&N.missedCall(ev[1])}
 else if(ev[0]==='elfie'){N.elfieNotify&&N.elfieNotify(ev[1],ev[2]);N.pushNotif({app:'elfie',title:'Elfie',text:ev[1]+' '+ev[2],arg:{tab:'activity'}})}}
N.incoming=incoming;
let nT=0;function schedule(ms){clearTimeout(nT);nT=setTimeout(()=>{if(document.hidden){schedule(5000);return}incoming();schedule(40000+Math.random()*35000)},ms)}
N.startNotifs=()=>{if(!nT)schedule(12000)};

// ---------- open / close apps ----------
let cur=null;N.stopFns=[];
function openApp(id,btn,opts={}){if(cur||jiggle)return;const a=N.APPS[id];if(!a)return;cur=id;pod.classList.add('inapp');N.clearNotifs(id);
 btn=btn||document.querySelector(`.app[data-app="${id}"]`);const s=screen.getBoundingClientRect(),sc=s.width/screen.offsetWidth;let ox=s.width/2,oy=s.height/2;
 if(btn&&btn.offsetParent){const r=btn.getBoundingClientRect();ox=(r.left+r.width/2-s.left)/sc;oy=(r.top+r.height/2-s.top)/sc}
 $('home').classList.add('away');
 if(a.game){holdBanner();screen.classList.add('inapp-game');const land=a.land&&!pod.classList.contains('bare');const go=()=>{frame.style.transformOrigin=land?'50% 50%':`${ox}px ${oy}px`;frame.src=a.game;frame.classList.add('on','opening');frame.addEventListener('animationend',()=>frame.classList.remove('opening'),{once:true})};
  if(land){pod.classList.add('land');fit();pod.animate([{transform:'rotate(90deg) scale(.85)'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'});setTimeout(go,420)}else go()}
 else{screen.classList.toggle('lightapp',id!=='calc');view.style.background='';view.replaceChildren();try{N.VIEWS[id](view,opts)}catch(err){console.error(err)}view.style.transformOrigin=`${ox}px ${oy-20}px`;view.classList.add('on','opening');view.addEventListener('animationend',()=>view.classList.remove('opening'),{once:true})}}
N.openApp=openApp;
frame.addEventListener('load',()=>{if(frame.getAttribute('src')&&frame.getAttribute('src')!=='about:blank'){try{frame.focus();frame.contentWindow.focus()}catch(e){}}});
function goHome(quick){if(!$('lock').classList.contains('gone'))return;if(jiggle){setJiggle(false);return}
 if(!cur){if(page!==1)setPage(1);else{$('home').classList.add('away');requestAnimationFrame(()=>requestAnimationFrame(()=>$('home').classList.remove('away')))}return}
 const was=cur;cur=null;N.stopFns.forEach(f=>{try{f()}catch(e){}});N.stopFns=[];
 frame.classList.remove('on');frame.src='about:blank';view.classList.remove('on');view.replaceChildren();screen.classList.remove('inapp-game','lightapp');pod.classList.remove('inapp');
 if(pod.classList.contains('land')){pod.classList.remove('land');fit();pod.animate([{transform:'rotate(-90deg) scale(.85)'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'})}
 drawHome();showHeldSoon();$('home').classList.add('away');requestAnimationFrame(()=>requestAnimationFrame(()=>$('home').classList.remove('away')));
 if(!quick)setTimeout(()=>{const b=document.querySelector(`.app[data-app="${was}"]`);b&&b.offsetParent&&b.focus({preventScroll:true})},350)}
N.goHome=goHome;
N.switchApp=(id,opts)=>{if(cur===id&&!opts)return;goHome(true);setTimeout(()=>openApp(id,null,opts||{}),80)};
$('homebar').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goHome()}});
$('side').onclick=()=>{if(!$('lock').classList.contains('gone'))return;if(cur)goHome(true);if(jiggle)setJiggle(false);setTimeout(lockDevice,cur?0:0)};
$('ring').onclick=()=>{const m=!N.muted();N.setMuted(m);$('ring').setAttribute('aria-pressed',String(m));N.banner('settings',m?'Silent Mode On':'Silent Mode Off',m?'Sounds are off on Santa\'s phone.':'Sounds are back on.')};
$('ring').setAttribute('aria-pressed',String(N.muted()));
// ---------- volume buttons ----------
let volT=0;function setVol(d){const v=Math.max(0,Math.min(16,N.vol()+d));ls.set('npod.vol',String(v));const hud=$('volhud');$('volfill').style.height=(v/16*100)+'%';hud.classList.add('on');hud.querySelector('.vx').style.display=v?'none':'';clearTimeout(volT);volT=setTimeout(()=>hud.classList.remove('on'),1400);
 try{frame.contentWindow.postMessage({npvol:v},'*')}catch(e){}N.onVol&&N.onVol(v);
 if(!N.muted()&&v>0){const ac=N.audio();if(ac){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=1800;g.gain.setValueAtTime(.06*N.volF()+.0002,t);g.gain.exponentialRampToValueAtTime(.0001,t+.04);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.05)}}
 $('volsr').textContent='Volume '+Math.round(v/16*100)+' percent'}
N.setVol=setVol;
// keep the device frame from being scrolled by focus or scrollIntoView
[screen,pod,view,$('home')].forEach(el=>el&&el.addEventListener('scroll',()=>{if(el.scrollTop||el.scrollLeft){el.scrollTop=0;el.scrollLeft=0}}));
$('volup').onclick=()=>setVol(1);$('voldn').onclick=()=>setVol(-1);
N.updateBadges=()=>{if(!cur)drawHome()};

// ---------- keyboard ----------
// While a game is open, keys pressed on the phone page (for example after clicking the volume buttons)
// are passed on to the game, and once the key is let go the game frame gets focus back so the next keys go straight to it.
// Keys pressed while the game already has focus never reach this page, so they are not handled twice.
const gameOpen=()=>!!(cur&&N.APPS[cur]&&N.APPS[cur].game);
// tabNav is true when focus last moved by keyboard (Tab) rather than by a mouse click or touch
let tabNav=false,ptrAt=0;addEventListener('pointerdown',()=>{ptrAt=Date.now();tabNav=false},true);addEventListener('focusin',()=>{tabNav=Date.now()-ptrAt>500},true);
function keepKey(e){if(e.key==='Tab')return true;
 if(e.type==='keydown'&&(e.ctrlKey||e.metaKey||e.altKey||/^F\d+$/.test(e.key)))return true; // browser shortcuts stay with the page
 // a phone button reached with Tab still gets Enter/Space so keyboard users can press it (after a mouse click they go to the game)
 return tabNav&&(e.key==='Enter'||e.key===' ')&&!!e.target&&e.target!==document.body}
// The key is sent with postMessage because when index.html is opened from a file the browser treats the game
// frame as a separate site and blocks direct access to it. Each game replays it (games/common.js, krampus.html, nicelist.html).
function forwardKey(e){const w=frame.contentWindow;if(!w)return false;
 // games read e.code (and some e.key), so send both
 try{w.postMessage({npkey:{type:e.type,key:e.key,code:e.code,location:e.location,repeat:e.repeat,shiftKey:e.shiftKey}},'*')}catch(err){return false}
 // focus moves on key release, not press: the message arrives a moment later, and the real key release must not reach the game before it
 if(e.type==='keyup'){try{frame.focus();w.focus()}catch(err){}}return true}
addEventListener('keydown',e=>{const typing=e.target&&/INPUT|TEXTAREA/.test(e.target.tagName);
 if(!$('lock').classList.contains('gone')){if($('intro').classList.contains('on')){if(e.key==='Enter'||e.key===' '){e.preventDefault();$('introOk').click()}return}if($('pass').classList.contains('on')){if(/^\d$/.test(e.key)){e.preventDefault();pkey(e.key)}else if(e.key==='Backspace'){e.preventDefault();pkey('del')}else if(e.key==='Escape'){$('pCancel').click()}return}if(e.key==='Enter'||e.key===' '){e.preventDefault();tryUnlock()}return}
 if(e.key==='Home'||(e.key==='Escape'&&jiggle)){e.preventDefault();goHome();return}
 // game open: hand the key to the game (Escape pauses there, it does not close the game)
 if(gameOpen()&&!typing){if(!keepKey(e)&&forwardKey(e))e.preventDefault();return}
 if(e.key==='Escape'&&!typing&&cur){e.preventDefault();goHome();return}
 if(!cur&&!typing&&!drag){if(e.key==='ArrowLeft'){e.preventDefault();setPage(page-1)}else if(e.key==='ArrowRight'){e.preventDefault();setPage(page+1)}}});
// also pass key releases on, so games that track held keys (Elf Hop, Rocket Reindeer, Nice List) don't get a key stuck down
addEventListener('keyup',e=>{const typing=e.target&&/INPUT|TEXTAREA/.test(e.target.tagName);if(gameOpen()&&!typing&&!keepKey(e))forwardKey(e)});

// ---------- start ----------
drawHome();setPage(1,true);
if(N.S.lock)lockDevice();else unlock();
window.__NP={incoming:()=>N.incoming(),openById:id=>openApp(id),goHome,unlock,tryUnlock,pkey,lockDeviceNow:()=>$('side').click(),setPage,get page(){return page},get cur(){return cur},setJiggle,layout:()=>layout,timer:N.timer,lockDevice};
})();
