// ClausPhone apps, part 2: Mail, Photos, Camera, Phone, Contacts, Reminders, Find My Reindeer.
window.NPOD=window.NPOD||{};
(()=>{
const N=window.NPOD,V=N.VIEWS,h=(...a)=>N.h(...a),nav=(...a)=>N.nav(...a),ls=()=>N.ls;
const T0=Date.now();
const when=t=>{const d=new Date(t),n=new Date(),day=864e5,sod=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime();
 if(t>=sod)return N.fmtTime(d);if(t>=sod-day)return'Yesterday';if(t>=sod-6*day)return d.toLocaleDateString([],{weekday:'long'});return d.toLocaleDateString([],{month:'numeric',day:'numeric',year:'2-digit'})};
const dur=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const toast=(id,title,text)=>N.banner(id,title,text);
const SV=(p,w=22)=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" aria-hidden="true">${p}</svg>`;
const IC={
 flag:SV('<path d="M5 21V4m0 0h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
 flagF:SV('<path d="M5 21V4h11l-2 4 2 4H5" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
 env:SV('<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3.5 6 8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="2"/>'),
 arch:SV('<rect x="3" y="4" width="18" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 9v10h14V9M10 13h4" fill="none" stroke="currentColor" stroke-width="2"/>'),
 trash:SV('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
 reply:SV('<path d="M10 6 4 12l6 6M4 12h10a6 6 0 0 1 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
 pen:SV('<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
 inbox:SV('<path d="M3 13h5l1 3h6l1-3h5M5 5h14l2 8v6H3v-6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
 sent:SV('<path d="M21 3 3 10.5l7 2.5M21 3l-7 18-4-8M21 3 10 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
 phone:SV('<path d="M6.6 3h3l1.6 4.5-2.2 1.6a12 12 0 0 0 5.9 5.9l1.6-2.2L21 14.4v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3z" fill="currentColor"/>'),
 msg:SV('<path d="M12 4c5 0 9 3.1 9 7s-4 7-9 7c-1 0-2-.1-2.9-.4L5 19.5l1.2-3.3C4.2 14.9 3 13 3 11c0-3.9 4-7 9-7z" fill="currentColor"/>'),
 mail:SV('<rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="currentColor"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5" fill="none" stroke="#fff" stroke-width="1.6"/>'),
 cam:SV('<path d="M4 7h3l2-2.5h6L17 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm8 11a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z" fill="currentColor"/>'),
 star:SV('<path d="m12 3 2.7 5.6 6.2.9-4.5 4.3 1.1 6.1L12 17l-5.5 2.9 1.1-6.1L3.1 9.5l6.2-.9z" fill="currentColor"/>'),
 starO:SV('<path d="m12 3 2.7 5.6 6.2.9-4.5 4.3 1.1 6.1L12 17l-5.5 2.9 1.1-6.1L3.1 9.5l6.2-.9z" fill="none" stroke="currentColor" stroke-width="1.8"/>'),
 clock:SV('<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),
 user:SV('<circle cx="12" cy="8" r="4.5" fill="currentColor"/><path d="M3.5 21c1.5-4.5 5-6.5 8.5-6.5s7 2 8.5 6.5z" fill="currentColor"/>'),
 pad:SV([5,12,19].flatMap(x=>[5,12,19].map(y=>`<circle cx="${x}" cy="${y}" r="2.4" fill="currentColor"/>`)).join('')),
 vm:SV('<circle cx="6.5" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.5" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6.5 16h11" stroke="currentColor" stroke-width="2.2"/>'),
 mute:SV('<path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3M4 3l16 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
 spk:SV('<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
 heart:SV('<path d="M12 20.5s-7.5-4.6-9.5-9.4C1 7.5 3.5 4 7 4c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.5 0 6 3.5 4.5 7.1-2 4.8-9.5 9.4-9.5 9.4z" fill="none" stroke="currentColor" stroke-width="2"/>'),
 heartF:SV('<path d="M12 20.5s-7.5-4.6-9.5-9.4C1 7.5 3.5 4 7 4c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.5 0 6 3.5 4.5 7.1-2 4.8-9.5 9.4-9.5 9.4z" fill="#ff3b30"/>'),
 share:SV('<path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
 flip:SV('<path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2M20 4v4h-4M4 20v-4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
 bolt:SV('<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/>')};

// ================= styles =================
const st=document.createElement('style');st.textContent=`
.ml-chips{display:flex;gap:calc(var(--u)*8);padding:calc(var(--u)*8) calc(var(--u)*14);background:#fff;border-bottom:.5px solid #e5e5ea}
.ml-chips button{border:0;border-radius:999px;padding:calc(var(--u)*6) calc(var(--u)*14);background:#efeff4;color:#000;font-size:calc(var(--u)*14);font-weight:600}
.ml-chips button[aria-pressed=true]{background:var(--blue);color:#fff}
.ml-row{position:relative;overflow:hidden;border-bottom:.5px solid #c6c6c8;background:#fff}
.ml-row .bgL,.ml-row .bgR{position:absolute;top:0;bottom:0;display:flex;align-items:center;padding:0 calc(var(--u)*20);color:#fff;font-weight:700;font-size:calc(var(--u)*14);opacity:0}
.ml-row .bgL{left:0;right:0;background:#007aff}.ml-row .bgR{left:0;right:0;justify-content:flex-end;background:#af52de}
.ml-row .bgR.tr{background:#ff3b30}
.ml-row>button{all:unset;box-sizing:border-box;position:relative;display:flex;gap:calc(var(--u)*10);width:100%;padding:calc(var(--u)*10) calc(var(--u)*14) calc(var(--u)*10) calc(var(--u)*8);background:#fff;cursor:pointer;touch-action:pan-y}
.ml-row .lead{width:calc(var(--u)*14);flex:none;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*6);padding-top:calc(var(--u)*5)}
.ml-row .fl{color:#ff9500;width:calc(var(--u)*13);height:calc(var(--u)*13)}.ml-row .fl svg{width:100%;height:100%}
.ml-row .top{display:flex;gap:calc(var(--u)*8);align-items:baseline}.ml-row .top b{flex:1;color:#111;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ml-row .tm{color:#8e8e93;font-size:calc(var(--u)*13);flex:none}
.ml-hint{text-align:center;color:#8e8e93;font-size:calc(var(--u)*12);padding:calc(var(--u)*12)}
.ml-tb{flex:none;display:flex;justify-content:space-around;padding:calc(var(--u)*8) 0 calc(var(--u)*28);background:rgba(249,249,250,.96);border-top:.5px solid #c6c6c8}
.ml-tb button{border:0;background:none;color:var(--blue);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);font-size:calc(var(--u)*10);padding:0 calc(var(--u)*6)}
.ml-tb button svg{width:calc(var(--u)*24);height:calc(var(--u)*24)}
.ml-tb button.on{color:#ff9500}
.ml-hd{padding:calc(var(--u)*14) calc(var(--u)*16) calc(var(--u)*10);border-bottom:.5px solid #e5e5ea;display:flex;gap:calc(var(--u)*12)}
.av-i{width:calc(var(--u)*40);height:calc(var(--u)*40);border-radius:50%;flex:none;display:grid;place-items:center;color:#fff;font-weight:600;font-size:calc(var(--u)*16);background:linear-gradient(#a5abb8,#7d8391)}
.cmp label{display:flex;gap:calc(var(--u)*8);align-items:center;padding:calc(var(--u)*10) calc(var(--u)*16);border-bottom:.5px solid #e5e5ea;color:#8e8e93;font-size:calc(var(--u)*15)}
.cmp input,.cmp select{flex:1;border:0;font-size:calc(var(--u)*15);color:#000;background:none;outline:none;min-width:0}
.cmp textarea{width:100%;box-sizing:border-box;border:0;padding:calc(var(--u)*14) calc(var(--u)*16);font:calc(var(--u)*16)/1.5 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;min-height:calc(var(--u)*240);resize:none;outline:none;color:#000;background:#fff}
.ph-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*2)}
.ph-grid button{border:0;padding:0;background:#ddd;position:relative}
.ph-grid .hb{position:absolute;left:calc(var(--u)*4);bottom:calc(var(--u)*3);z-index:2;width:calc(var(--u)*14);height:calc(var(--u)*14)}
.ph-grid .hb svg{width:100%;height:100%;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}
.seg{display:flex;background:#e3e3e8;border-radius:calc(var(--u)*9);padding:calc(var(--u)*2);margin:calc(var(--u)*8) calc(var(--u)*14)}
.seg button{flex:1;border:0;background:none;border-radius:calc(var(--u)*7);padding:calc(var(--u)*6) 0;font-size:calc(var(--u)*13);font-weight:600;color:#000}
.seg button[aria-pressed=true]{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.15)}
.cam{flex:1;display:flex;flex-direction:column;background:#000;color:#fff;min-height:0}
.cam-top{flex:none;display:flex;justify-content:space-between;align-items:center;padding:calc(var(--u)*6) calc(var(--u)*16)}
.cam-top button{border:0;background:rgba(255,255,255,.12);color:#fff;border-radius:999px;width:calc(var(--u)*34);height:calc(var(--u)*34);display:grid;place-items:center}
.cam-top button[aria-pressed=true]{color:#ffd60a}
.cam-vf{position:relative;flex:none;width:100%;aspect-ratio:3/4;overflow:hidden;background:#111}
.cam-vf .ph{position:absolute;inset:0;aspect-ratio:auto;height:100%}
.cam-vf .ph>svg{transform:scale(1.08);animation:sway 9s ease-in-out infinite alternate}
@keyframes sway{from{transform:scale(1.1) translate(-2%,1%)}to{transform:scale(1.1) translate(2%,-1%)}}
.cam-vf video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}
.cam-vf .grid{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent 33.2%,rgba(255,255,255,.25) 33.3%,transparent 33.5%,transparent 66.5%,rgba(255,255,255,.25) 66.6%,transparent 66.8%),linear-gradient(transparent 33.2%,rgba(255,255,255,.25) 33.3%,transparent 33.5%,transparent 66.5%,rgba(255,255,255,.25) 66.6%,transparent 66.8%)}
.cam-vf .hat{position:absolute;left:28%;top:2%;width:44%;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.4))}
.cam-vf .pb{position:absolute;right:-40%;bottom:-6%;width:46%;transition:right .9s cubic-bezier(.3,1.4,.5,1);pointer-events:none}
.cam-vf .pb.in{right:-6%}
.cam-vf .note{position:absolute;left:0;right:0;bottom:calc(var(--u)*8);text-align:center;font-size:calc(var(--u)*12);color:#fff;text-shadow:0 1px 3px #000;padding:0 calc(var(--u)*12)}
.cam-vf .flashfx{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.cam-vf .flashfx.go{animation:fx .35s ease-out}@keyframes fx{0%{opacity:.95}100%{opacity:0}}
.cam-vf .look{position:absolute;top:50%;margin-top:calc(var(--u)*-18);width:calc(var(--u)*32);height:calc(var(--u)*36);border:0;border-radius:calc(var(--u)*8);background:rgba(0,0,0,.35);color:#fff;font-size:calc(var(--u)*22)}
.cam-filters{flex:none;display:flex;gap:calc(var(--u)*14);justify-content:center;padding:calc(var(--u)*10) 0 calc(var(--u)*4);font-size:calc(var(--u)*12);letter-spacing:.06em;text-transform:uppercase}
.cam-filters button{border:0;background:none;color:#aaa;font-weight:600;font-size:inherit;letter-spacing:inherit;text-transform:inherit;padding:0}
.cam-filters button[aria-pressed=true]{color:#ffd60a}
.cam-bot{flex:1;display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*30) calc(var(--u)*18)}
.cam-thumb{width:calc(var(--u)*48);height:calc(var(--u)*48);border-radius:calc(var(--u)*8);overflow:hidden;border:2px solid #fff;padding:0;background:#222}
.cam-thumb .ph{width:100%;height:100%;aspect-ratio:auto}
.cam-shut{width:calc(var(--u)*72);height:calc(var(--u)*72);border-radius:50%;border:calc(var(--u)*4) solid #fff;background:#fff;box-shadow:inset 0 0 0 calc(var(--u)*3) #000;padding:0}
.cam-shut:active{transform:scale(.92)}
.cam-flip{width:calc(var(--u)*48);height:calc(var(--u)*48);border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;display:grid;place-items:center}
.ov{position:absolute;inset:0;z-index:58;display:flex;flex-direction:column;align-items:center;color:#fff;padding-top:calc(var(--u)*70);background:radial-gradient(120% 80% at 50% 0%,#3a4a6a,#0c1020 70%);font-family:inherit}
.incall .status{color:#fff!important}
.ov .nm{font-size:calc(var(--u)*30);font-weight:500;margin-top:calc(var(--u)*14);text-align:center;padding:0 calc(var(--u)*16)}
.ov .stt{font-size:calc(var(--u)*16);color:rgba(255,255,255,.7);margin-top:calc(var(--u)*4);font-variant-numeric:tabular-nums}
.ov .bigav .el-av,.ov .bigav .av-i{width:calc(var(--u)*96)!important;height:calc(var(--u)*96)!important;font-size:calc(var(--u)*38)}
.ov .tx{flex:1;width:100%;overflow:auto;padding:calc(var(--u)*14) calc(var(--u)*18);display:flex;flex-direction:column;gap:calc(var(--u)*8);min-height:0}
.ov .tx div{background:rgba(255,255,255,.14);border-radius:calc(var(--u)*14);padding:calc(var(--u)*8) calc(var(--u)*12);font-size:calc(var(--u)*15);line-height:1.35;max-width:88%;align-self:flex-start}
.ov .tx div.me{align-self:flex-end;background:rgba(52,199,89,.35)}
.ov .tx div.sys{align-self:center;background:none;color:rgba(255,255,255,.6);font-size:calc(var(--u)*13);text-align:center}
.ov .say{display:flex;gap:calc(var(--u)*8);width:100%;padding:0 calc(var(--u)*16) calc(var(--u)*10);box-sizing:border-box}
.ov .say input{flex:1;border:0;border-radius:999px;padding:calc(var(--u)*9) calc(var(--u)*14);background:rgba(255,255,255,.16);color:#fff;font-size:calc(var(--u)*15);outline:none}
.ov .say input::placeholder{color:rgba(255,255,255,.55)}
.ov .say button{border:0;border-radius:999px;background:#34c759;color:#fff;font-weight:600;padding:0 calc(var(--u)*14);font-size:calc(var(--u)*15)}
.ov .btns{display:grid;grid-template-columns:repeat(3,calc(var(--u)*72));gap:calc(var(--u)*16) calc(var(--u)*26);padding:calc(var(--u)*6) 0 calc(var(--u)*14)}
.ov .cb{display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*5);font-size:calc(var(--u)*12);color:#fff;border:0;background:none;padding:0}
.ov .cb span{width:calc(var(--u)*66);height:calc(var(--u)*66);border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center}
.ov .cb svg{width:calc(var(--u)*28);height:calc(var(--u)*28)}
.ov .cb[aria-pressed=true] span{background:#fff;color:#111}
.ov .cb.end span{background:#ff3b30}.ov .cb.ok span{background:#34c759}
.ov .cb.end svg{transform:rotate(135deg)}
.ov .row2{display:flex;gap:calc(var(--u)*90);padding-bottom:calc(var(--u)*60);margin-top:auto}
.kp{display:grid;grid-template-columns:repeat(3,calc(var(--u)*76));gap:calc(var(--u)*14) calc(var(--u)*24);justify-content:center;padding:calc(var(--u)*8) 0}
.kp button{width:calc(var(--u)*76);height:calc(var(--u)*76);border-radius:50%;border:0;background:#e5e5ea;color:#000;font-size:calc(var(--u)*32);line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0}
.kp button small{font-size:calc(var(--u)*10);font-weight:700;letter-spacing:.15em;color:#333}
.kp button:active{background:#c7c7cc}
.kp-num{text-align:center;font-size:calc(var(--u)*34);min-height:calc(var(--u)*46);padding:calc(var(--u)*20) calc(var(--u)*16) 0;color:#000;font-variant-numeric:tabular-nums;overflow:hidden;white-space:nowrap}
.kp-who{text-align:center;color:var(--blue);font-size:calc(var(--u)*15);min-height:calc(var(--u)*22)}
.cc-hd{text-align:center;padding:calc(var(--u)*18) calc(var(--u)*16) calc(var(--u)*10);background:linear-gradient(#e6e8ee,#f2f2f7)}
.cc-hd .el-av,.cc-hd .av-i{width:calc(var(--u)*96)!important;height:calc(var(--u)*96)!important;font-size:calc(var(--u)*38)}
.cc-hd h2{margin:calc(var(--u)*10) 0 0;font-size:calc(var(--u)*26);font-weight:600;color:#000}
.cc-acts{display:flex;justify-content:center;gap:calc(var(--u)*8);padding:calc(var(--u)*12) calc(var(--u)*14)}
.cc-acts button{flex:1;max-width:calc(var(--u)*78);border:0;border-radius:calc(var(--u)*10);background:#fff;color:var(--blue);padding:calc(var(--u)*8) 0;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*3);font-size:calc(var(--u)*11)}
.cc-acts button:disabled{color:#c7c7cc}
.cc-f{padding:calc(var(--u)*9) calc(var(--u)*16);border-bottom:.5px solid #e5e5ea;font-size:calc(var(--u)*16);color:#000}
.cc-f small{display:block;font-size:calc(var(--u)*13);color:#3c3c43;opacity:.7}
.cc-f a,.cc-f .lk{color:var(--blue);border:0;background:none;padding:0;font-size:inherit;text-align:left}
.sec-h{position:sticky;top:0;background:#f2f2f7;padding:calc(var(--u)*3) calc(var(--u)*16);font-weight:700;font-size:calc(var(--u)*14);color:#000;z-index:1}
.srch{margin:calc(var(--u)*8) calc(var(--u)*14);display:flex;align-items:center;gap:calc(var(--u)*6);background:#e3e3e8;border-radius:calc(var(--u)*10);padding:calc(var(--u)*7) calc(var(--u)*10);color:#8e8e93}
.srch input{flex:1;border:0;background:none;font-size:calc(var(--u)*16);color:#000;outline:none;min-width:0}
.rm-tiles{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*10);padding:calc(var(--u)*12) calc(var(--u)*14) 0}
.rm-tiles>div{background:#fff;border-radius:calc(var(--u)*12);padding:calc(var(--u)*10) calc(var(--u)*12);display:flex;justify-content:space-between;align-items:flex-start}
.rm-tiles b{font-size:calc(var(--u)*26)}.rm-tiles span{font-size:calc(var(--u)*14);color:#8e8e93;font-weight:600}
.rm-ic{width:calc(var(--u)*30);height:calc(var(--u)*30);border-radius:50%;display:grid;place-items:center;color:#fff;flex:none}
.rm-ic svg{width:60%;height:60%}
.rm-it{display:flex;gap:calc(var(--u)*12);align-items:flex-start;padding:calc(var(--u)*10) calc(var(--u)*16) calc(var(--u)*10) calc(var(--u)*14);border-bottom:.5px solid #e5e5ea;background:#fff}
.rm-ck{width:calc(var(--u)*23);height:calc(var(--u)*23);border-radius:50%;border:calc(var(--u)*2) solid #c7c7cc;background:none;flex:none;padding:0;display:grid;place-items:center}
.rm-ck[aria-checked=true]{border-color:var(--c)}
.rm-ck[aria-checked=true]::after{content:"";width:calc(var(--u)*13);height:calc(var(--u)*13);border-radius:50%;background:var(--c)}
.rm-it.done .t{color:#8e8e93}
.rm-it .t{flex:1;font-size:calc(var(--u)*16);color:#000;line-height:1.3;padding-top:calc(var(--u)*1)}
.rm-add{display:flex;gap:calc(var(--u)*10);align-items:center;padding:calc(var(--u)*10) calc(var(--u)*16);font-size:calc(var(--u)*16);font-weight:600}
.rm-add input{flex:1;border:0;font-size:calc(var(--u)*16);outline:none;background:none;color:#000}
.fm-map{position:relative;flex:none;height:46%;background:#dfe8f2;overflow:hidden}
.fm-map svg.m{position:absolute;inset:0;width:100%;height:100%}
.fm-pin{position:absolute;transform:translate(-50%,-100%);border:0;background:none;padding:0;transition:left 1s linear,top 1s linear}
.fm-pin .b{display:block;width:calc(var(--u)*36);height:calc(var(--u)*36);border-radius:50%;background:#fff;padding:calc(var(--u)*2);box-shadow:0 2px 6px rgba(0,0,0,.35)}
.fm-pin .b>*{width:100%!important;height:100%!important;margin:0!important;box-shadow:none!important}
.fm-pin::after{content:"";display:block;width:0;height:0;margin:-1px auto 0;border:calc(var(--u)*6) solid transparent;border-top-color:#fff;border-bottom:0}
.fm-pin.sel .b{background:#34c759;transform:scale(1.15)}
.fm-me{position:absolute;width:calc(var(--u)*16);height:calc(var(--u)*16);border-radius:50%;background:#007aff;border:3px solid #fff;transform:translate(-50%,-50%);box-shadow:0 0 0 calc(var(--u)*10) rgba(0,122,255,.2)}
.fm-panel{flex:1;overflow:auto;background:#fff;border-radius:calc(var(--u)*14) calc(var(--u)*14) 0 0;margin-top:calc(var(--u)*-12);position:relative;box-shadow:0 -2px 10px rgba(0,0,0,.1)}
.fm-btns{display:flex;gap:calc(var(--u)*10);padding:calc(var(--u)*4) calc(var(--u)*16) calc(var(--u)*14)}
.fm-btns button{flex:1;border:0;border-radius:calc(var(--u)*12);background:#f2f2f7;padding:calc(var(--u)*10);color:var(--blue);font-weight:600;font-size:calc(var(--u)*14)}
.volhud{position:absolute;left:calc(var(--u)*10);top:calc(var(--u)*150);width:calc(var(--u)*46);height:calc(var(--u)*150);border-radius:calc(var(--u)*14);background:rgba(30,30,34,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);z-index:66;opacity:0;transform:translateX(-120%);transition:opacity .2s,transform .25s;pointer-events:none;display:flex;flex-direction:column;align-items:center;padding:calc(var(--u)*10) 0;box-sizing:border-box;gap:calc(var(--u)*8)}
.volhud.on{opacity:1;transform:none}
.volhud .bar{flex:1;width:calc(var(--u)*12);border-radius:999px;background:rgba(255,255,255,.25);position:relative;overflow:hidden}
.volhud .bar i{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:999px;transition:height .15s}
.volhud svg{width:calc(var(--u)*20);height:calc(var(--u)*20);color:#fff}`;
document.head.append(st);

// ================= shared: people =================
const BOOK=[
 {id:'mrsclaus',first:'Mrs.',last:'Claus',label:'Wife',phone:'(555) 010-1225',email:'mrs.claus@northpole.np',chat:'mrsclaus',elfie:'mrs.claus',bday:'January 14',fav:1,v:[1.25,1],answer:1,note:'Anniversary is December 26. Do NOT forget again. She keeps a list too.',vm:'Hi, you\'ve reached Mrs. Claus. If this is Nicholas: your phone is in the snow, dear. Everyone else, leave a message after the jingle.'},
 {id:'comet',first:'Comet',last:'',label:'Reindeer',phone:'(555) 010-0003',email:'comet@stable.np',chat:'comet',elfie:'comet.flies',fav:1,v:[1.5,1.25],answer:1,note:'No more than 4 carrots. He WILL do loops in the kitchen.',vm:'Comet here! I\'m probably flying! Leave a message! Or a carrot! Bye!'},
 {id:'dasher',first:'Dasher',last:'',label:'Reindeer',phone:'(555) 010-0001',email:'dasher@stable.np',chat:'dasher',elfie:'dasher.gains',v:[.8,1.1],answer:1,note:'Stop letting him use the sleigh bells as weights.',vm:'Yo. It\'s Dasher. I\'m mid-set. Leave a message. Then do twenty squats.'},
 {id:'vixen',first:'Vixen',last:'',label:'Reindeer',phone:'(555) 010-0004',elfie:'vixen.vibes',v:[1.2,.95],answer:0,note:'Will not fly before her sunrise photo session.',vm:'Hey, it\'s Vixen. I\'m catching golden hour. Text me instead, phone calls are so 1823.'},
 {id:'tinsel',first:'Tinsel',last:'(Head Elf)',label:'Workshop',phone:'(555) 010-0100',email:'tinsel@workshop.np',chat:'tinsel',elfie:'headelf.tinsel',fav:1,v:[1.6,1.3],answer:1,note:'Approve the overtime request. It is in Tab 14.',vm:'You\'ve reached Head Elf Tinsel. Please leave your name, number, and toy quota variance after the tone.'},
 {id:'security',first:'Head of',last:'Security',label:'Work',phone:'(555) 010-0911',email:'security@vault.np',chat:'security',elfie:'np.security',v:[.7,.95],answer:1,note:'Code word changes daily. Today it is probably "gingerbread".',vm:'This line is secure. Probably. State your code word and your business.'},
 {id:'krampus',first:'Krampus',last:'',label:'Do not answer',phone:'(555) 666-1205',email:'krampus@thewoods.np',chat:'krampus',elfie:'krampus.official',v:[.3,.85],answer:1,note:'Still owes me a driveway shoveling from 1987.',vm:'Heh. You\'ve reached Krampus. I\'m not here. Or am I. Leave a message, old man. I\'ll ignore it.'},
 {id:'snowman',first:'Steve',last:'(Snowman)',label:'Front yard',phone:'(555) 010-0042',chat:'snowman',elfie:'snowman.steve',v:[.9,.8],answer:1,note:'Buy a carrot. Seriously. It has been weeks.',vm:'Hi, it\'s Steve. I can\'t come to the phone. I can\'t go anywhere, actually. Leave a message.'},
 {id:'penguin',first:'Pete',last:'(Penguin)',label:'Lost',phone:'(555) 010-9090',chat:'penguin',elfie:'penguin.pete',v:[1.7,1.15],answer:1,note:'Gave him a map. He held it upside down.',vm:'Hi! This is Pete! I\'m probably at the wrong pole. Leave a message and point me south!'},
 {id:'grandma',first:'Grandma',last:'Jean',label:'Cookie supplier',phone:'(555) 247-8890',v:[1.1,.8],answer:0,note:'Makes oatmeal raisin. Be nice about it. Cookie Critic gave them a 4.',vm:'Hello dear, this is Jean. I\'m baking. Leave a message and I\'ll call you back when the cookies are out.'},
 {id:'tooth',first:'Tooth',last:'Fairy',label:'Colleague',phone:'(555) 010-3333',email:'tf@nightshift.np',v:[1.9,1.2],answer:0,note:'Owes me 3 favors. Do not ask what she does with the teeth.',vm:'You\'ve reached the Tooth Fairy. I\'m on the night shift. Please leave your message under the pillow.'},
 {id:'bunny',first:'Easter',last:'Bunny',label:'Competitor',phone:'(555) 010-4444',v:[1.4,1.4],answer:0,note:'Be polite. He is still upset about the 1998 holiday overlap.',vm:'Hop hop. It\'s the Bunny. It is not my season, so I\'m napping until March.'},
 {id:'frost',first:'Jack',last:'Frost',label:'Weather',phone:'(555) 010-0032',v:[.95,1],answer:0,note:'Keep him away from the sleigh windshield.',vm:'Jack Frost. I\'m out nipping noses. Leave a message. It might freeze.'},
 {id:'hr',first:'Elf',last:'HR',label:'Work',phone:'(555) 010-0107',email:'hr@workshop.np',v:[1.5,1.05],answer:0,note:'Cookie breaks are mandatory. Yes, for me too.',vm:'Elf HR. All of our elves are on a mandatory cookie break. Please hold. Forever.'},
 {id:'vet',first:'Dr. Antlers',last:'(Reindeer Clinic)',label:'Vet',phone:'(555) 010-7777',email:'clinic@stable.np',v:[.85,1],answer:0,note:'Comet is not allergic to slow flying.',vm:'North Pole Reindeer Clinic. If your reindeer is glowing, please call back during business hours.'},
 {id:'pizza',first:'North Pole',last:'Pizza',label:'Delivery',phone:'(555) 010-7492',v:[1,1.1],answer:1,persona:'You work the phone at North Pole Pizza, which delivers by dog sled. Upbeat, rushed, keeps upselling cookie-crust pizza and hot cocoa, and is starstruck that Santa (maybe) is calling.',hi:'North Pole Pizza, we deliver by sled! Is this... Santa? The usual large pepperoni?',canned:['Large pepperoni, extra cheese, coming right up. Twenty minutes, depending on the sled dogs.','Can I interest you in our cookie-crust special?','Our driver says your roof is very hard to land on.','Sorry, we are out of reindeer-friendly toppings. Dasher ate them.']}];
const PSEUDO={
 unknown:{id:'unknown',first:'(555) 012-1224',last:'',label:'Potential Spam',phone:'(555) 012-1224',chat:'unknown',v:[.9,1.35],answer:1},
 hotline:{id:'hotline',first:'Santa\'s Workshop',last:'Hotline',label:'',phone:'1225',v:[1.3,1.1],answer:0,vm:'Thank you for calling Santa\'s Workshop. Press 1 for toys. Press 2 for reindeer. Press 3 to report a lost phone. Just kidding. We know exactly where it is.'},
 wrong:{id:'wrong',first:'',last:'',label:'',phone:'',v:[1,1],answer:1,persona:'A random, confused person who just got a call from an unknown number. Sleepy, suspicious, increasingly amused when they realize the caller might be using Santa\'s phone.',hi:'Hello? Who is this? It\'s really late.',canned:['I think you have the wrong number.','Wait, is this a prank? Is this Gary?','Okay, I\'m hanging up. Merry Christmas, I guess.','Your caller ID just says SANTA. That\'s weird, right?']}};
const P=id=>BOOK.find(b=>b.id===id)||PSEUDO[id]||PSEUDO.unknown;
const pname=p=>(p.first+' '+p.last).trim()||p.phone;
const digits=s=>String(s||'').replace(/\D/g,'');
const avatarOf=(p,size=40)=>{if(p.elfie&&N.avatar)return h('span',{html:N.avatar(p.elfie,size)}).firstChild;const ini=((p.first||'')[0]||'')+((p.last||'').replace(/\W/g,'')[0]||'');return h('span',{class:'av-i',style:`width:calc(var(--u)*${size});height:calc(var(--u)*${size})`,text:ini.toUpperCase()||'#'})};
N.BOOK=BOOK;N.person=P;
const favs=()=>new Set(ls().json('npod.contacts.fav',BOOK.filter(b=>b.fav).map(b=>b.id)));
const switchTo=(id,opts)=>{if(N.switchApp)N.switchApp(id,opts)};

// ================= speech (calls + voicemail) =================
const canSpeak=()=>'speechSynthesis' in window&&!N.muted();
const say=(text,v=[1,1],done)=>{if(!canSpeak()){done&&setTimeout(done,Math.min(6000,800+text.length*45));return}try{const u=new SpeechSynthesisUtterance(text);u.pitch=Math.max(0,Math.min(2,v[0]));u.rate=v[1];u.volume=N.volF?Math.min(1,N.volF()):1;u.onend=u.onerror=()=>done&&done();speechSynthesis.speak(u)}catch(e){done&&setTimeout(done,1500)}};
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};

// ================= Mail =================
const MAIL=N.MAIL,MBY=Object.fromEntries(MAIL.map(m=>[m.id,m]));
const extra=()=>{const x=ls().json('npod.mail.extra',[]);return Array.isArray(x)?x:[]};
const getM=id=>MBY[id]||extra().find(m=>m.id===id);
const MS=()=>Object.assign({flag:['hoa','sec'],arch:[],trash:[],times:{}},ls().json('npod.mail.state',{}));
const saveMS=s=>ls().setj('npod.mail.state',s);
N.mailbox=()=>{const b=ls().json('npod.santa.mailbox',null);return(Array.isArray(b)?b:MAIL.filter(m=>m.init).map(m=>m.id)).filter(id=>getM(id))};
N.mailRead=()=>new Set(ls().json('npod.santa.mailread2',[]));
const saveRead=r=>ls().setj('npod.santa.mailread2',[...r]);
const inboxIds=()=>{const s=MS();return N.mailbox().filter(id=>!s.arch.includes(id)&&!s.trash.includes(id))};
N.mailUnread=()=>{const r=N.mailRead();return inboxIds().filter(id=>!r.has(id)).length};
const deliver=id=>{const b=N.mailbox();if(!getM(id)||b.includes(id))return null;b.push(id);ls().setj('npod.santa.mailbox',b);const s=MS();s.times[id]=Date.now();saveMS(s);return getM(id)};
N.deliverMail=deliver;
const mtime=(id,i)=>{const s=MS(),m=getM(id);if(s.times[id])return s.times[id];if(m&&m.t)return m.t;return T0-(i*3.3+.6)*36e5};
const MAILER={mrsclaus:'Mrs. Claus',krampus:'Krampus',tinsel:'Head Elf Tinsel',security:'Head of North Pole Security',penguin:'Penguin Pete'};
const senderPersona=m=>{const k=Object.entries(MAILER).find(([,n])=>m.from===n||m.from.startsWith(n));if(k&&N.CONTACTS[k[0]])return{id:k[0],text:N.CONTACTS[k[0]].persona+' Voice: '+N.CONTACTS[k[0]].voice};
 if(/age \d/.test(m.from))return{text:'A little kid who wrote to Santa. Excited, uses simple words, asks lots of questions, adds P.S. lines, a bit demanding about presents.'};
 return{text:'Whoever runs "'+m.from+'". Stay in the tone of their original email, keep the running joke going.'}};
const REPLY_FALLBACK=['Thank you for writing back! Quick question though: Santa never answers email. Who is this?','Got your reply. Very suspicious. Santa usually signs off with "Ho ho ho." Please confirm.','THANK YOU!!! I will tell everyone at school that Santa emailed me back!!!','Your reply has been received and filed under "Things Santa definitely wrote."'];
async function mailReply(orig,text){const pp=senderPersona(orig);let body;
 try{body=await N.ai(`Write a short, funny reply email (under 60 words, plain text, no subject line, no greeting header labels) in a family-friendly Christmas story. You are ${orig.from}. ${pp.text}\nYou originally emailed Santa: "${orig.subj}: ${orig.body}"\nSanta's phone (which someone else may have found) just replied: "${text}"\nReply in character, reacting to what they wrote. Sign off with your name.`)}catch(e){body=pp.id?N.canned(pp.id,[]):REPLY_FALLBACK[Math.floor(Math.random()*REPLY_FALLBACK.length)]}
 const x=extra(),id='x'+Date.now();x.push({id,from:orig.from,subj:'Re: '+orig.subj.replace(/^(Re: )+/,''),body,t:Date.now()});ls().setj('npod.mail.extra',x.slice(-30));deliver(id);
 N.pushNotif&&N.pushNotif({app:'mail',title:orig.from,text:'Re: '+orig.subj,arg:{mail:id}})}
V.mail=(v,opts={})=>{let box='inbox',filt='all';const vb=h('div',{class:'vb',style:'background:#fff'}),tbar=h('div');
 const title=h('span',{class:'nt'}),left=h('span'),right=h('button',{class:'nb','aria-label':'Compose',html:IC.pen,style:'display:grid'});
 const top=h('div',{class:'nav'},left,title,right);right.onclick=()=>compose();
 const NAMES={inbox:'Inbox',flag:'Flagged',arch:'Archive',sent:'Sent',trash:'Trash'};
 const idsFor=b=>{const s=MS();if(b==='inbox')return inboxIds();if(b==='flag')return N.mailbox().filter(id=>s.flag.includes(id)&&!s.trash.includes(id));if(b==='arch')return N.mailbox().filter(id=>s.arch.includes(id)&&!s.trash.includes(id));if(b==='trash')return N.mailbox().filter(id=>s.trash.includes(id));return ls().json('npod.mail.sent',[]).map(x=>x.id)};
 const boxes=()=>{box=null;tbar.replaceChildren();left.replaceChildren();title.textContent='Mailboxes';const r=N.mailRead();
  const rows=[['inbox',IC.inbox],['flag',IC.flag],['sent',IC.sent],['arch',IC.arch],['trash',IC.trash]].map(([b,ic])=>{const ids=idsFor(b),n=b==='inbox'?ids.filter(id=>!r.has(id)).length:ids.length;return h('li',{},h('button',{onclick:()=>list(b),'aria-label':NAMES[b]},h('span',{html:ic,style:'color:'+(b==='flag'?'#ff9500':'var(--blue)')+';display:grid'}),h('span',{class:'grow',text:NAMES[b],style:'color:#000'}),h('span',{class:'sub',text:n?String(n):''}),h('span',{class:'chev',text:'›'})))});
  vb.replaceChildren(h('div',{class:'ghead',text:'Santa Mail'}),h('ul',{class:'list group',style:'background:#fff'},...rows));vb.style.background='#f2f2f7'};
 const swipeRow=(id,i,ids)=>{const m=getM(id),r=N.mailRead(),s=MS(),unread=!r.has(id)&&box!=='sent',fl=s.flag.includes(id);
  const bgL=h('div',{class:'bgL',text:unread?'Read':'Unread'}),bgR=h('div',{class:'bgR'+(box==='arch'||box==='trash'||box==='sent'?' tr':''),text:box==='trash'?'Delete':box==='arch'||box==='sent'?'Trash':'Archive'});
  const b=h('button',{'aria-label':(unread?'Unread. ':'')+(fl?'Flagged. ':'')+(m.to?'To '+m.to:m.from)+'. '+m.subj},h('span',{class:'lead'},unread?h('span',{class:'dot'}):h('span',{style:'height:calc(var(--u)*10)'}),fl?h('span',{class:'fl',html:IC.flagF}):null),
   h('span',{class:'grow',style:'min-width:0'},h('div',{class:'top'},h('b',{text:m.to?'To: '+m.to:m.from}),h('span',{class:'tm',text:when(m.t||mtime(id,i))+' ›'})),h('div',{text:m.subj,class:'ell',style:'color:#111;font-size:calc(var(--u)*15)'}),h('div',{class:'sub',text:m.body,style:'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.3'})));
  let sx=null,dx=0,moved=false;
  b.addEventListener('pointerdown',e=>{sx=e.clientX;dx=0;moved=false;b.setPointerCapture&&b.setPointerCapture(e.pointerId)});
  b.addEventListener('pointermove',e=>{if(sx==null)return;dx=e.clientX-sx;if(Math.abs(dx)>8)moved=true;if(!moved)return;const sc=b.getBoundingClientRect().width/b.offsetWidth||1;b.style.transform=`translateX(${dx/sc}px)`;bgL.style.opacity=dx>0?'1':'0';bgR.style.opacity=dx<0?'1':'0'});
  const end=()=>{if(sx==null)return;sx=null;const w=b.getBoundingClientRect().width;b.style.transition='transform .2s';b.style.transform='';setTimeout(()=>b.style.transition='',220);bgL.style.opacity=bgR.style.opacity='0';
   if(dx>w*.3){toggleRead(id);rerender()}else if(dx<-w*.3){if(box==='sent'){toast('mail','Sent','Santa\'s sent mail is evidence. It stays.')}else{moveOut(id);rerender()}}setTimeout(()=>moved=false,30)};
  b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);
  b.addEventListener('click',e=>{if(moved){e.preventDefault();return}open(id)});
  return h('div',{class:'ml-row'},bgL,bgR,b)};
 const rerender=()=>list(box,true);
 const list=(b,keep)=>{box=b;const y=keep?vb.scrollTop:0;vb.style.background='#fff';left.replaceChildren(h('button',{class:'nb',text:'Mailboxes',onclick:boxes}));const r=N.mailRead(),s=MS();
  let ids=idsFor(b).slice().reverse();if(b==='sent'){const sent=ls().json('npod.mail.sent',[]);sent.forEach(x=>{if(!MBY[x.id])MBY[x.id]=x})}
  if(b==='inbox'&&filt==='unread')ids=ids.filter(id=>!r.has(id));if(b==='inbox'&&filt==='flag')ids=ids.filter(id=>s.flag.includes(id));
  title.textContent=NAMES[b]+(b==='inbox'?' ('+inboxIds().filter(id=>!r.has(id)).length+')':'');
  const chips=b==='inbox'?h('div',{class:'ml-chips'},...[['all','All'],['unread','Unread'],['flag','Flagged']].map(([k,l])=>h('button',{text:l,'aria-pressed':String(filt===k),onclick:()=>{filt=k;rerender()}}))):null;
  vb.replaceChildren(...[chips,...ids.map((id,i)=>swipeRow(id,i,ids)),h('div',{class:'ml-hint',text:ids.length?'Swipe right to mark read or unread. Swipe left to '+(b==='trash'?'delete forever':b==='arch'?'trash':'archive')+'.':b==='trash'?'Trash is empty.':'No messages.'}),b==='trash'&&ids.length?h('button',{class:'el-btn',style:'margin:0 auto calc(var(--u)*20);display:block;width:auto;padding:calc(var(--u)*8) calc(var(--u)*20);color:#ff3b30;border:0;border-radius:999px;background:#f2f2f7;font-weight:600',text:'Empty Trash',onclick:()=>{const s2=MS();const bx=N.mailbox().filter(id=>!s2.trash.includes(id));ls().setj('npod.santa.mailbox',bx);s2.trash=[];saveMS(s2);rerender()}}):null].filter(Boolean));
  vb.scrollTop=y;tbar.replaceChildren(h('div',{class:'ml-tb'},h('button',{style:'color:#8e8e93;flex-direction:row;font-size:calc(var(--u)*12)',text:'Updated just now'})))};
 const toggleRead=id=>{const r=N.mailRead();r.has(id)?r.delete(id):r.add(id);saveRead(r)};
 const toggleFlag=id=>{const s=MS();s.flag=s.flag.includes(id)?s.flag.filter(x=>x!==id):s.flag.concat(id);saveMS(s)};
 const moveOut=id=>{const s=MS();if(box==='trash'){ls().setj('npod.santa.mailbox',N.mailbox().filter(x=>x!==id));s.trash=s.trash.filter(x=>x!==id);saveMS(s);toast('mail','Deleted','Gone forever. Like Santa\'s phone, almost.');return}
  if(box==='arch'){s.trash.push(id);s.arch=s.arch.filter(x=>x!==id);saveMS(s);toast('mail','Moved to Trash',getM(id).subj);return}
  s.arch.push(id);saveMS(s);toast('mail','Archived',getM(id).subj)};
 const open=id=>{const m=getM(id)||MBY[id];if(!m)return;const isSent=!!m.to;if(!isSent){const r=N.mailRead();r.add(id);saveRead(r)}const back=box||'inbox';left.replaceChildren(h('button',{class:'nb',text:NAMES[back],onclick:()=>list(back)}));title.textContent='';vb.style.background='#fff';
  const s=MS(),fl=s.flag.includes(id),inTrash=s.trash.includes(id),inArch=s.arch.includes(id);
  vb.replaceChildren(h('div',{class:'ml-hd'},avatarOf({first:(isSent?'Santa':m.from).split(' ')[0],last:(isSent?'Claus':m.from).split(' ')[1]||''},40),h('div',{class:'grow',style:'min-width:0'},h('div',{style:'display:flex;gap:calc(var(--u)*6);align-items:baseline'},h('b',{text:isSent?'Santa Claus':m.from,style:'flex:1;color:#000'}),h('span',{class:'sub',text:when(m.t||mtime(id,0))})),h('div',{class:'sub',text:'To: '+(isSent?m.to:'Santa Claus')}),fl?h('div',{style:'color:#ff9500;font-size:calc(var(--u)*13);font-weight:600',text:'Flagged'}):null)),
   h('div',{style:'padding:calc(var(--u)*12) calc(var(--u)*16);color:#222'},h('h3',{text:m.subj,style:'margin:0 0 calc(var(--u)*10);color:#111;font-size:calc(var(--u)*20)'}),h('p',{text:m.body,style:'line-height:1.55;white-space:pre-wrap;margin:0'})));vb.scrollTop=0;
  const B=(ic,lbl,fn,on)=>h('button',{html:ic+`<span>${lbl}</span>`,'aria-label':lbl,class:on?'on':'',onclick:fn});
  tbar.replaceChildren(isSent?h('div',{class:'ml-tb'},B(IC.inbox,'Back',()=>list(back))):h('div',{class:'ml-tb'},
   B(fl?IC.flagF:IC.flag,fl?'Unflag':'Flag',()=>{toggleFlag(id);toast('mail',fl?'Unflagged':'Flagged',m.subj);open(id)},fl),
   B(IC.env,'Unread',()=>{const r=N.mailRead();r.delete(id);saveRead(r);toast('mail','Marked as unread',m.subj);list(back)}),
   inArch||inTrash?B(IC.inbox,'Move to Inbox',()=>{const s2=MS();s2.arch=s2.arch.filter(x=>x!==id);s2.trash=s2.trash.filter(x=>x!==id);saveMS(s2);toast('mail','Moved to Inbox',m.subj);list(back)}):B(IC.arch,'Archive',()=>{box='inbox';moveOut(id);list(back)}),
   B(IC.trash,inTrash?'Delete':'Trash',()=>{if(inTrash){box='trash';moveOut(id)}else{const s2=MS();s2.trash.push(id);s2.arch=s2.arch.filter(x=>x!==id);saveMS(s2);toast('mail','Moved to Trash',m.subj)}list(back)}),
   B(IC.reply,'Reply',()=>compose(m))))};
 const compose=orig=>{const prevBox=box;left.replaceChildren(h('button',{class:'nb red',text:'Cancel',style:'color:#ff3b30',onclick:()=>orig&&orig.id?open(orig.id):prevBox?list(prevBox):boxes()}));title.textContent=orig?'Reply':'New Message';tbar.replaceChildren();
  const people=BOOK.filter(b=>b.email);const sel=h('select',{'aria-label':'To'},...people.map(p=>h('option',{value:p.id,text:pname(p)+' <'+p.email+'>'})));
  const subj=h('input',{'aria-label':'Subject',value:orig?'Re: '+orig.subj.replace(/^(Re: )+/,''):''}),ta=h('textarea',{'aria-label':'Message body',placeholder:'Write your email...'});ta.value='\n\nSent from my ClausPhone';
  const send=h('button',{class:'nb blue',text:'Send',onclick:()=>{const body=ta.value.trim();if(!body||body==='Sent from my ClausPhone'){ta.focus({preventScroll:true});return}
   const to=orig?orig.from:pname(P(sel.value)),sent=ls().json('npod.mail.sent',[]),id='s'+Date.now();sent.push({id,to,from:'Santa Claus',subj:subj.value||'(no subject)',body,t:Date.now()});ls().setj('npod.mail.sent',sent.slice(-30));
   const src=orig||{from:MAILER[sel.value]||pname(P(sel.value)),subj:subj.value||'(no subject)',body:'(This is a new email from Santa.)'};toast('mail','Sent','To '+to);setTimeout(()=>mailReply(src,body),5000+Math.random()*5000);list('inbox')}});
  right.replaceWith(send);const restore=()=>{if(send.isConnected)send.replaceWith(right)};
  vb.style.background='#fff';vb.replaceChildren(h('div',{class:'cmp'},h('label',{},'To:',orig?h('input',{value:orig.from,readonly:'','aria-label':'To'}):sel),h('label',{},'Subject:',subj),ta));setTimeout(()=>ta.focus({preventScroll:true}),60);
  const obs=new MutationObserver(()=>{if(!vb.contains(ta)){restore();obs.disconnect()}});obs.observe(vb,{childList:true})};
 v.append(top,vb,tbar);
 if(opts.mail&&getM(opts.mail)){box='inbox';open(opts.mail)}else list('inbox')};

// ================= Photos =================
const SCAP={cookies:'Mrs. Claus\'s gingerbread army',flight:'Practice flight, full moon',workshop:'Quota day at the workshop',krampusWalk:'Who is THAT in the woods?',vault:'Nice List Vault, the morning after',legday:'Dasher, leg day number 4,012',sleighRoof:'GPS said turn left. We did not.',blizzard:'Weather station, minus 44',cookieRatings:'The Cookie Critic was here',snowmanSad:'Steve, day 23, no carrot',penguinSign:'Pete found the sign. Did not read it.',gingerHide:'Gary thinks he is hiding',goldenHour:'Golden hour at the ridge',dateNight:'Date night (I fell asleep)',wrapParty:'Wrapping team finished early',cocoa:'Cocoa break by the fire',tree:'Our tree this year',santaSelfie:'Beard day',mrsPortrait:'The boss. The real boss.',stableNap:'Comet after three carrots',reindeerSelfie:'Team photo (Dasher flexed)'};
const shots=()=>{const s=ls().json('npod.camera.shots',[]);return Array.isArray(s)?s:[]};
const library=()=>{const hid=new Set(ls().json('npod.photos.hidden',[]));const keys=(N.SCENE_KEYS||[]);
 const lib=shots().slice().reverse().map(s=>({key:s.id,sc:s.sc,img:s.img,f:s.f,cap:s.cap||'Taken on Santa\'s ClausPhone',t:s.t,mine:1}))
  .concat(keys.map((k,i)=>({key:'sc:'+k,sc:k,cap:SCAP[k]||'',t:T0-(i+1)*(1.7*864e5)})),(N.PH||[]).map((p,i)=>({key:'ph:'+i,ph:i,cap:p[0],t:T0-(400+i*31)*864e5})));
 return lib.filter(p=>!hid.has(p.key))};
const favP=()=>new Set(ls().json('npod.photos.fav',['sc:dateNight','sc:mrsPortrait']));
V.photos=(v,opts={})=>{let mode='all';const vb=h('div',{class:'vb',style:'background:#fff'}),seg=h('div',{class:'seg'});
 const grid=()=>{const F=favP(),lib=library().filter(p=>mode==='all'||F.has(p.key));seg.replaceChildren(...[['all','Library'],['fav','Favorites']].map(([k,l])=>h('button',{text:l,'aria-pressed':String(mode===k),onclick:()=>{mode=k;grid()}})));
  vb.replaceChildren(seg,lib.length?h('div',{class:'ph-grid'},...lib.map((p,i)=>{const b=h('button',{'aria-label':p.cap||'Photo',onclick:()=>big(lib,i)},N.photoEl(p));if(F.has(p.key))b.append(h('span',{class:'hb',html:IC.heartF}));return b})):h('p',{class:'sub',style:'text-align:center;padding:calc(var(--u)*40)',text:'No favorites yet. Tap the heart on a photo.'}),h('p',{class:'sub',text:lib.length+' Photos',style:'text-align:center;padding-bottom:calc(var(--u)*20)'}));
  v.replaceChildren(nav('Photos',null,h('button',{class:'nb',text:'Camera',onclick:()=>switchTo('camera')})),vb)};
 const big=(lib,i)=>{const p=lib[i];if(!p){grid();return}const F=favP(),isF=F.has(p.key);
  const heart=h('button',{html:isF?IC.heartF:IC.heart,'aria-label':isF?'Unfavorite':'Favorite','aria-pressed':String(isF),style:'color:var(--blue)'});heart.onclick=()=>{const f=favP();f.has(p.key)?f.delete(p.key):f.add(p.key);ls().setj('npod.photos.fav',[...f]);big(lib,i)};
  const del=h('button',{html:IC.trash,'aria-label':'Delete photo',style:'color:var(--blue)'});del.onclick=()=>{if(!del.dataset.c){del.dataset.c='1';del.style.color='#ff3b30';toast('photos','Delete photo?','Tap the trash again to delete.');return}
   if(p.mine){ls().setj('npod.camera.shots',shots().filter(s=>s.id!==p.key))}else{const hd=ls().json('npod.photos.hidden',[]);hd.push(p.key);ls().setj('npod.photos.hidden',hd)}lib.splice(i,1);lib.length?big(lib,Math.min(i,lib.length-1)):grid()};
  const share=h('button',{html:IC.share,'aria-label':'Post to Elfie',style:'color:var(--blue)'});share.onclick=()=>{const c=['Just a normal day at the North Pole.','Found this on my phone. Wait. This isn\'t my phone.','Living my best Christmas life.','No caption needed.'];const id=N.elfiePost&&N.elfiePost({sc:p.sc,img:p.img,f:p.f},p.mine?c[Math.floor(Math.random()*c.length)]:p.cap);if(id){toast('elfie','Posted to Elfie','Posted as @santa.claus. Oh no. Everyone will see it.')}};
  const d=new Date(p.t);
  v.replaceChildren(nav(d.toLocaleDateString([],{month:'long',day:'numeric'}),h('button',{class:'nb',text:mode==='fav'?'Favorites':'Library',onclick:grid})),
   h('div',{class:'vb',style:'background:#000;display:flex;flex-direction:column;justify-content:center'},N.photoEl(p),h('p',{text:p.cap,style:'color:#fff;text-align:center;padding:calc(var(--u)*10) calc(var(--u)*14) 0;margin:0'}),h('p',{text:(i+1)+' of '+lib.length,style:'color:#888;text-align:center;font-size:calc(var(--u)*12);margin:calc(var(--u)*4) 0 0'})),
   h('div',{class:'tb'},h('button',{text:'‹','aria-label':'Previous photo',disabled:i===0?'':null,onclick:()=>big(lib,i-1)}),share,heart,del,h('button',{text:'›','aria-label':'Next photo',disabled:i===lib.length-1?'':null,onclick:()=>big(lib,i+1)})));
  const ph=v.querySelector('.vb');let sx=null;ph.addEventListener('pointerdown',e=>sx=e.clientX);ph.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx;sx=null;if(dx<-40&&i<lib.length-1)big(lib,i+1);else if(dx>40&&i>0)big(lib,i-1)})};
 if(opts.latest){const lib=library();if(lib.length){big(lib,0);return}}grid()};

// ================= Camera =================
const REAR=['workshop','tree','flight','blizzard','goldenHour','penguinSign','snowmanSad','cocoa','wrapParty','krampusWalk'];
const HAT='<svg viewBox="0 0 120 80"><path d="M8 66Q30 6 80 10Q112 14 116 52Q100 40 92 56Q86 30 64 30Q36 30 26 66Z" fill="#d6283b"/><path d="M40 30Q60 22 80 26" stroke="#fff" stroke-opacity=".2" stroke-width="6" fill="none"/><rect x="2" y="58" width="96" height="18" rx="9" fill="#f7f4ef"/><circle cx="110" cy="56" r="10" fill="#f7f4ef"/></svg>';
V.camera=v=>{let rear=true,fi=0,flash=false,sc=REAR[Math.floor(Math.random()*REAR.length)],stream=null,pbOn=false,pbT=0;
 const vf=h('div',{class:'cam-vf'}),fx=h('div',{class:'flashfx'}),note=h('div',{class:'note'}),thumb=h('button',{class:'cam-thumb','aria-label':'Open last photo',onclick:()=>switchTo('photos',{latest:1})});
 const pb=h('div',{class:'pb',html:N.ART?`<svg viewBox="-70 -200 140 210">${N.ART.krampus(0,0,1)}</svg>`:''});
 const filt=h('div',{class:'cam-filters'});
 const fbtn=h('button',{html:IC.bolt,'aria-label':'Flash','aria-pressed':'false',onclick:()=>{flash=!flash;fbtn.setAttribute('aria-pressed',String(flash))}});
 const look=d=>{const i=REAR.indexOf(sc);sc=REAR[(i+d+REAR.length)%REAR.length];draw()};
 const stopStream=()=>{if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}};
 const draw=()=>{vf.replaceChildren();const f=N.FILTERS[fi][1];
  if(rear){const p=N.photoEl({sc});vf.append(p,h('div',{class:'grid'}),pb,h('button',{class:'look',style:'left:calc(var(--u)*6)',text:'‹','aria-label':'Look left',onclick:()=>look(-1)}),h('button',{class:'look',style:'right:calc(var(--u)*6)',text:'›','aria-label':'Look right',onclick:()=>look(1)}));p.style.filter=f;note.textContent='Point Santa\'s camera around. Watch the edges.'}
  else if(stream){const vid=h('video',{autoplay:'',playsinline:'',muted:''});vid.muted=true;vid.srcObject=stream;vid.style.filter=f;vf.append(vid,h('div',{class:'hat',html:HAT}));note.textContent='Santa hat filter: on'}
  else{const p=N.photoEl({sc:'reindeerSelfie'});p.style.filter=f;vf.append(p,h('div',{class:'hat',html:HAT,style:'opacity:0'}));note.textContent='Front camera is blocked here, so Comet and Dasher are covering for you.'}
  vf.append(fx,note);filt.replaceChildren(...N.FILTERS.map(([n],k)=>h('button',{text:n,'aria-pressed':String(k===fi),onclick:()=>{fi=k;draw()}})));
  const last=shots().slice(-1)[0];thumb.replaceChildren(...(last?[N.photoEl(last)]:[]))};
 const flip=async()=>{rear=!rear;if(!rear&&!stream&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){try{stream=await Promise.race([navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:480,height:640},audio:false}),new Promise((_,j)=>setTimeout(()=>j(0),6000))])}catch(e){stream=null}}draw()};
 const capture=()=>{fx.classList.remove('go');void fx.offsetWidth;fx.classList.add('go');try{const ac=N.audio&&N.audio();if(ac&&!N.muted()){const t=ac.currentTime,b=ac.createBufferSource(),buf=ac.createBuffer(1,ac.sampleRate*.08,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);b.buffer=buf;const g=ac.createGain();g.gain.value=.25*(N.volF?N.volF():1);b.connect(g);g.connect(ac.destination);b.start(t)}}catch(e){}
  let shot;const f=N.FILTERS[fi][0];
  if(!rear&&stream){const vid=vf.querySelector('video');try{const c=document.createElement('canvas');c.width=240;c.height=320;const x=c.getContext('2d');x.filter=N.FILTERS[fi][1]||'none';x.translate(240,0);x.scale(-1,1);const vw=vid.videoWidth,vh=vid.videoHeight,s=Math.max(240/vw,320/vh);x.drawImage(vid,(240-vw*s)/2,(320-vh*s)/2,vw*s,vh*s);x.setTransform(1,0,0,1,0,0);x.filter='none';
    x.fillStyle='#d6283b';x.beginPath();x.moveTo(70,50);x.quadraticCurveTo(110,-6,160,6);x.quadraticCurveTo(190,14,190,46);x.lineTo(170,46);x.quadraticCurveTo(150,24,120,26);x.quadraticCurveTo(96,28,88,50);x.fill();x.fillStyle='#f7f4ef';x.fillRect(64,44,110,16);x.beginPath();x.arc(186,48,9,0,7);x.fill();
    shot={img:c.toDataURL('image/jpeg',.72),f:'',cap:'Selfie with Santa\'s hat'}}catch(e){shot={sc:'reindeerSelfie',f,cap:'Selfie (the reindeer took over)'}}}
  else shot={sc:rear?sc:'reindeerSelfie',f,cap:rear?(pbOn?'Krampus photobombed this one':(SCAP[sc]||'North Pole')):'Selfie (the reindeer took over)'};
  shot.id='c'+Date.now();shot.t=Date.now();const all=shots();all.push(shot);let keep=all.slice(-24);while(JSON.stringify(keep).length>900000&&keep.length>1)keep.shift();ls().setj('npod.camera.shots',keep);draw();if(pbOn)toast('camera','Photobombed','Krampus got into your shot. Of course he did.')};
 const shut=h('button',{class:'cam-shut','aria-label':'Take photo',onclick:()=>{if(flash){fx.classList.remove('go');void fx.offsetWidth;fx.classList.add('go');setTimeout(capture,250)}else capture()}});
 const loop=()=>{pbT=setTimeout(()=>{if(rear){pbOn=true;pb.classList.add('in');setTimeout(()=>{pbOn=false;pb.classList.remove('in')},2600)}loop()},7000+Math.random()*7000)};loop();
 N.stopFns.push(()=>{clearTimeout(pbT);stopStream()});
 v.style.background='#000';v.append(h('div',{class:'cam'},h('div',{class:'cam-top'},fbtn,h('span',{text:'PHOTO',style:'font-size:calc(var(--u)*12);letter-spacing:.12em;color:#ffd60a;font-weight:700'}),h('span',{style:'width:calc(var(--u)*34)'})),vf,filt,h('div',{class:'cam-bot'},thumb,shut,h('button',{class:'cam-flip',html:IC.flip,'aria-label':'Switch camera',onclick:flip}))));draw()};

// ================= Calls =================
const REC0=[{who:'mrsclaus',k:'missed',n:6,t:T0-2*36e5},{who:'krampus',k:'missed',n:1,t:T0-5*36e5},{who:'unknown',k:'missed',n:3,t:T0-8*36e5},{who:'security',k:'missed',n:2,t:T0-11*36e5},{who:'tinsel',k:'in',n:1,t:T0-26*36e5,d:312},{who:'pizza',k:'out',n:1,t:T0-3*864e5,d:94},{who:'comet',k:'in',n:1,t:T0-4*864e5,d:4}];
const VM0=[{id:'v1',who:'mrsclaus',t:T0-2*36e5,d:38,text:'Nicholas, it\'s me. Again. That\'s call number six. I can hear your phone ringing from the snowbank by the workshop. If someone else found it, please bring it home. There are warm cookies in it for you. Not for Nicholas. For you.'},
 {id:'v2',who:'krampus',t:T0-5*36e5,d:9,text:'Heh heh heh. ... ... That\'s it. That\'s the whole message. Heh.'},
 {id:'v3',who:'unknown',t:T0-8*36e5,d:41,text:'Hello, this is the Sleigh Warranty Department calling about your sleigh\'s extended warranty. Our records show your runners are out of coverage. Press 1 now. Press it. Why aren\'t you pressing it.'},
 {id:'v4',who:'tinsel',t:T0-26*36e5,d:52,text:'Hi Santa, it\'s Tinsel. Quick update. The yo-yo line is behind, the ribbon is gone, and someone replaced all the bows with tiny pictures of Dasher flexing. I have prepared a spreadsheet. Please call back. Please.'},
 {id:'v5',who:'snowman',t:T0-2*864e5,d:20,text:'Hey Santa. It\'s Steve. Just calling about the carrot. No pressure. I\'ll be here. Obviously.'},
 {id:'v6',who:'penguin',t:T0-3*864e5,d:25,text:'Hi Santa! It\'s Pete! Quick question. If I keep walking north, will I eventually get south? Asking because I am on your roof again.'}];
const recents=()=>{const r=ls().json('npod.phone.recents',null);return Array.isArray(r)?r:REC0.slice()};
const addRecent=e=>{const r=recents();const l=r[0];if(l&&l.who===e.who&&l.k===e.k&&e.k==='missed'&&Date.now()-l.t<36e5){l.n++;l.t=Date.now()}else r.unshift(Object.assign({n:1,t:Date.now()},e));ls().setj('npod.phone.recents',r.slice(0,40))};
const vms=()=>{const r=ls().json('npod.phone.vms',null);return Array.isArray(r)?r:VM0.slice()};
const heardVM=()=>new Set(ls().json('npod.phone.heard',[]));
N.phoneBadge=()=>{const seen=+ls().get('npod.phone.seen','0')||0;const missed=recents().filter(r=>r.k==='missed'&&r.t>seen).length;const hv=heardVM();return missed+vms().filter(x=>!hv.has(x.id)).length};
const HI={mrsclaus:'Nicholas! Finally! Wait. You\'re not Nicholas. Who is this? Do you have my husband\'s phone?',comet:'BOSS! You called! Are we flying?? Is it time?? Is it TIME??',dasher:'Coach! You caught me mid-set. Talk fast, I\'ve got lunges.',tinsel:'Head Elf Tinsel speaking. Is this about the ribbon? Please say it\'s about the ribbon.',security:'Security. State your code word. Wait. This is Santa\'s number. Sir? Is that you?',krampus:'HA! Santa calling ME? Wait. That\'s not his voice. Oh, this is too good. Did the old man lose his phone?',snowman:'Oh! Hi! Nobody ever calls me. Is this about the carrot?',penguin:'Hello! Pete speaking! Quick question, which way is south?',unknown:'Hello! We\'ve been trying to reach you about your sleigh\'s extended warranty!'};
const INCOMING_HI={mrsclaus:'Hello? Who is this? I can hear you breathing. You found Nicholas\'s phone, didn\'t you. Is he with you?',krampus:'Heh. So YOU\'RE the one who found the old man\'s phone. Don\'t give it back. Let\'s prank him.',unknown:'Congratulations! Your sleigh qualifies for our premium extended warranty! Don\'t hang up!',comet:'BOSS?! Oh. Not boss. Who are you? Do you have carrots?',penguin:'Hi! Is this the South Pole? The phone said "Santa," so I figured... no?'};
const CALL_VM={mrsclaus:'Hello, it\'s me again. You declined my call. Nicholas never declines my calls. Whoever you are, I am coming to find you. With cookies. Friendly cookies.',krampus:'You declined me? ME? Heh. Bold. I respect it. The old man would have answered.',unknown:'This is your final, final, FINAL notice about your sleigh\'s extended warranty.',comet:'Boss why didn\'t you pick up. I did a loop to call you. It was a really good loop.',penguin:'Hi! I got your voicemail. That\'s okay. I am still on your roof. Bye!'};
let callEl=null;
async function callLine(p,log,text){if(p.chat&&N.CONTACTS[p.chat]){const c=N.CONTACTS[p.chat];
  try{return await N.ai(`You are ${c.name} in a funny, family-friendly Christmas story. ${c.persona}\nYOUR VOICE AND PERSONALITY (stay 100% in character): ${c.voice}\nYou are on a PHONE CALL with whoever is using Santa's phone (Santa lost it, so it may be a stranger). Speak naturally, out loud, like a phone call. Reply to what they just said: "${text}". ONE or two short spoken sentences, under 28 words. Plain text, no stage directions, no emojis, no name prefix.\n\nCall so far:\n${log.slice(-10).map(([w,t])=>(w==='me'?'Caller: ':c.name+': ')+t).join('\n')}\n${c.name}:`)}catch(e){return N.canned(p.chat,log)}}
 try{return await N.ai(`${p.persona}\nYou are on a phone call in a funny, family-friendly Christmas story. The caller is using Santa's phone. They just said: "${text}". Reply in ONE or two short spoken sentences, under 25 words, plain text, no stage directions.`)}catch(e){const c=p.canned||['Mm-hm.'];return c[Math.floor(Math.random()*c.length)]}}
function ringTone(){const ac=N.audio&&N.audio();if(!ac||N.muted())return;const t=ac.currentTime,v=.07*(N.volF?N.volF():1);[440,480].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v+.0001,t+.05);g.gain.setValueAtTime(v+.0001,t+1.6);g.gain.exponentialRampToValueAtTime(.0001,t+1.7);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1.75)})}
function closeCall(){hush();if(callEl){callEl.cleanup&&callEl.cleanup();callEl.remove();callEl=null}document.getElementById('screen').classList.remove('incall');N.updateBadges&&N.updateBadges()}
N.inCall=()=>!!callEl;
function callScreen(id,o={}){if(callEl)closeCall();const p=P(id),screen=document.getElementById('screen');screen.classList.add('incall');
 const stt=h('div',{class:'stt',text:o.incoming?'connected':'calling...'}),tx=h('div',{class:'tx','aria-live':'polite'}),log=[];let t0=0,tick=0,ringT=0,muted=false,busy=false,ended=false;
 const nm=o.num||pname(p);const line=(w,t)=>{tx.append(h('div',{class:w,text:t}));tx.scrollTop=1e6};
 const inp=h('input',{placeholder:'Say something...','aria-label':'Say something on the call',maxlength:'160',disabled:''}),sb=h('button',{text:'Say',disabled:''});const sayRow=h('div',{class:'say'},inp,sb);
 const connect=()=>{t0=Date.now();clearInterval(ringT);tick=setInterval(()=>{stt.textContent=dur(Math.floor((Date.now()-t0)/1000))},500);stt.textContent='0:00';inp.disabled=false;sb.disabled=false};
 const talk=(t,done)=>{log.push(['them',t]);line('them',t);if(!muted)say(t,p.v||[1,1],done);else done&&done()};
 const send=async()=>{const t=inp.value.trim();if(!t||busy||ended)return;busy=true;inp.value='';log.push(['me',t]);line('me',t);const ty=h('div',{class:'sys',text:'...'});tx.append(ty);const r=await callLine(p,log,t);ty.remove();if(ended)return;talk(r);busy=false;inp.focus({preventScroll:true})};
 sb.onclick=send;inp.onkeydown=e=>{if(e.key==='Enter')send()};
 const end=()=>{if(ended)return;ended=true;clearInterval(tick);clearInterval(ringT);const d=t0?Math.floor((Date.now()-t0)/1000):0;if(!o.noRecent)addRecent({who:p.id==='wrong'?'wrong':p.id,num:o.num,k:o.incoming?'in':'out',d});stt.textContent='Call ended';inp.disabled=true;setTimeout(closeCall,700)};
 const mB=h('button',{class:'cb','aria-pressed':'false','aria-label':'Mute'},h('span',{html:IC.mute}),'mute');mB.onclick=()=>{muted=!muted;mB.setAttribute('aria-pressed',String(muted));if(muted)hush()};
 const spB=h('button',{class:'cb','aria-pressed':'true','aria-label':'Speaker'},h('span',{html:IC.spk}),'speaker');spB.onclick=()=>{const on=spB.getAttribute('aria-pressed')!=='true';spB.setAttribute('aria-pressed',String(on));if(!on){muted=true;hush()}else muted=mB.getAttribute('aria-pressed')==='true'};
 const el=h('div',{class:'ov',role:'dialog','aria-label':'Call with '+nm},h('div',{class:'bigav'},avatarOf(p,96)),h('div',{class:'nm',text:nm}),stt,tx,sayRow,
  h('div',{class:'btns'},mB,h('button',{class:'cb','aria-label':'Keypad',onclick:()=>toast('phone','Keypad','Pressing buttons does nothing. Just like the real hold music.')},h('span',{html:IC.pad}),'keypad'),spB,
   h('button',{class:'cb','aria-label':'Add call',onclick:()=>toast('phone','Add Call','Conference calls with reindeer are not supported.')},h('span',{html:'<svg viewBox="0 0 24 24" width="28" height="28"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'}),'add'),
   h('button',{class:'cb end','aria-label':'End call',onclick:end},h('span',{html:IC.phone}),'end'),
   h('button',{class:'cb','aria-label':'Contacts',onclick:()=>toast('phone','Contacts','Finish this call first. Mrs. Claus would want you to be polite.')},h('span',{html:IC.user}),'contacts')));
 el.cleanup=()=>{ended=true;clearInterval(tick);clearInterval(ringT)};
 screen.append(el);callEl=el;
 if(o.incoming){connect();setTimeout(()=>talk(INCOMING_HI[p.id]||HI[p.id]||p.hi||'Hello?'),400);return}
 ringTone();ringT=setInterval(ringTone,2600);
 setTimeout(()=>{if(ended)return;clearInterval(ringT);
  if(p.answer){connect();talk(HI[p.id]||p.hi||'Hello?')}
  else{stt.textContent='voicemail';line('sys','Voicemail greeting');talk(p.vm||'The person you are calling is not available.',()=>{if(ended)return;line('sys','Beep. Leave a message, then end the call.');inp.disabled=false;sb.disabled=false;inp.placeholder='Leave a message...';sb.onclick=inp.onkeydown=null;
   const leave=()=>{const t=inp.value.trim();if(!t)return;inp.value='';line('me',t);line('sys','Message saved. They will probably never listen to it.')};sb.onclick=leave;inp.onkeydown=e=>{if(e.key==='Enter')leave()}})}},o.fast?300:5200)}
N.call=(id,o)=>callScreen(id,o);
N.missedCall=id=>{const p=P(id);addRecent({who:p.id,k:'missed'});if(CALL_VM[p.id]){const v=vms();v.unshift({id:'v'+Date.now(),who:p.id,t:Date.now(),d:12+Math.floor(Math.random()*30),text:CALL_VM[p.id]});ls().setj('npod.phone.vms',v.slice(0,30))}
 N.pushNotif&&N.pushNotif({app:'phone',title:'Missed Call',text:pname(p)+(CALL_VM[p.id]?' left a voicemail':''),arg:{tab:CALL_VM[p.id]?'vm':'recents'}})};
N.incomingCall=id=>{if(callEl)return false;const p=P(id),screen=document.getElementById('screen');screen.classList.add('incall');let done=false,rt=0;
 const ring=()=>{N.chime&&N.chime('alert')};ring();rt=setInterval(ring,1600);
 const finish=()=>{done=true;clearInterval(rt);clearTimeout(to);if(callEl===el){el.remove();callEl=null}screen.classList.remove('incall')};
 const miss=()=>{if(done)return;finish();N.missedCall(p.id)};
 const el=h('div',{class:'ov',role:'dialog','aria-label':'Incoming call from '+pname(p)},h('div',{class:'stt',text:'incoming call...'}),h('div',{class:'nm',text:pname(p)}),h('div',{class:'stt',text:p.label||'mobile'}),h('div',{class:'bigav',style:'margin-top:calc(var(--u)*30)'},avatarOf(p,96)),
  h('div',{class:'row2'},h('button',{class:'cb end','aria-label':'Decline',onclick:miss},h('span',{html:IC.phone}),'Decline'),h('button',{class:'cb ok','aria-label':'Accept',onclick:()=>{finish();callScreen(p.id,{incoming:true})}},h('span',{html:IC.phone}),'Accept')));
 el.cleanup=()=>{done=true;clearInterval(rt);clearTimeout(to)};
 const to=setTimeout(miss,16000);screen.append(el);callEl=el;return true};

// ================= Phone =================
V.phone=(v,opts={})=>{let tab=opts.tab||'recents',num='';const body=h('div',{class:'vb',style:'background:#fff'}),tabs=h('div',{class:'tabs',style:'grid-template-columns:repeat(4,1fr)',role:'tablist'});
 const T=[['fav','Favorites',IC.star],['recents','Recents',IC.clock],['keypad','Keypad',IC.pad],['vm','Voicemail',IC.vm]];
 const navEl=h('div');
 const render=()=>{hush();[...tabs.children].forEach(b=>b.setAttribute('aria-selected',String(b.dataset.t===tab)));body.replaceChildren();body.style.background='#fff';
  if(tab==='recents'){ls().set('npod.phone.seen',String(Date.now()));N.clearNotifs('phone');navEl.replaceChildren(nav('Recents'));
   body.append(h('ul',{class:'list'},...recents().map(r=>{const p=P(r.who),nm=r.who==='wrong'?(r.num||'Unknown'):pname(p),miss=r.k==='missed';
    return h('li',{},h('div',{class:'row',style:'cursor:default'},h('button',{style:'all:unset;cursor:pointer;flex:1;display:flex;flex-direction:column;min-width:0','aria-label':'Call '+nm,onclick:()=>callScreen(r.who,{num:r.who==='wrong'?r.num:null})},h('span',{text:nm+(r.n>1?' ('+r.n+')':''),style:'font-weight:600;color:'+(miss?'#ff3b30':'#000')+';white-space:nowrap;overflow:hidden;text-overflow:ellipsis'}),h('span',{class:'sub',text:(r.who==='unknown'?'Potential Spam':miss?'Missed call':r.k==='out'?'Outgoing'+(r.d?', '+dur(r.d):''):'Incoming'+(r.d?', '+dur(r.d):''))})),h('span',{class:'sub',text:when(r.t)}),BOOK.find(b=>b.id===r.who)?h('button',{style:'border:0;background:none;color:var(--blue);font-size:calc(var(--u)*20);padding:0 0 0 calc(var(--u)*6)','aria-label':'Info for '+nm,text:'ⓘ',onclick:()=>card(r.who)}):null))})))}
  else if(tab==='fav'){navEl.replaceChildren(nav('Favorites'));const F=favs();body.append(h('ul',{class:'list'},...BOOK.filter(b=>F.has(b.id)).map(p=>h('li',{},h('button',{onclick:()=>callScreen(p.id),'aria-label':'Call '+pname(p)},avatarOf(p,40),h('span',{class:'grow'},h('div',{text:pname(p),style:'font-weight:600;color:#000'}),h('div',{class:'sub',text:p.label})),h('span',{html:IC.phone,style:'color:var(--blue);display:grid'}))))),h('p',{class:'sub',style:'text-align:center;padding:calc(var(--u)*14)',text:'Add favorites from a contact card.'}))}
  else if(tab==='keypad'){navEl.replaceChildren(h('div',{style:'height:calc(var(--u)*10)'}));const disp=h('div',{class:'kp-num',text:num}),who=h('div',{class:'kp-who'});
   const upd=()=>{disp.textContent=num;const m=BOOK.find(b=>digits(b.phone).endsWith(num)&&num.length>=7)||(num==='1225'?PSEUDO.hotline:null);who.textContent=m?pname(m):''};
   const keys=[['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ'],['*',''],['0','+'],['#','']];
   const pad=h('div',{class:'kp'},...keys.map(([k,l])=>h('button',{'aria-label':k,onclick:()=>{if(num.length<15){num+=k;upd();const ac=N.audio&&N.audio();if(ac&&!N.muted()){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=600+'123456789*0#'.indexOf(k)*40;g.gain.value=.04*(N.volF?N.volF():1);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.12)}}}},k,l?h('small',{text:l}):null)),
    h('span'),h('button',{style:'background:#34c759;color:#fff','aria-label':'Call',html:IC.phone.replace('width="22" height="22"','width="34" height="34"'),onclick:()=>{const d=num;if(!d)return;
     if(['911','112','999','000'].includes(d)){toast('phone','Pretend phone','This is a pretend phone in a game. For a real emergency, use a real phone.');return}
     const m=BOOK.find(b=>digits(b.phone).endsWith(d)&&d.length>=7);if(m){callScreen(m.id);return}if(d==='1225'){callScreen('hotline');return}if(d.length<3){toast('phone','Call Failed','That number is too short. Even for an elf.');return}callScreen('wrong',{num:d})}}),
    h('button',{style:'background:none;font-size:calc(var(--u)*24);color:#8e8e93','aria-label':'Delete digit',text:'⌫',onclick:()=>{num=num.slice(0,-1);upd()}}));
   body.append(disp,who,pad,h('p',{class:'sub',style:'text-align:center;font-size:calc(var(--u)*12)',text:'Tip: try 1225'}));upd()}
  else if(tab==='vm'){navEl.replaceChildren(nav('Voicemail'));const hv=heardVM();const ul=h('ul',{class:'list'});
   const row=x=>{const p=P(x.who),open=h('div',{style:'display:none;padding:0 calc(var(--u)*16) calc(var(--u)*12) calc(var(--u)*38)'});
    const bar=h('div',{style:'height:calc(var(--u)*4);background:#e5e5ea;border-radius:9px;overflow:hidden;margin:calc(var(--u)*8) 0'},h('i',{style:'display:block;height:100%;width:0;background:var(--blue)'}));let anim=null;
    const play=h('button',{class:'sbtn',style:'padding:calc(var(--u)*6) calc(var(--u)*16)',text:'Play'});play.onclick=()=>{const fill=bar.firstChild;if(anim){hush();anim.cancel();anim=null;play.textContent='Play';return}play.textContent='Stop';anim=fill.animate([{width:'0%'},{width:'100%'}],{duration:Math.max(3000,x.text.length*70),fill:'forwards'});const a=anim;say(x.text,p.v||[1,1],()=>{if(anim===a){play.textContent='Play';anim=null}});const h2=heardVM();h2.add(x.id);ls().setj('npod.phone.heard',[...h2]);dot.style.visibility='hidden'};
    const dot=h('span',{class:'dot',style:'visibility:'+(hv.has(x.id)?'hidden':'visible')});
    open.append(bar,h('p',{style:'margin:0 0 calc(var(--u)*10);color:#333;line-height:1.45;font-size:calc(var(--u)*15)'},h('b',{text:'Transcription: ',style:'color:#8e8e93;font-weight:600'}),x.text),h('div',{style:'display:flex;gap:calc(var(--u)*10)'},play,h('button',{class:'sbtn',style:'padding:calc(var(--u)*6) calc(var(--u)*16);background:#34c759',text:'Call Back',onclick:()=>callScreen(x.who)}),h('button',{class:'sbtn',style:'padding:calc(var(--u)*6) calc(var(--u)*16);background:#ff3b30',text:'Delete',onclick:()=>{ls().setj('npod.phone.vms',vms().filter(y=>y.id!==x.id));render()}})));
    return h('li',{},h('button',{'aria-expanded':'false',onclick:e=>{const b=e.currentTarget,on=open.style.display==='none';open.style.display=on?'block':'none';b.setAttribute('aria-expanded',String(on))}},dot,h('span',{class:'grow'},h('div',{text:pname(p),style:'font-weight:600;color:#000'}),h('div',{class:'sub',text:p.label||'mobile'})),h('span',{class:'sub',text:when(x.t)+'  '+dur(x.d)})),open)};
   ul.append(...vms().map(row));body.append(ul,h('p',{class:'sub',style:'text-align:center;padding:calc(var(--u)*14)',text:'Mailbox full? Santa has never deleted a voicemail. Ever.'}))}
  N.updateBadges&&N.updateBadges()};
 const card=id=>{navEl.replaceChildren(nav('',h('button',{class:'nb',text:'Recents',onclick:render})));body.replaceChildren(contactCard(id,{inPhone:1}));body.style.background='#f2f2f7'};
 T.forEach(([t,l,ic])=>{const b=h('button',{role:'tab','data-t':t,'aria-label':l,onclick:()=>{tab=t;render()}},h('span',{html:ic,style:'display:grid'}),l);tabs.append(b)});
 N.stopFns.push(hush);v.append(navEl,body,tabs);render()};

// ================= Contacts =================
function contactCard(id){const p=P(id),F=favs(),isF=F.has(id);const wrap=h('div');
 const act=(ic,l,fn)=>h('button',{html:ic+`<span>${l}</span>`,'aria-label':l,disabled:fn?null:'',onclick:fn||null});
 const favB=h('button',{class:'lk',text:isF?'Remove from Favorites':'Add to Favorites',onclick:()=>{const f=favs();f.has(id)?f.delete(id):f.add(id);ls().setj('npod.contacts.fav',[...f]);wrap.replaceWith(contactCard(id))}});
 wrap.append(h('div',{class:'cc-hd'},avatarOf(p,96),h('h2',{text:pname(p)}),h('div',{class:'sub',text:p.label})),
  h('div',{class:'cc-acts'},act(IC.msg,'message',p.chat?()=>switchTo('chat',{thread:p.chat}):null),act(IC.phone,'call',()=>callScreen(id)),act(IC.mail,'mail',p.email?()=>switchTo('mail',{}):null),act(IC.cam,'elfie',p.elfie?()=>switchTo('elfie',{}):null)),
  h('div',{class:'group'},h('div',{class:'cc-f'},h('small',{text:'mobile'}),h('button',{class:'lk',text:p.phone,onclick:()=>callScreen(id)})),p.email?h('div',{class:'cc-f'},h('small',{text:'email'}),h('span',{text:p.email,style:'color:var(--blue)'})):null,p.elfie?h('div',{class:'cc-f'},h('small',{text:'Elfie'}),h('span',{text:'@'+p.elfie,style:'color:var(--blue)'})):null,p.bday?h('div',{class:'cc-f'},h('small',{text:'birthday'}),p.bday):null),
  h('div',{class:'group'},h('div',{class:'cc-f'},h('small',{text:'notes'}),h('span',{text:p.note||''}))),
  h('div',{class:'group'},h('div',{class:'cc-f'},favB),h('div',{class:'cc-f'},h('button',{class:'lk',style:'color:#ff3b30',text:'Block this Caller',onclick:()=>toast('contacts','Nice try','Santa doesn\'t block anyone. Not even '+pname(p)+'.')}))),h('div',{style:'height:calc(var(--u)*30)'}));
 return wrap}
V.contacts=v=>{const vb=h('div',{class:'vb',style:'background:#fff'});let q='';
 const list=()=>{const inp=h('input',{placeholder:'Search','aria-label':'Search contacts',value:q});const res=h('div');
  const fill=()=>{const ql=q.toLowerCase();const ppl=BOOK.filter(p=>!ql||(pname(p)+' '+p.label+' '+(p.note||'')).toLowerCase().includes(ql)).sort((a,b)=>pname(a).localeCompare(pname(b)));const groups={};ppl.forEach(p=>{const L=pname(p)[0].toUpperCase();(groups[L]=groups[L]||[]).push(p)});
   res.replaceChildren(...(ql?[]:[h('button',{style:'all:unset;cursor:pointer;display:flex;gap:calc(var(--u)*12);align-items:center;padding:calc(var(--u)*10) calc(var(--u)*16);border-bottom:.5px solid #e5e5ea;width:100%;box-sizing:border-box',onclick:()=>toast('contacts','My Card','This is Santa\'s card. You are not Santa. Probably.')},h('span',{html:N.avatar?N.avatar('santa.claus',56):''}),h('span',{},h('div',{text:'Santa Claus',style:'font-weight:700;font-size:calc(var(--u)*19);color:#000'}),h('div',{class:'sub',text:'My Card'})))]),
    ...Object.keys(groups).sort().flatMap(L=>[h('div',{class:'sec-h',text:L}),h('ul',{class:'list'},...groups[L].map(p=>h('li',{},h('button',{onclick:()=>card(p.id),'aria-label':pname(p)},h('span',{text:p.first+' '},p.last?h('b',{text:p.last}):null),h('span',{class:'grow'}),h('span',{class:'sub',text:p.label})))))]),h('p',{class:'sub',style:'text-align:center;padding:calc(var(--u)*16)',text:ppl.length+' Contacts'}))};
  inp.oninput=()=>{q=inp.value;fill()};fill();
  v.replaceChildren(nav('Contacts',null,h('button',{class:'nb',text:'+','aria-label':'Add contact',style:'font-size:calc(var(--u)*28);font-weight:300;line-height:1',onclick:()=>toast('contacts','Contacts','Santa already knows everyone. Literally everyone.')})),vb);vb.replaceChildren(h('div',{class:'srch'},h('span',{html:SV('<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',16),style:'display:grid'}),inp),res);vb.style.background='#fff'};
 const card=id=>{v.replaceChildren(nav('',h('button',{class:'nb',text:'Contacts',onclick:list})),vb);vb.style.background='#f2f2f7';vb.replaceChildren(contactCard(id));vb.scrollTop=0};
 list()};

// ================= Reminders =================
const RM0=[['eve','Christmas Eve','#ff3b30',[['Wax sleigh runners',1],['Feed reindeer (oats, NOT candy canes)',1],['Update sleigh GPS (it keeps saying "turn left into ocean")',0],['Check the Nice List',1],['Check it twice',0],['Pack extra cookies for the road',0],['Find phone',0]]],
 ['honey','From Mrs. Claus','#ff9500',[['Fix the squeaky sleigh door',0],['Stop eating the elves\' cookies',0],['Buy ONE carrot for Steve',0],['Remember anniversary (Dec 26)',0],['Return library book (overdue since 1962)',0]]],
 ['grocery','Groceries','#34c759',[['Flour (40 lbs)',0],['Butter (all of it)',0],['Carrots',1],['Milk for cookie pairing',0],['New reading glasses',0]]],
 ['krampus','Get Back at Krampus','#5856d6',[['Beat his Krampus Run score',0],['Put coal in his stocking',1],['Tell him his chains are tacky',0]]]];
const rmStore=()=>{const s=ls().json('npod.rem',null);if(Array.isArray(s))return s;return RM0.map(([id,name,col,it])=>({id,name,col,items:it.map(([t,d],k)=>({id:id+k,t,d:!!d}))}))};
const saveRm=s=>ls().setj('npod.rem',s);
const LISTIC='<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="4" cy="6" r="1.6" fill="#fff"/><circle cx="4" cy="12" r="1.6" fill="#fff"/><circle cx="4" cy="18" r="1.6" fill="#fff"/></svg>';
V.reminders=v=>{const vb=h('div',{class:'vb',style:'background:#f2f2f7'});
 const autoDone=s=>{const kb=+ls().get('krampusRun.best','0')||0;const k=s.find(l=>l.id==='krampus');if(k&&kb>(N.SANTA_BEST?N.SANTA_BEST.krampus:5200)){const it=k.items.find(i=>i.id==='krampus0');if(it&&!it.d){it.d=true;saveRm(s)}}return s};
 const home=()=>{const s=autoDone(rmStore());const all=s.reduce((a,l)=>a+l.items.filter(i=>!i.d).length,0),done=s.reduce((a,l)=>a+l.items.filter(i=>i.d).length,0);
  v.replaceChildren(nav('Reminders'),vb);vb.replaceChildren(h('div',{class:'rm-tiles'},h('div',{},h('span',{},h('span',{class:'rm-ic',style:'background:#007aff;margin-bottom:calc(var(--u)*6)',html:LISTIC}),'All'),h('b',{text:String(all)})),h('div',{},h('span',{},h('span',{class:'rm-ic',style:'background:#8e8e93;margin-bottom:calc(var(--u)*6)',html:'<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'}),'Completed'),h('b',{text:String(done)}))),
   h('div',{class:'ghead',text:'My Lists'}),h('ul',{class:'list group'},...s.map(l=>h('li',{},h('button',{onclick:()=>open(l.id),'aria-label':l.name},h('span',{class:'rm-ic',style:'background:'+l.col,html:LISTIC}),h('span',{class:'grow',text:l.name,style:'color:#000'}),h('span',{class:'sub',text:String(l.items.filter(i=>!i.d).length)}),h('span',{class:'chev',text:'›'}))))))};
 const open=(id,showDone=true)=>{const s=autoDone(rmStore()),l=s.find(x=>x.id===id);if(!l)return home();
  const inp=h('input',{placeholder:'New Reminder','aria-label':'New reminder',maxlength:'90'});
  const add=()=>{const t=inp.value.trim();if(!t)return;const s2=rmStore(),l2=s2.find(x=>x.id===id);l2.items.push({id:'r'+Date.now(),t,d:false});saveRm(s2);open(id,showDone);setTimeout(()=>{const i=v.querySelector('.rm-add input');i&&i.focus({preventScroll:true})},30)};inp.onkeydown=e=>{if(e.key==='Enter')add()};
  const items=l.items.filter(i=>showDone||!i.d);
  v.replaceChildren(nav('',h('button',{class:'nb',text:'Lists',onclick:home}),h('button',{class:'nb',text:showDone?'Hide Done':'Show Done',onclick:()=>open(id,!showDone)})),vb);vb.style.background='#fff';
  vb.replaceChildren(h('h2',{text:l.name,style:`margin:calc(var(--u)*10) calc(var(--u)*16) calc(var(--u)*6);color:${l.col};font-size:calc(var(--u)*30)`}),
   ...items.map(it=>{const ck=h('button',{class:'rm-ck',role:'checkbox','aria-checked':String(it.d),'aria-label':it.t,style:'--c:'+l.col});const row=h('div',{class:'rm-it'+(it.d?' done':'')},ck,h('span',{class:'t',text:it.t}));
    ck.onclick=()=>{const s2=rmStore(),i2=s2.find(x=>x.id===id).items.find(x=>x.id===it.id);i2.d=!i2.d;saveRm(s2);ck.setAttribute('aria-checked',String(i2.d));row.classList.toggle('done',i2.d);if(i2.d&&it.t==='Find phone')toast('reminders','Found it!','Well, YOU found it. Santa still hasn\'t.')};return row}),
   h('label',{class:'rm-add',style:'color:'+l.col},h('span',{text:'+',style:'font-size:calc(var(--u)*24);font-weight:400'}),inp),
   l.items.some(i=>i.d)?h('button',{class:'nb',style:'display:block;margin:calc(var(--u)*10) auto;color:'+l.col,text:'Clear Completed',onclick:()=>{const s2=rmStore(),l2=s2.find(x=>x.id===id);l2.items=l2.items.filter(i=>!i.d);saveRm(s2);open(id,showDone)}}):null)};
 home()};

// ================= Find My Reindeer =================
const FM=[{id:'phone',name:'Santa\'s ClausPhone',sub:'With you',x:46,y:66,me:1,info:'Right here, in your hands. Santa is going to want this back. Mrs. Claus mentioned cookies as a reward.'},
 {id:'comet',name:'Comet',sub:'Airborne, 412 mph',x:60,y:22,av:'comet.flies',info:'Flying loops over the workshop. Battery: 100%. Carrot level: low.',move:1},
 {id:'dasher',name:'Dasher',sub:'Dasher\'s House of Gains',x:20,y:34,av:'dasher.gains',info:'Has been at the gym for 9 hours. Heart rate suggests leg day.'},
 {id:'vixen',name:'Vixen',sub:'The Ridge',x:84,y:14,av:'vixen.vibes',info:'Taking golden hour photos. Location shared from her 3rd tripod.'},
 {id:'sleigh',name:'The Sleigh',sub:'Stable, parked',x:72,y:48,icon:'sleigh',info:'Parked in the stable. Last trip flagged: "the roof in Ohio." GPS update still pending.'},
 {id:'glasses',name:'Santa\'s Reading Glasses',sub:'On Santa\'s head',x:38,y:44,icon:'glasses',info:'Location confirmed by Mrs. Claus. They are on his head. They are always on his head.'},
 {id:'list',name:'The Nice List',sub:'Nice List Vault',x:22,y:76,icon:'list',info:'Locked in the vault. Security says it is safe. Security said that last time too.'},
 {id:'pete',name:'Penguin Pete',sub:'Santa\'s roof',x:42,y:36,av:'penguin.pete',info:'On the roof. Believes this is the South Pole. It is not.'},
 {id:'krampus',name:'Krampus',sub:'Location sharing paused',x:8,y:58,av:'krampus.official',info:'Last seen: right behind you. Heh.',hide:1}];
const FMI={sleigh:'<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#fde2e2"/><path d="M6 28h26q4 0 4-4" stroke="#c9a227" stroke-width="2.4" fill="none"/><path d="M8 24h18q6 0 6-8v-4h-5v6H12q-4 0-4 6z" fill="#c8202f"/></svg>',glasses:'<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#e8eefc"/><circle cx="13" cy="21" r="6" fill="none" stroke="#333" stroke-width="2.4"/><circle cx="27" cy="21" r="6" fill="none" stroke="#333" stroke-width="2.4"/><path d="M19 21h2" stroke="#333" stroke-width="2.4"/></svg>',list:'<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#fff6d6"/><rect x="11" y="8" width="18" height="24" rx="2" fill="#f4ecd4" stroke="#b08a3a" stroke-width="1.6"/><path d="M14 14h12M14 18h12M14 22h8" stroke="#2f7a45" stroke-width="1.6"/></svg>'};
V.findmy=v=>{let sel=null,ang=0;const map=h('div',{class:'fm-map'}),panel=h('div',{class:'fm-panel'});
 const MAPSVG=`<svg class="m" viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="#e6eef6"/><ellipse cx="78" cy="78" rx="18" ry="10" fill="#bfe0f5"/><text x="78" y="80" font-size="3.2" text-anchor="middle" fill="#5a8ab0">Frozen Lake</text><path d="M0 50Q30 46 50 52T100 48" stroke="#fff" stroke-width="3" fill="none"/><path d="M48 0Q46 40 50 52T46 100" stroke="#fff" stroke-width="3" fill="none"/>${Array.from({length:26},(_,i)=>`<circle cx="${(i*37)%14+ (i%2?2:6)}" cy="${(i*23)%90+5}" r="2.2" fill="#9bbfa6"/>`).join('')}<text x="8" y="50" font-size="3" text-anchor="middle" fill="#55786a">Dark Woods</text><rect x="52" y="24" width="16" height="10" rx="1" fill="#f6d6d6"/><text x="60" y="30.5" font-size="2.8" text-anchor="middle" fill="#8a3030">Workshop</text><rect x="32" y="38" width="12" height="9" rx="1" fill="#f6e6c8"/><text x="38" y="44" font-size="2.6" text-anchor="middle" fill="#7a5a2a">Claus House</text><rect x="66" y="44" width="13" height="9" rx="1" fill="#ead8c8"/><text x="72.5" y="50" font-size="2.6" text-anchor="middle" fill="#6a4a2a">Stable</text><rect x="13" y="30" width="14" height="8" rx="1" fill="#e6e0f6"/><text x="20" y="35.5" font-size="2.6" text-anchor="middle" fill="#5a4a8a">Gym</text><rect x="16" y="72" width="13" height="8" rx="1" fill="#dfe3e8"/><text x="22.5" y="77.5" font-size="2.6" text-anchor="middle" fill="#4a5058">Vault</text><path d="M72 18 84 8 96 18Z" fill="#cfd8e2"/><text x="86" y="22" font-size="2.6" text-anchor="middle" fill="#5a6a7a">The Ridge</text></svg>`;
 const pins={};
 const draw=()=>{map.innerHTML=MAPSVG;FM.forEach(f=>{if(f.me){map.append(h('span',{class:'fm-me',style:`left:${f.x}%;top:${f.y}%`}));return}
  const b=h('button',{class:'fm-pin'+(sel===f.id?' sel':''),'aria-label':f.name,style:`left:${f.x}%;top:${f.y}%;${f.hide?'opacity:.55':''}`,onclick:()=>{sel=f.id;draw();detail()}},h('span',{class:'b',html:f.av&&N.avatar?N.avatar(f.av,32):`<span style="display:block;border-radius:50%;overflow:hidden;width:100%;height:100%">${FMI[f.icon]||''}</span>`}));pins[f.id]=b;map.append(b)})};
 const lst=()=>{panel.replaceChildren(h('div',{class:'el-grab',style:'margin:calc(var(--u)*8) auto'}),h('div',{style:'font-weight:700;font-size:calc(var(--u)*20);padding:0 calc(var(--u)*16) calc(var(--u)*6);color:#000',text:'Find My Reindeer'}),
  h('ul',{class:'list'},...FM.map(f=>h('li',{},h('button',{onclick:()=>{sel=f.id;draw();detail()}},f.me?h('span',{class:'rm-ic',style:'background:#007aff',html:IC.phone.replace('fill="currentColor"','fill="#fff"')}):h('span',{html:f.av&&N.avatar?N.avatar(f.av,30):`<span style="display:block;width:calc(var(--u)*30);height:calc(var(--u)*30);border-radius:50%;overflow:hidden">${FMI[f.icon]||''}</span>`,style:'display:grid'}),h('span',{class:'grow'},h('div',{text:f.name,style:'font-weight:600;color:#000'}),h('div',{class:'sub',text:f.sub})),h('span',{class:'sub',text:f.me?'':f.hide?'?':(Math.hypot(f.x-46,f.y-66)*.02).toFixed(1)+' mi'}))))))};
 const detail=()=>{const f=FM.find(x=>x.id===sel);if(!f)return lst();
  panel.replaceChildren(h('div',{class:'el-grab',style:'margin:calc(var(--u)*8) auto'}),h('div',{style:'display:flex;align-items:center;padding:0 calc(var(--u)*16)'},h('div',{class:'grow'},h('div',{style:'font-weight:700;font-size:calc(var(--u)*22);color:#000',text:f.name}),h('div',{class:'sub',text:f.sub+(f.move?' · Now':'')})),h('button',{class:'nb','aria-label':'Close',text:'✕',style:'font-size:calc(var(--u)*18);color:#8e8e93',onclick:()=>{sel=null;draw();lst()}})),
   h('p',{text:f.info,style:'padding:calc(var(--u)*6) calc(var(--u)*16);margin:0;color:#333;line-height:1.45'}),
   h('div',{class:'fm-btns'},h('button',{text:'Play Sound',onclick:()=>{N.chime&&N.chime('alarm');toast('findmy','Playing Sound',f.id==='krampus'?'You hear chains rattling. Somewhere. Close.':f.id==='comet'?'Comet heard it and did a celebratory loop.':f.id==='glasses'?'The sound is coming from Santa\'s head.':'Jingle jingle! '+f.name+' should hear that.')}}),
    h('button',{text:'Directions',onclick:()=>toast('findmy','Directions',f.hide?'Do not go into the Dark Woods. Seriously.':'Head north. Wait, you are at the North Pole. Every direction is south.')})))};
 const mv=setInterval(()=>{ang+=.35;const c=FM.find(f=>f.move);c.x=60+Math.cos(ang)*14;c.y=24+Math.sin(ang)*9;const p=pins[c.id];if(p&&p.isConnected){p.style.left=c.x+'%';p.style.top=c.y+'%'}},1000);N.stopFns.push(()=>clearInterval(mv));
 v.append(nav('Find My'),h('div',{style:'flex:1;display:flex;flex-direction:column;min-height:0'},map,panel));draw();lst()};
})();
