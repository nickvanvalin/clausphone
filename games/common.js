// Shared helpers for NorthPod games: Web Audio, mute, best scores, overlays.
window.NP=(()=>{
 const A={c:null,m:null,n:null,mute:false};
 const NPV=()=>{try{const v=+localStorage.getItem('npod.vol');return localStorage.getItem('npod.vol')===null||isNaN(v)?1:Math.max(0,Math.min(16,v))/12}catch(e){return 1}};
 addEventListener('message',e=>{if(e.data&&e.data.npvol!=null&&A.m&&!A.mute)A.m.gain.value=.7*e.data.npvol/12});
 // keys pressed on the phone page while this game is open are sent here (js/core.js); replay them as if pressed in the game
 addEventListener('message',e=>{const k=e.data&&e.data.npkey;if(!k||parent===window||e.source!==parent)return;(document.activeElement||document.body).dispatchEvent(new KeyboardEvent(k.type==='keyup'?'keyup':'keydown',{key:k.key,code:k.code,location:k.location,repeat:k.repeat,shiftKey:k.shiftKey,bubbles:true,cancelable:true}))});
 try{A.mute=localStorage.getItem('npod.mute')==='1'}catch(e){}
 function init(){if(A.c){if(A.c.state!=='running')A.c.resume().catch(()=>{});return}
  try{A.c=new(window.AudioContext||window.webkitAudioContext)();A.m=A.c.createGain();A.m.gain.value=A.mute?0:.7*NPV();A.m.connect(A.c.destination);
   const n=A.c.sampleRate,b=A.c.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;A.n=b}catch(e){A.c=null}}
 function tone(f,dur,o={}){if(!A.c)return;const{type='sine',vol=.2,t0=0,f2=0,at=.005}=o,t=A.c.currentTime+t0,os=A.c.createOscillator(),g=A.c.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(f2)os.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+dur);os.connect(g);g.connect(A.m);os.start(t);os.stop(t+dur+.05)}
 function noise(dur,o={}){if(!A.c)return;const{vol=.2,t0=0,type='highpass',f=1000,f2=0,q=1,at=.003}=o,t=A.c.currentTime+t0,s=A.c.createBufferSource(),fl=A.c.createBiquadFilter(),g=A.c.createGain();s.buffer=A.n;fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(A.m);s.start(t,Math.random()*.4);s.stop(t+dur+.05)}
 function loop(type='bandpass',f=900){if(!A.c)return null;const s=A.c.createBufferSource(),fl=A.c.createBiquadFilter(),g=A.c.createGain();s.buffer=A.n;s.loop=true;fl.type=type;fl.frequency.value=f;g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(A.m);s.start();return{g,fl,set(v){g.gain.setTargetAtTime(v,A.c.currentTime,.03)},stop(){try{s.stop()}catch(e){}}}}
 const ON='<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',OFF='<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
 function muteBtn(el){const r=()=>{el.innerHTML=A.mute?OFF:ON;el.setAttribute('aria-label',A.mute?'Unmute':'Mute')};r();el.addEventListener('click',e=>{e.stopPropagation();A.mute=!A.mute;try{localStorage.setItem('npod.mute',A.mute?'1':'0')}catch(err){}if(A.m)A.m.gain.value=A.mute?0:.7*NPV();r()})}
 function best(key,v){let b=0;try{b=+localStorage.getItem('npod.best.'+key)||0}catch(e){}if(v!==undefined&&v>b){b=v;try{localStorage.setItem('npod.best.'+key,String(v))}catch(e){}}return b}
 const $=id=>document.getElementById(id);
 function show(id,on){$(id).classList.toggle('on',on)}
 return{A,init,tone,noise,loop,muteBtn,best,$,show};
})();
